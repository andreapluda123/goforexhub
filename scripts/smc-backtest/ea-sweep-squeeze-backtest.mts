// Collaudo indipendente dell'EA "Liquidity Sweep Candela Precedente XAUUSD M15" (eabuilder.ai) sui nostri dati dell'oro
// (Binance XAUUSDT, 5 minuti). Logica riprodotta dal sorgente MQL5:
//   BUY : low(M15) < low(candela precedente) E close > low(precedente) E close > open
//         E squeeze(H4, KC 1.5) = 0 E squeeze(M30, KC 1.5) = 0   (letti sull'ultima barra superiore CHIUSA)
//   SELL: specchio, con KC 2 su H4 e M30.
//   squeeze = Bollinger(14, dev 2) interno al canale di Keltner (SMA14 +/- mult * ATR14 di Wilder).
//   Ingresso a mercato all'apertura della candela successiva, SL 10,9 $, TP 32,7 $, una sola posizione alla volta.
// Costi: spread fisso (default 0,30 $ per trade). Se stop e target cadono nella stessa candela 5M vince lo stop.
import { readFileSync } from "fs";
import { aggregate } from "../../src/lib/smc/sequence";

type C = { t: number; o: number; h: number; l: number; c: number };
const raw: number[][] = JSON.parse(readFileSync(new URL("./xau5m.json", import.meta.url), "utf8"));
const c5: C[] = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4] }));
const SL = Number(process.env.SL ?? 10.9), TP = Number(process.env.TP ?? 32.7), SPREAD = Number(process.env.SPREAD ?? 0.3);
const closed = (t: number) => { const d = new Date(t); const w = d.getUTCDay(), h = d.getUTCHours(); return w === 6 || (w === 5 && h >= 21) || (w === 0 && h < 22); };

// squeeze per ogni barra di un timeframe: Map(inizio barra -> 1 | 0)
function squeezeFlags(cs: C[], kcMult: number): Map<number, number> {
  const P = 14, out = new Map<number, number>();
  const tr = cs.map((c, i) => (i === 0 ? c.h - c.l : Math.max(c.h - c.l, Math.abs(c.h - cs[i - 1].c), Math.abs(c.l - cs[i - 1].c))));
  const atr: number[] = new Array(cs.length).fill(NaN); // SMMA (Wilder), seme = media dei primi P TR
  let s = 0; for (let i = 0; i < cs.length; i++) { if (i < P) { s += tr[i]; if (i === P - 1) atr[i] = s / P; } else atr[i] = (atr[i - 1] * (P - 1) + tr[i]) / P; }
  for (let i = P - 1; i < cs.length; i++) {
    let m = 0; for (let j = i - P + 1; j <= i; j++) m += cs[j].c; m /= P;
    let v = 0; for (let j = i - P + 1; j <= i; j++) v += (cs[j].c - m) ** 2; const dev = Math.sqrt(v / P);
    if (Number.isNaN(atr[i])) continue;
    out.set(cs[i].t, m + 2 * dev < m + kcMult * atr[i] && m - 2 * dev > m - kcMult * atr[i] ? 1 : 0);
  }
  return out;
}

const m15 = aggregate(c5, 900e3), m30 = aggregate(c5, 1800e3), h4 = aggregate(c5, 4 * 3600e3);
const F = { h4b: squeezeFlags(h4, 1.5), m30b: squeezeFlags(m30, 1.5), h4s: squeezeFlags(h4, 2), m30s: squeezeFlags(m30, 2) };
const idx5 = new Map<number, number>(); c5.forEach((c, i) => idx5.set(c.t, i));
const flagBefore = (map: Map<number, number>, t: number, tfMs: number) => { const b = Math.floor(t / tfMs) * tfMs; return map.get(b - tfMs); }; // ultima barra superiore chiusa (shift 1)

type R = { t: number; dir: 1 | -1; r: number };
const out: R[] = []; let busy = 0; let signals = 0;
const signalDays = new Set<string>();
for (let i = 40; i < m15.length - 1; i++) {
  const cur = m15[i], prev = m15[i - 1], next = m15[i + 1];
  if (next.t !== cur.t + 900e3 || prev.t !== cur.t - 900e3) continue; // buchi nei dati
  const tClose = cur.t + 900e3;
  if (closed(tClose)) continue;
  const buy = cur.l < prev.l && cur.c > prev.l && cur.c > cur.o && flagBefore(F.h4b, cur.t, 4 * 3600e3) === 0 && flagBefore(F.m30b, cur.t, 1800e3) === 0;
  const sell = cur.h > prev.h && cur.c < prev.h && cur.c < cur.o && flagBefore(F.h4s, cur.t, 4 * 3600e3) === 0 && flagBefore(F.m30s, cur.t, 1800e3) === 0;
  const dir = buy ? 1 : sell ? -1 : 0;
  if (!dir) continue;
  signals++; signalDays.add(new Date(tClose).toISOString().slice(0, 10));
  if (tClose < busy) continue; // gia' in posizione
  const s = idx5.get(next.t); if (s === undefined) continue;
  const entry = dir === 1 ? c5[s].o + SPREAD / 2 : c5[s].o - SPREAD / 2;
  const sl = dir === 1 ? entry - SL : entry + SL, tp = dir === 1 ? entry + TP : entry - TP;
  let res: number | null = null, end = tClose;
  for (let j = s; j < c5.length; j++) {
    const k = c5[j], lo = dir === 1 ? k.l - SPREAD / 2 : k.l + SPREAD / 2, hi = dir === 1 ? k.h - SPREAD / 2 : k.h + SPREAD / 2;
    const hitSl = dir === 1 ? lo <= sl : k.h + SPREAD / 2 >= sl, hitTp = dir === 1 ? hi >= tp : k.l + SPREAD / 2 <= tp;
    if (hitSl) { res = -SL; end = k.t + 300e3; break; } if (hitTp) { res = TP; end = k.t + 300e3; break; }
    if (j - s > 12 * 24 * 5) { res = (dir === 1 ? k.c - entry : entry - k.c); end = k.t + 300e3; break; }
  }
  busy = end; if (res !== null) out.push({ t: tClose, dir: dir as 1 | -1, r: res / SL });
}

function stats(label: string, rs: R[]) {
  const n = rs.length; if (n < 2) { console.log(label.padEnd(30), `trade ${n}`); return; }
  const x = rs.map((v) => v.r), mean = x.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(x.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)), se = sd / Math.sqrt(n);
  const wins = x.filter((v) => v > 0).length, gp = x.filter((v) => v > 0).reduce((a, b) => a + b, 0), gl = -x.filter((v) => v < 0).reduce((a, b) => a + b, 0);
  let eq = 0, pk = 0, dd = 0, streak = 0, ms = 0; for (const v of x) { eq += v; pk = Math.max(pk, eq); dd = Math.max(dd, pk - eq); streak = v < 0 ? streak + 1 : 0; ms = Math.max(ms, streak); }
  console.log(label.padEnd(30), `trade ${String(n).padStart(4)} | win ${(100 * wins / n).toFixed(0).padStart(3)}% | R medio ${mean.toFixed(2).padStart(5)} (${(mean - 1.96 * se).toFixed(2)}..${(mean + 1.96 * se).toFixed(2)}) | R totale ${eq.toFixed(1).padStart(6)} | PF ${gl ? (gp / gl).toFixed(2) : "inf"} | maxDD ${dd.toFixed(1)}R | serie neg. max ${ms}`);
}
const days = (c5[c5.length - 1].t - c5[0].t) / 86400e3, tradingDays = Math.round(days * 5 / 7);
console.log(`Dati: ${c5.length} candele 5M, ${days.toFixed(0)} giorni (~${tradingDays} di mercato). SL ${SL}$, TP ${TP}$ (RR ${(TP / SL).toFixed(1)}), spread ${SPREAD}$.`);
console.log(`Segnali (condizioni vere, anche mentre in posizione): ${signals} in ${signalDays.size} giorni distinti -> ${(signalDays.size / tradingDays * 100).toFixed(0)}% dei giorni di mercato; trade eseguiti: ${out.length} (${(out.length / tradingDays).toFixed(2)} al giorno di mercato)\n`);
const mid = c5[0].t + (c5[c5.length - 1].t - c5[0].t) / 2;
stats("tutti", out); stats("prima metà", out.filter((v) => v.t < mid)); stats("seconda metà", out.filter((v) => v.t >= mid));
stats("  solo BUY", out.filter((v) => v.dir === 1)); stats("  solo SELL", out.filter((v) => v.dir === -1));
// Solo il PRIMO setup di ogni giorno (UTC): e' quello che andrebbe nel canale come trade gratuito.
const firstOfDay: R[] = []; const seen = new Set<string>();
for (const v of out) { const d = new Date(v.t).toISOString().slice(0, 10); if (!seen.has(d)) { seen.add(d); firstOfDay.push(v); } }
console.log("\n== SOLO IL PRIMO SETUP DEL GIORNO (trade gratuito nel canale) =="); stats("primo del giorno", firstOfDay);
stats("  prima metà", firstOfDay.filter((v) => v.t < mid)); stats("  seconda metà", firstOfDay.filter((v) => v.t >= mid));
console.log("");
const per: Record<string, R[]> = {}; out.forEach((v) => (per[new Date(v.t).toISOString().slice(0, 7)] ||= []).push(v));
console.log("per mese (n / R totale):", Object.entries(per).map(([m, a]) => `${m}: ${a.length}/${a.reduce((s, v) => s + v.r, 0).toFixed(1)}`).join(" | "));

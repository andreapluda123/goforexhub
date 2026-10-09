// Confronto sul BITCOIN (Binance BTCUSDT, 5 minuti, dal 2020) tra:
//   1. il nostro motore SMC (src/lib/smc/engine.ts, candele H4, TP 1:2, controllo ogni 30 minuti)
//   2. la strategia "PIPSTER Sweep-BOS-OB" (pacchetto Pipster, Pine v6) portata in JavaScript
// Costi: 0,03% del prezzo per trade (spread + slippage), mercato 24/7. Se stop e target cadono nella stessa candela
// vince lo stop. Uso: python3 fetch5m-btc.py && npx tsx btc-backtest.mts
import { readFileSync } from "fs";
import { analyze } from "../../src/lib/smc/engine";
import { aggregate } from "../../src/lib/smc/sequence";

type C = { t: number; o: number; h: number; l: number; c: number };
const raw: number[][] = JSON.parse(readFileSync(new URL("./btc5m.json", import.meta.url), "utf8"));
const c5: C[] = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4] }));
const COST = Number(process.env.COST ?? 0.0003); // frazione del prezzo per trade
const H4 = 4 * 3600e3;

type R = { t: number; r: number; gross: number };
function stats(label: string, rs: R[]) {
  const n = rs.length;
  if (n < 2) { console.log(label.padEnd(34), `trade ${n}`); return; }
  const x = rs.map((v) => v.r), mean = x.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(x.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)), se = sd / Math.sqrt(n);
  const wins = x.filter((v) => v > 0).length, gp = x.filter((v) => v > 0).reduce((a, b) => a + b, 0), gl = -x.filter((v) => v < 0).reduce((a, b) => a + b, 0);
  let eq = 0, pk = 0, dd = 0; for (const v of x) { eq += v; pk = Math.max(pk, eq); dd = Math.max(dd, pk - eq); }
  const gross = rs.reduce((a, v) => a + v.gross, 0) / n;
  console.log(label.padEnd(34), `trade ${String(n).padStart(5)} | win ${(100 * wins / n).toFixed(0).padStart(3)}% | R lordo ${gross.toFixed(2).padStart(5)} netto ${mean.toFixed(2).padStart(5)} (${(mean - 1.96 * se).toFixed(2)}..${(mean + 1.96 * se).toFixed(2)}) | PF ${gl ? (gp / gl).toFixed(2) : "inf"} | maxDD ${dd.toFixed(0)}R`);
}
function byYear(label: string, rs: R[]) {
  const years: Record<string, R[]> = {}; rs.forEach((v) => (years[new Date(v.t).getUTCFullYear()] ||= []).push(v));
  const parts = Object.entries(years).map(([y, a]) => { const gp = a.filter((v) => v.r > 0).reduce((s, v) => s + v.r, 0), gl = -a.filter((v) => v.r < 0).reduce((s, v) => s + v.r, 0); return `${y}: ${a.length} / PF ${gl ? (gp / gl).toFixed(2) : "inf"}`; });
  console.log("   per anno (trade / PF):", parts.join(" | "));
}

// ---------------------------------------------------------------- 1) motore SMC attuale
const h4all = aggregate(c5, H4);
const h4end = h4all.map((c) => c.t + H4);
const bucketStart = new Map<number, number>(); c5.forEach((c, i) => { const b = Math.floor(c.t / H4) * H4; if (!bucketStart.has(b)) bucketStart.set(b, i); });
const cache = new Map<number, any>();
function engineAt(i: number) {
  if (cache.has(i)) return cache.get(i);
  const now = c5[i].t + 300e3;
  let lo = 0, hi = h4all.length; while (lo < hi) { const m = (lo + hi) >> 1; if (h4end[m] <= now) lo = m + 1; else hi = m; }
  const arr = h4all.slice(Math.max(0, lo - 299), lo);
  const bucket = Math.floor(c5[i].t / H4) * H4, s = bucketStart.get(bucket);
  if (s !== undefined && s <= i) { let h = -Infinity, l = Infinity; for (let k = s; k <= i; k++) { h = Math.max(h, c5[k].h); l = Math.min(l, c5[k].l); } arr.push({ t: bucket, o: c5[s].o, h, l, c: c5[i].c }); }
  const res: any = arr.length >= 80 ? analyze(arr, "H4") : { error: "x" };
  cache.set(i, res); return res;
}
function engine(minScore: number): R[] {
  const out: R[] = []; let busy = 0, lastKey = "";
  for (let i = 24 * 12 * 20; i < c5.length - 100; i += 6) {
    const now = c5[i].t + 300e3; if (now < busy) continue;
    const res = engineAt(i);
    if ("error" in res || res.atr < 50 || res.score < minScore) continue;
    const key = `${res.plan.type}|${res.dir}|${res.plan.entry.toFixed(0)}|${res.plan.sl.toFixed(0)}|${res.plan.tp.toFixed(0)}`;
    if (key === lastKey) continue; lastKey = key;
    const long = res.dir === "long", entry = res.plan.entry, sl = res.plan.sl, tp = res.plan.tp, risk = Math.abs(entry - sl);
    let filled = res.plan.type === "market", rr: number | null = null, end = now;
    for (let j = i + 1; j < c5.length; j++) {
      const k = c5[j];
      if (!filled) { if (k.t >= now + 9 * 3600e3) { end = k.t; break; } if (long ? k.l <= sl || k.h >= tp : k.h >= sl || k.l <= tp) { end = k.t; break; } if (long ? k.l <= entry : k.h >= entry) filled = true; else continue; }
      if (long ? k.l <= sl : k.h >= sl) { rr = -1; end = k.t + 300e3; break; }
      if (long ? k.h >= tp : k.l <= tp) { rr = 2; end = k.t + 300e3; break; }
      if (k.t - now > 72 * 3600e3) { rr = (long ? k.c - entry : entry - k.c) / risk; end = k.t + 300e3; break; }
    }
    busy = end; if (rr !== null) out.push({ t: now, r: rr - (COST * entry) / risk, gross: rr });
  }
  return out;
}

// ---------------------------------------------------------------- 2) strategia Pipster (fedele al Pine)
const P = { PIV: 5, WAIT_BOS: 20, WAIT_FILL: 30, RR: 2, BUF: 2 /* 20 tick da 0,1 */ };
const mirror = (cs: C[]): C[] => cs.map((c) => ({ t: c.t, o: -c.o, h: -c.l, l: -c.h, c: -c.c }));
type T = { filledAt: number; closedAt: number; entry: number; risk: number; rGross: number };
function pipLong(cs: C[], flip: boolean, session: boolean): T[] {
  const out: T[] = []; let swingHigh = NaN, swingLow = NaN, sweepBar = -1, sweepLow = NaN, bos = NaN;
  let pending: { entry: number; stop: number; tp: number; expire: number; placed: number } | null = null;
  let pos: { entry: number; stop: number; tp: number; filled: number } | null = null;
  const fin = (p: { entry: number; stop: number; filled: number }, c: C, r: number): T => ({ filledAt: cs[p.filled].t, closedAt: c.t, entry: Math.abs(p.entry), risk: p.entry - p.stop, rGross: r });
  for (let i = 0; i < cs.length; i++) {
    const c = cs[i];
    if (pos) { if (c.l <= pos.stop) { out.push(fin(pos, c, -1)); pos = null; } else if (c.h >= pos.tp) { out.push(fin(pos, c, P.RR)); pos = null; } }
    else if (pending && i <= pending.expire + 1 && i > pending.placed && c.l <= pending.entry) {
      const fill = Math.min(c.o, pending.entry), risk = fill - pending.stop;
      pos = { entry: fill, stop: pending.stop, tp: fill + P.RR * risk, filled: i }; pending = null;
      if (c.l <= pos.stop) { out.push(fin(pos, c, -1)); pos = null; } else if (c.h >= pos.tp) { out.push(fin(pos, c, P.RR)); pos = null; }
    }
    if (i >= 2 * P.PIV) {
      const k = i - P.PIV; let isH = true, isL = true;
      for (let j = 1; j <= P.PIV; j++) { if (cs[k].h <= cs[k - j].h || cs[k].h < cs[k + j].h) isH = false; if (cs[k].l >= cs[k - j].l || cs[k].l > cs[k + j].l) isL = false; }
      if (isH) swingHigh = cs[k].h; if (isL) swingLow = cs[k].l;
    }
    if (!Number.isNaN(swingLow) && c.l < swingLow && c.c > swingLow) { sweepLow = c.l; sweepBar = i; bos = swingHigh; }
    if (sweepBar >= 0 && i - sweepBar > P.WAIT_BOS) sweepBar = -1;
    if (sweepBar >= 0 && !Number.isNaN(bos) && i > sweepBar && c.c > bos) {
      let obTop = NaN; for (let k = 1; k <= Math.min(i - sweepBar + 3, 60); k++) if (i - k >= 0 && cs[i - k].c < cs[i - k].o) { obTop = cs[i - k].h; break; }
      const stop = sweepLow - P.BUF, h = new Date(c.t).getUTCHours(), sessOk = !session || (h >= 7 && h < 20);
      if (!Number.isNaN(obTop) && obTop > stop && sessOk && !pos) pending = { entry: obTop, stop, tp: obTop + P.RR * (obTop - stop), expire: i + P.WAIT_FILL, placed: i };
      sweepBar = -1;
    }
    if (pending && i > pending.expire + 1) pending = null;
  }
  return out;
}
function pipster(cs: C[], session: boolean): R[] {
  // per gli short si specchiano i prezzi: il BUF e i rischi restano in dollari, le entry si riportano in valore assoluto
  const all = [...pipLong(cs, false, session), ...pipLong(mirror(cs), true, session)].sort((a, b) => a.filledAt - b.filledAt);
  const out: R[] = []; let busy = 0;
  for (const t of all) { if (t.filledAt < busy) continue; out.push({ t: t.filledAt, r: t.rGross - (COST * t.entry) / t.risk, gross: t.rGross }); busy = t.closedAt + 1; }
  return out;
}

const years = (c5[c5.length - 1].t - c5[0].t) / (365.25 * 86400e3);
console.log(`BTC: ${c5.length} candele 5M, ${new Date(c5[0].t).toISOString().slice(0, 10)} -> ${new Date(c5[c5.length - 1].t).toISOString().slice(0, 10)} (${years.toFixed(1)} anni). Costo ${(COST * 100).toFixed(2)}% per trade. R netto con intervallo 95%.\n`);
console.log("== NOSTRO MOTORE (H4, TP 1:2) ==");
for (const m of [0, 4, 6]) { const r = engine(m); stats(`  punteggio >= ${m}`, r); if (m === 0) byYear("", r); }
console.log("\n== PIPSTER Sweep-BOS-OB ==");
for (const [label, ms] of [["5 minuti", 300e3], ["15 minuti", 900e3], ["1 ora", 3600e3]] as [string, number][]) {
  const cs = ms === 300e3 ? c5 : aggregate(c5, ms); const r = pipster(cs, false);
  stats(`  ${label}`, r); byYear("", r); stats(`  ${label}, solo 07-20 UTC`, pipster(cs, true));
}

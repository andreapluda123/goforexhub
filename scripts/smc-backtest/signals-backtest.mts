// Collaudo dei segnali di GoldFlow (public/goldflow/signals.js) su ~300 giorni di candele a 1 minuto dell'oro
// (Binance XAUUSDT, con volume e acquisti a mercato). Il profilo di volume, VWAP, POC/VAH/VAL, HVN e gli
// assorbimenti sono calcolati come nello strumento. Uso: python3 fetch1m.py && npx tsx signals-backtest.mts
import { readFileSync } from "fs";
// @ts-ignore: modulo JavaScript condiviso con il browser
import { SignalTracker, SIG } from "../../public/goldflow/signals.js";

const raw: number[][] = JSON.parse(readFileSync(new URL("./xau1m.json", import.meta.url), "utf8"));
const PBIN = 0.5, VALUE_AREA = 0.7, SPREAD = 0.3;
const closed = (t: number) => { const d = new Date(t); const w = d.getUTCDay(), h = d.getUTCHours(); return w === 6 || (w === 5 && h >= 21) || (w === 0 && h < 22); };
const pbin = (p: number) => Math.floor(p / PBIN + 1e-9);

class Session {
  prof = new Map<number, [number, number]>(); v = 0; pv = 0; ppv = 0;
  addBar(l: number, h: number, c: number, vol: number, buy: number) {
    const k0 = pbin(l), k1 = pbin(h), n = k1 - k0 + 1;
    for (let k = k0; k <= k1; k++) { let x = this.prof.get(k); if (!x) this.prof.set(k, (x = [0, 0])); x[0] += buy / n; x[1] += (vol - buy) / n; }
    const tp = (h + l + c) / 3; this.v += vol; this.pv += tp * vol; this.ppv += tp * tp * vol;
  }
  stats() {
    if (this.v <= 0 || !this.prof.size) return null;
    const vwap = this.pv / this.v, sd = Math.sqrt(Math.max(0, this.ppv / this.v - vwap * vwap));
    const tot = new Map<number, number>(); let sum = 0, poc = 0, best = -1, kmin = Infinity, kmax = -Infinity;
    for (const [k, [b, s]] of this.prof) { tot.set(k, b + s); sum += b + s; if (b + s > best) { best = b + s; poc = k; } kmin = Math.min(kmin, k); kmax = Math.max(kmax, k); }
    let lo = poc, hi = poc, acc = tot.get(poc)!; const target = VALUE_AREA * sum;
    while (acc < target && (lo > kmin || hi < kmax)) {
      const up = hi < kmax ? tot.get(hi + 1) ?? 0 : -1, dn = lo > kmin ? tot.get(lo - 1) ?? 0 : -1;
      if (up >= dn) { hi++; acc += up; } else { lo--; acc += dn; }
    }
    return { vwap, sd, poc: (poc + 0.5) * PBIN, vah: (hi + 1) * PBIN, val: lo * PBIN };
  }
  hvns() {
    const totals: [number, number][] = []; for (const [k, [b, s]] of this.prof) if (b + s > 0) totals.push([k, b + s]);
    if (!totals.length) return [];
    const vmax = Math.max(...totals.map((x) => x[1])); totals.sort((a, b) => b[1] - a[1]);
    return totals.slice(0, 14).filter((x) => x[1] >= vmax * 0.4).map((x) => (x[0] + 0.5) * PBIN);
  }
}

type Bar = { t: number; o: number; h: number; l: number; c: number; bv: number; sv: number };
const bars: Bar[] = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4], bv: r[6], sv: r[5] - r[6] }));

let today = new Session(), yday: ReturnType<Session["stats"]> = null, day = Math.floor(bars[0].t / 86400e3);
const absorb: { t: number; p: number; s: string }[] = [];
const tracker = new SignalTracker();
type Tr = { at: number; dir: string; rule: string; r: number; rc: number; outcome: string; idx: number };
const trades: Tr[] = [];
const idxOpen = new Map<number, number>();

// controllo: stesso ingresso, direzione opposta, stessi stop e target
function simulate(startIdx: number, dir: "long" | "short", entry: number, risk: number): number {
  const long = dir === "long", sl = long ? entry - risk : entry + risk, tp = long ? entry + SIG.RR * risk : entry - SIG.RR * risk;
  for (let i = startIdx + 1; i < bars.length; i++) {
    const b = bars[i];
    if (long ? b.l <= sl : b.h >= sl) return -1;
    if (long ? b.h >= tp : b.l <= tp) return SIG.RR;
    if ((i - startIdx) >= SIG.MAX_HOLD_MIN) return (long ? b.c - entry : entry - b.c) / risk;
  }
  return 0;
}

for (let i = 0; i < bars.length; i++) {
  const b = bars[i];
  const d = Math.floor(b.t / 86400e3);
  if (d !== day) { yday = today.stats(); today = new Session(); day = d; }
  today.addBar(b.l, b.h, b.c, b.bv + b.sv, b.bv);
  // assorbimento (come nel motore): aggressione estrema in un minuto, ma il prezzo non la segue
  if (i >= 240) {
    const hist: number[] = []; for (let k = i - 240; k < i; k++) hist.push(Math.abs(bars[k].bv - bars[k].sv));
    hist.sort((x, y) => x - y); const thr = hist[Math.floor(hist.length * 0.95)], dl = b.bv - b.sv;
    if (thr > 0 && Math.abs(dl) >= thr) {
      if (dl > 0 && b.c <= b.o) absorb.push({ t: (b.t + 60000) / 1000, p: b.h, s: "S" });
      else if (dl < 0 && b.c >= b.o) absorb.push({ t: (b.t + 60000) / 1000, p: b.l, s: "B" });
      if (absorb.length > 80) absorb.shift();
    }
  }
  if (closed(b.t)) { if (tracker.open) { /* il trade resta aperto: l'oro riapre */ } continue; }
  const ctx = tracker.open || b.t + 60000 < tracker.coolUntil || i < 240 ? null : { price: b.c, bars: bars.slice(i - 239, i + 1), today: today.stats(), yday, hvns: today.hvns(), absorb };
  const ev = tracker.step(b, ctx ?? { price: b.c, bars: [], today: null, yday: null, hvns: [], absorb: [] });
  if (!ev) continue;
  if (ev.type === "open") idxOpen.set(ev.signal.at, i);
  else {
    const s = ev.signal, idx = idxOpen.get(s.at)!;
    const rc = simulate(idx, s.dir === "long" ? "short" : "long", s.entry, s.risk);
    trades.push({ at: s.at, dir: s.dir, rule: s.rule.replace(/ su .*| di .*|\(.*\)/, "").trim(), r: (ev.r as number) - SPREAD / s.risk, rc: rc - SPREAD / s.risk, outcome: ev.outcome as string, idx });
  }
}

function stats(label: string, rs: Tr[], key: "r" | "rc" = "r") {
  const n = rs.length; if (!n) { console.log(label.padEnd(34), "nessun trade"); return; }
  const x = rs.map((t) => t[key]), tot = x.reduce((a, b) => a + b, 0), wins = x.filter((v) => v > 0).length;
  const gp = x.filter((v) => v > 0).reduce((a, b) => a + b, 0), gl = -x.filter((v) => v < 0).reduce((a, b) => a + b, 0);
  let eq = 0, peak = 0, dd = 0; for (const v of x) { eq += v; peak = Math.max(peak, eq); dd = Math.max(dd, peak - eq); }
  console.log(label.padEnd(34), `trade ${String(n).padStart(4)} | win ${(100 * wins / n).toFixed(0).padStart(3)}% | R medio ${(tot / n).toFixed(2).padStart(6)} | R totale ${tot.toFixed(1).padStart(7)} | PF ${gl ? (gp / gl).toFixed(2) : "inf"} | maxDD ${dd.toFixed(1)}R`);
}
const mid = bars[0].t + (bars[bars.length - 1].t - bars[0].t) / 2;
console.log(`Dati: ${bars.length} barre 1m (${new Date(bars[0].t).toISOString().slice(0, 10)} -> ${new Date(bars[bars.length - 1].t).toISOString().slice(0, 10)}), segnali: ${trades.length}`);
console.log("\n== SEGNALI GOLDFLOW (TP 2R, spread 0,30$) ==");
stats("tutti", trades);
stats("controllo: direzione opposta", trades, "rc");
stats("prima metà (sviluppo)", trades.filter((t) => t.at < mid));
stats("seconda metà (test)", trades.filter((t) => t.at >= mid));
stats("  BUY", trades.filter((t) => t.dir === "long"));
stats("  SELL", trades.filter((t) => t.dir === "short"));
for (const rule of [...new Set(trades.map((t) => t.rule))]) stats("  " + rule, trades.filter((t) => t.rule === rule));
const oc: Record<string, number> = {}; trades.forEach((t) => (oc[t.outcome] = (oc[t.outcome] || 0) + 1)); console.log("esiti:", JSON.stringify(oc));
const per: Record<string, number[]> = {}; trades.forEach((t) => { const m = new Date(t.at).toISOString().slice(0, 7); (per[m] ||= []).push(t.r); });
console.log("per mese:", Object.entries(per).map(([m, a]) => `${m}: ${a.length}/${a.reduce((x, y) => x + y, 0).toFixed(1)}R`).join(" | "));

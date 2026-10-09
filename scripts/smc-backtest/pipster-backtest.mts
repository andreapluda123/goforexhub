// Collaudo della strategia "PIPSTER Sweep-BOS-OB" (pacchetto Pipster_Claude_Gold_Setup, Pine v6) portata in
// JavaScript riga per riga, sulle stesse candele dell'oro del nostro backtest (Binance XAUUSDT, 5 minuti).
// Costi: spread fisso 0,30 $ per trade (come per il nostro motore); se stop e target cadono nella stessa
// candela vince lo stop. Uso: python3 fetch5m.py && npx tsx pipster-backtest.mts
import { readFileSync } from "fs";
import { aggregate } from "../../src/lib/smc/sequence";

type C = { t: number; o: number; h: number; l: number; c: number };
const raw: number[][] = JSON.parse(readFileSync(new URL("./xau5m.json", import.meta.url), "utf8"));
const c5: C[] = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4] }));
const mirror = (cs: C[]): C[] => cs.map((c) => ({ t: c.t, o: -c.o, h: -c.l, l: -c.h, c: -c.c }));
const closed = (t: number) => { const d = new Date(t); const w = d.getUTCDay(), h = d.getUTCHours(); return w === 6 || (w === 5 && h >= 21) || (w === 0 && h < 22); };

const P = { PIV: 5, WAIT_BOS: 20, WAIT_FILL: 30, RR: 2, BUF: 0.2 /* 20 tick da 0,01 */, SPREAD: 0.3 };
type T = { placedAt: number; filledAt: number; closedAt: number; dir: "long" | "short"; entry: number; risk: number; rGross: number; outcome: string };

// Una direzione (long); gli short passano dallo specchio. Segue la logica dello script Pine.
function runLong(cs: C[], flip: boolean, session: boolean): T[] {
  const out: T[] = [];
  let swingHigh = NaN, swingLow = NaN;
  let sweepBar = -1, sweepLow = NaN, bos = NaN;
  let pending: { entry: number; stop: number; tp: number; expire: number; placed: number } | null = null;
  let pos: { entry: number; stop: number; tp: number; filled: number; placed: number } | null = null;
  const n = cs.length;
  for (let i = 0; i < n; i++) {
    const c = cs[i];
    // ---- broker (ordini piazzati a chiusura della candela precedente)
    if (pos) {
      if (c.l <= pos.stop) { out.push(done(pos, c, -1, "sl", flip, i, cs)); pos = null; }
      else if (c.h >= pos.tp) { out.push(done(pos, c, P.RR, "tp", flip, i, cs)); pos = null; }
    } else if (pending && i <= pending.expire + 1 && i > pending.placed) {
      if (c.l <= pending.entry) {
        const fill = Math.min(c.o, pending.entry); // buy limit: se la candela apre sotto, si riempie all'apertura
        const risk = fill - pending.stop;
        pos = { entry: fill, stop: pending.stop, tp: fill + P.RR * risk, filled: i, placed: pending.placed };
        pending = null;
        if (c.l <= pos.stop) { out.push(done(pos, c, -1, "sl", flip, i, cs)); pos = null; }
        else if (c.h >= pos.tp) { out.push(done(pos, c, P.RR, "tp", flip, i, cs)); pos = null; }
      }
    }
    // ---- script a chiusura candela
    if (i >= 2 * P.PIV) { // pivot confermati con PIV candele a destra
      const k = i - P.PIV; let isH = true, isL = true;
      for (let j = 1; j <= P.PIV; j++) {
        if (cs[k].h <= cs[k - j].h || cs[k].h < cs[k + j].h) isH = false;
        if (cs[k].l >= cs[k - j].l || cs[k].l > cs[k + j].l) isL = false;
      }
      if (isH) swingHigh = cs[k].h;
      if (isL) swingLow = cs[k].l;
    }
    if (!Number.isNaN(swingLow) && c.l < swingLow && c.c > swingLow) { sweepLow = c.l; sweepBar = i; bos = swingHigh; }
    if (sweepBar >= 0 && i - sweepBar > P.WAIT_BOS) sweepBar = -1;
    if (sweepBar >= 0 && !Number.isNaN(bos) && i > sweepBar && c.c > bos) {
      let obTop = NaN;
      for (let k = 1; k <= Math.min(i - sweepBar + 3, 60); k++) if (i - k >= 0 && cs[i - k].c < cs[i - k].o) { obTop = cs[i - k].h; break; }
      const stop = sweepLow - P.BUF;
      const sessOk = !session || (() => { const h = new Date(c.t).getUTCHours(); return h >= 7 && h < 20; })();
      if (!Number.isNaN(obTop) && obTop > stop && sessOk && !pos) pending = { entry: obTop, stop, tp: obTop + P.RR * (obTop - stop), expire: i + P.WAIT_FILL, placed: i };
      sweepBar = -1;
    }
    if (pending && i > pending.expire + 1) pending = null;
  }
  return out;
}
function done(p: { entry: number; stop: number; filled: number; placed: number }, c: C, r: number, outcome: string, flip: boolean, i: number, cs: C[]): T {
  const risk = p.entry - p.stop;
  return { placedAt: cs[p.placed].t + 0, filledAt: cs[p.filled].t, closedAt: c.t, dir: flip ? "short" : "long", entry: flip ? -p.entry : p.entry, risk, rGross: r, outcome };
}

function run(cs: C[], session: boolean): T[] {
  const all = [...runLong(cs, false, session), ...runLong(mirror(cs), true, session)].sort((a, b) => a.filledAt - b.filledAt);
  const out: T[] = []; let busy = 0;
  for (const t of all) { if (t.filledAt < busy || closed(t.filledAt)) continue; out.push(t); busy = t.closedAt + 1; }
  return out;
}
function stats(label: string, ts: T[]) {
  const x = ts.map((t) => t.rGross - P.SPREAD / t.risk), n = x.length;
  if (!n) { console.log(label.padEnd(30), "nessun trade"); return; }
  const tot = x.reduce((a, b) => a + b, 0), wins = x.filter((v) => v > 0).length;
  const gp = x.filter((v) => v > 0).reduce((a, b) => a + b, 0), gl = -x.filter((v) => v < 0).reduce((a, b) => a + b, 0);
  let eq = 0, pk = 0, dd = 0; for (const v of x) { eq += v; pk = Math.max(pk, eq); dd = Math.max(dd, pk - eq); }
  const gross = ts.reduce((a, t) => a + t.rGross, 0) / n, rs = ts.map((t) => t.risk).sort((a, b) => a - b);
  console.log(label.padEnd(30), `trade ${String(n).padStart(4)} | win ${(100 * wins / n).toFixed(0).padStart(3)}% | R medio lordo ${gross.toFixed(2).padStart(5)} netto ${(tot / n).toFixed(2).padStart(5)} | PF ${gl ? (gp / gl).toFixed(2) : "inf"} | maxDD ${dd.toFixed(1)}R | rischio mediano ${rs[n >> 1].toFixed(1)}$`);
}

const days = (c5[c5.length - 1].t - c5[0].t) / 86400e3;
console.log(`Dati: ${c5.length} candele 5M, ${days.toFixed(0)} giorni. RR ${P.RR}, spread ${P.SPREAD}$.\n`);
for (const [label, ms] of [["5 minuti", 300e3], ["15 minuti", 900e3], ["1 ora", 3600e3]] as [string, number][]) {
  const cs = ms === 300e3 ? c5 : aggregate(c5, ms);
  console.log(`== ${label} ==`);
  stats("  senza filtro orario", run(cs, false));
  stats("  solo 07-20 UTC", run(cs, true));
  const t = run(cs, false); const mid = cs[0].t + (cs[cs.length - 1].t - cs[0].t) / 2;
  stats("    prima metà", t.filter((x) => x.filledAt < mid)); stats("    seconda metà", t.filter((x) => x.filledAt >= mid));
  stats("    solo BUY", t.filter((x) => x.dir === "long")); stats("    solo SELL", t.filter((x) => x.dir === "short"));
}

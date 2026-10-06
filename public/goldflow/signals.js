// GoldFlow — segnali basati sull'analisi volumetrica. Codice puro (niente DOM, niente rete): lo usa sia lo
// strumento nel browser sia il backtest, così quello che si collauda è quello che l'utente vede.
//
// Regole (long; i short sono lo specchio):
//  A. Rimbalzo su un nodo di volume (POC / VAH / VAL / HVN) in trend rialzista, con delta in acquisto che sale.
//  B. Rottura di una resistenza con picco di volume e delta fortemente in acquisto.
//  C. Assorbimento in area di supporto: vendite aggressive assorbite vicino a un nodo.
//  D. Divergenza: nuovo minimo (massimo per gli short) con delta che migliora (peggiora).
//
// Le soglie sono fissate PRIMA dei test e non ottimizzate sui dati. Le regole sono una lettura del flusso,
// non un sistema collaudato: il backtest è in scripts/smc-backtest/signals-backtest.mts.

export const SIG = {
  TOUCH_BELOW: 0.3, // quanto sotto il nodo può essere sceso il prezzo (in unità u)
  TOUCH_ABOVE: 1.0, // quanto sopra il nodo (in unità u)
  DELTA_BOUNCE: 12, // delta 5 minuti minimo (% del volume) per il rimbalzo
  DELTA_BREAK: 20, // delta 5 minuti minimo per la rottura
  SPIKE: 2, // picco di volume: ultimi 3 minuti >= 2x la mediana
  SL_BUFFER: 0.5, // margine di stop oltre l'estremo (in u)
  MIN_RISK_U: 0.8, // rischio minimo (in u)
  RR: 2, // obiettivo a 2 volte il rischio
  COOLDOWN_MIN: 15, // pausa dopo la chiusura di un segnale
  MAX_HOLD_MIN: 240, // chiusura forzata dopo 4 ore
  MIN_U: 0.4, // unità di volatilità minima in $ (oro)
};

const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const median = (a) => {
  const b = [...a].sort((x, y) => x - y);
  const m = b.length >> 1;
  return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : 0;
};

// Unità di volatilità u: escursione media (massimo-minimo) di una candela da 5 minuti nelle ultime 2 ore.
export function volUnit(bars, minU = SIG.MIN_U) {
  const n = Math.min(bars.length, 120);
  if (n < 30) return null;
  const sl = bars.slice(bars.length - n);
  const ranges = [];
  for (let i = 0; i + 5 <= sl.length; i += 5) {
    const g = sl.slice(i, i + 5);
    ranges.push(Math.max(...g.map((b) => b.h)) - Math.min(...g.map((b) => b.l)));
  }
  return Math.max(minU, sum(ranges, (x) => x) / ranges.length);
}

const deltaPct = (bars) => {
  const b = sum(bars, (x) => x.bv), s = sum(bars, (x) => x.sv);
  return b + s > 0 ? (100 * (b - s)) / (b + s) : 0;
};

// Nodi di volume dedotti dai dati: POC/VAH/VAL di oggi e di ieri più gli HVN del profilo di oggi.
function nodes(ctx, u) {
  const out = [];
  const add = (p, kind) => {
    if (p == null || !Number.isFinite(p)) return;
    if (!out.some((n) => Math.abs(n.p - p) < 0.5 * u)) out.push({ p, kind });
  };
  const { today, yday } = ctx;
  if (today) { add(today.poc, "POC"); add(today.vah, "VAH"); add(today.val, "VAL"); }
  if (yday) { add(yday.poc, "POC ieri"); add(yday.vah, "VAH ieri"); add(yday.val, "VAL ieri"); }
  (ctx.hvns || []).forEach((p) => add(p, "HVN"));
  return out;
}

// Valuta il momento. ctx = { price, bars (1m, ordinate), today, yday, hvns, absorb }.
// Restituisce un segnale { dir, rule, level, entry, sl, tp, u } oppure null.
export function evaluateSignal(ctx) {
  const bars = ctx.bars;
  if (!bars || bars.length < 120) return null;
  const u = volUnit(bars, ctx.minU);
  if (!u) return null;
  const last = bars[bars.length - 1];
  const price = ctx.price ?? last.c;
  const ns = nodes(ctx, u);
  if (!ns.length) return null;

  const d5 = deltaPct(bars.slice(-5)), d5p = deltaPct(bars.slice(-10, -5));
  const d15 = deltaPct(bars.slice(-15)), d15p = deltaPct(bars.slice(-30, -15));
  // picco di volume: ultimi 3 minuti contro la mediana delle somme a 3 minuti dell'ultima ora
  const v3 = sum(bars.slice(-3), (x) => x.bv + x.sv);
  const hist3 = [];
  for (let i = bars.length - 63; i + 3 <= bars.length - 3; i += 3) hist3.push(sum(bars.slice(i, i + 3), (x) => x.bv + x.sv));
  const spike = median(hist3) > 0 ? v3 / median(hist3) : 0;
  const hi10 = Math.max(...bars.slice(-10).map((b) => b.h)), lo10 = Math.min(...bars.slice(-10).map((b) => b.l));
  const vwap = ctx.today && ctx.today.vwap;
  const absorb = (ctx.absorb || []).filter((a) => a.t >= last.t / 1000 - 600);

  const mk = (dir, rule, level, stopRef) => {
    const long = dir === "long";
    let sl = long ? stopRef - SIG.SL_BUFFER * u : stopRef + SIG.SL_BUFFER * u;
    let risk = Math.abs(price - sl);
    if (risk < SIG.MIN_RISK_U * u) { risk = SIG.MIN_RISK_U * u; sl = long ? price - risk : price + risk; }
    return { dir, rule, level, entry: price, sl, tp: long ? price + SIG.RR * risk : price - SIG.RR * risk, risk, u };
  };

  // --- LONG ---
  const supports = ns.filter((n) => price - n.p >= -SIG.TOUCH_BELOW * u && price - n.p <= SIG.TOUCH_ABOVE * u);
  const trendUp = vwap != null && price > vwap;
  const turningUp = last.c > last.o && last.c > bars[bars.length - 4].c;
  for (const n of supports) {
    if (trendUp && lo10 <= n.p + 0.5 * u && d5 >= SIG.DELTA_BOUNCE && d5 > d5p && turningUp) return mk("long", `Rimbalzo su ${n.kind}`, n.p, Math.min(lo10, n.p - SIG.SL_BUFFER * u));
    const ab = absorb.find((a) => a.s === "B" && Math.abs(a.p - n.p) <= u && price > a.p);
    if (ab && turningUp) return mk("long", `Assorbimento vendite su ${n.kind}`, n.p, Math.min(ab.p, lo10));
  }
  const resBroken = ns.find((n) => {
    const prev = bars.slice(-15, -3);
    return last.c > n.p + 0.3 * u && prev.length && prev.every((b) => b.c < n.p + 0.1 * u) && price - n.p <= 2.5 * u;
  });
  if (resBroken && spike >= SIG.SPIKE && d5 >= SIG.DELTA_BREAK) return mk("long", `Rottura di ${resBroken.kind} con volumi`, resBroken.p, resBroken.p - 0.5 * u);
  const lo30 = Math.min(...bars.slice(-31, -1).map((b) => b.l));
  if (lo10 <= lo30 && d15 > d15p && d15 > -5 && turningUp) return mk("long", "Divergenza di delta (nuovo minimo)", lo10, lo10);

  // --- SHORT ---
  const resists = ns.filter((n) => n.p - price >= -SIG.TOUCH_BELOW * u && n.p - price <= SIG.TOUCH_ABOVE * u);
  const trendDown = vwap != null && price < vwap;
  const turningDown = last.c < last.o && last.c < bars[bars.length - 4].c;
  for (const n of resists) {
    if (trendDown && hi10 >= n.p - 0.5 * u && d5 <= -SIG.DELTA_BOUNCE && d5 < d5p && turningDown) return mk("short", `Rifiuto su ${n.kind}`, n.p, Math.max(hi10, n.p + SIG.SL_BUFFER * u));
    const ab = absorb.find((a) => a.s === "S" && Math.abs(a.p - n.p) <= u && price < a.p);
    if (ab && turningDown) return mk("short", `Assorbimento acquisti su ${n.kind}`, n.p, Math.max(ab.p, hi10));
  }
  const supBroken = ns.find((n) => {
    const prev = bars.slice(-15, -3);
    return last.c < n.p - 0.3 * u && prev.length && prev.every((b) => b.c > n.p - 0.1 * u) && n.p - price <= 2.5 * u;
  });
  if (supBroken && spike >= SIG.SPIKE && d5 <= -SIG.DELTA_BREAK) return mk("short", `Rottura di ${supBroken.kind} con volumi`, supBroken.p, supBroken.p + 0.5 * u);
  const hi30 = Math.max(...bars.slice(-31, -1).map((b) => b.h));
  if (hi10 >= hi30 && d15 < d15p && d15 < 5 && turningDown) return mk("short", "Divergenza di delta (nuovo massimo)", hi10, hi10);
  return null;
}

// Segue un segnale alla volta: apre quando evaluateSignal ne trova uno, lo chiude a stop/target/tempo.
// step(bar, ctx) restituisce un evento { type: "open"|"close", ... } oppure null. Se stop e target cadono nella
// stessa candela vince lo stop (stima prudente).
export class SignalTracker {
  constructor() { this.open = null; this.coolUntil = 0; }
  step(bar, ctx) {
    const nowMs = bar.t + 60000;
    if (this.open) {
      const s = this.open, long = s.dir === "long";
      const hitSl = long ? bar.l <= s.sl : bar.h >= s.sl;
      const hitTp = long ? bar.h >= s.tp : bar.l <= s.tp;
      let r = null, outcome = null;
      if (hitSl) { r = -1; outcome = "sl"; }
      else if (hitTp) { r = SIG.RR; outcome = "tp"; }
      else if (nowMs - s.at >= SIG.MAX_HOLD_MIN * 60000) { r = ((long ? bar.c - s.entry : s.entry - bar.c)) / s.risk; outcome = "timeout"; }
      if (outcome) {
        this.open = null; this.coolUntil = nowMs + SIG.COOLDOWN_MIN * 60000;
        return { type: "close", signal: s, outcome, r, at: nowMs };
      }
      return null;
    }
    if (nowMs < this.coolUntil) return null;
    const sig = evaluateSignal(ctx);
    if (!sig) return null;
    this.open = { ...sig, at: nowMs };
    return { type: "open", signal: this.open, at: nowMs };
  }
}

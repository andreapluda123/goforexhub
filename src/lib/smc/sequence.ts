import type { Candle } from "./engine";

// Modello SMC "a sequenza" per l'oro: H4 (direzione) -> H1 (POI + sweep) -> 5M (CHoCH, displacement, FVG)
// -> ordine limit sul 50% dell'FVG. Segue i parametri numerici della specifica, in dollari
// (1.000 punti = 10,00 $). Funzioni pure: dato uno storico di candele a 5 minuti restituiscono i setup
// e, per il backtest, simulano anche l'esito di ciascuno, senza guardare il futuro al momento della decisione.
//
// IPOTESI dove la specifica non dice nulla (da confermare):
//  - swing H1 per la liquidità: 2 candele per lato; liquidità = swing H1 delle ultime 48 ore + minimo/massimo del giorno prima (UTC)
//  - FVG/OB H1 non ancora mitigati nelle ultime 72 ore; FVG H1 di almeno 0,50 $; OB = ultima candela contraria prima di un'onda con corpo >= 1,2 ATR(14)
//  - il CHoCH 5M deve arrivare entro 12 ore dallo sweep; l'ordine limit vale 6 ore
//  - TP2 = ultimo massimo/minimo H1 confermato oltre l'ingresso (almeno pari al TP1)
//  - un solo trade alla volta; chiusura forzata dopo 72 ore dall'esecuzione
//  - nella stessa candela 5M, stop e target insieme: vince lo stop (stima prudente)
export const SEQ = {
  H4_SWING_N: 3,
  H4_BREAK_MIN: 10,
  FIB_LO: 0.618,
  FIB_HI: 0.786,
  H1_SWING_N: 2,
  H1_LEVEL_LOOKBACK: 48,
  H1_POI_LOOKBACK: 72,
  H1_FVG_MIN: 0.5,
  H1_OB_BODY_ATR: 1.2,
  SWEEP_MAX_WICK: 4,
  M5_SWING_N: 2,
  CHOCH_MIN: 0.5,
  DISP_MIN: 6.5,
  DISP_CANDLES: 4,
  FVG_MIN: 1.2,
  SL_BUFFER: 1.5,
  TP1_RR: 3,
  BE_RR: 2,
  BE_OFFSET: 0.3,
  SWEEP_TO_CHOCH_MS: 12 * 3600e3,
  ENTRY_TTL_MS: 6 * 3600e3,
  MAX_HOLD_MS: 72 * 3600e3,
  SPREAD: 0.3,
} as const;

const M5 = 300e3;
const H1 = 3600e3;
const H4 = 4 * 3600e3;

export interface SeqTrade {
  dir: "long" | "short";
  sweepAt: number; // chiusura della candela H1 dello sweep
  placedAt: number; // chiusura della candela 5M che completa CHoCH + displacement + FVG
  filledAt: number | null;
  closedAt: number;
  entry: number;
  sl: number;
  tp1: number;
  tp2: number;
  risk: number;
  sweepExtreme: number;
  poi: { lo: number; hi: number; kind: "OB" | "FVG" };
  outcome: "cancelled" | "expired" | "sl" | "be" | "tp1_be" | "tp1_tp2" | "timeout";
  rGross: number; // risultato in multipli di R (0 se mai eseguito)
  rNet: number; // dopo lo spread
}

// ---------- utilità ----------
export function aggregate(c5: Candle[], ms: number): Candle[] {
  const out: Candle[] = [];
  const need = ms / M5;
  let cur: Candle | null = null;
  let n = 0;
  for (const c of c5) {
    const b = Math.floor(c.t / ms) * ms;
    if (!cur || cur.t !== b) {
      if (cur && n === need) out.push(cur);
      cur = { t: b, o: c.o, h: c.h, l: c.l, c: c.c };
      n = 1;
    } else {
      cur.h = Math.max(cur.h, c.h);
      cur.l = Math.min(cur.l, c.l);
      cur.c = c.c;
      n++;
    }
  }
  if (cur && n === need) out.push(cur);
  return out;
}

function swings(cs: Candle[], n: number) {
  const highs: { i: number; p: number }[] = [];
  const lows: { i: number; p: number }[] = [];
  for (let i = n; i < cs.length - n; i++) {
    let isH = true, isL = true;
    for (let k = 1; k <= n; k++) {
      if (cs[i].h <= cs[i - k].h || cs[i].h < cs[i + k].h) isH = false;
      if (cs[i].l >= cs[i - k].l || cs[i].l > cs[i + k].l) isL = false;
    }
    if (isH) highs.push({ i, p: cs[i].h });
    if (isL) lows.push({ i, p: cs[i].l });
  }
  return { highs, lows };
}

function atr(cs: Candle[], i: number, period = 14): number {
  if (i < period) return NaN;
  let s = 0;
  for (let k = i - period + 1; k <= i; k++) s += Math.max(cs[k].h - cs[k].l, Math.abs(cs[k].h - cs[k - 1].c), Math.abs(cs[k].l - cs[k - 1].c));
  return s / period;
}

// Specchio dei prezzi: permette di scrivere la logica solo per i BUY e usarla anche per i SELL.
const mirror = (cs: Candle[]): Candle[] => cs.map((c) => ({ t: c.t, o: -c.o, h: -c.l, l: -c.h, c: -c.c }));

// ---------- Fase 1: H4 (solo BUY; i SELL passano dallo specchio) ----------
interface H4State {
  bias: 1 | 0;
  lo: number; // origine dell'impulso
  hi: number; // massimo del range
}

function h4State(h4: Candle[]): H4State {
  const none: H4State = { bias: 0, lo: 0, hi: 0 };
  const N = SEQ.H4_SWING_N;
  if (h4.length < N * 4) return none;
  const { highs, lows } = swings(h4, N);
  const brokenH = new Set<number>();
  let bias = 0;
  let breakIdx = -1;
  for (let j = N * 2; j < h4.length; j++) {
    const lh = highs.filter((s) => s.i + N <= j && !brokenH.has(s.i)).pop();
    if (lh && h4[j].c >= lh.p + SEQ.H4_BREAK_MIN) {
      bias = 1;
      breakIdx = j;
      highs.forEach((s) => s.i + N <= j && brokenH.add(s.i));
    }
  }
  if (bias !== 1) return none;
  const anchor = lows.filter((s) => s.i < breakIdx && s.i + N <= breakIdx).pop();
  if (!anchor) return none;
  // il bias cade se dopo la rottura il prezzo chiude sotto l'origine dell'impulso
  for (let j = breakIdx; j < h4.length; j++) if (h4[j].c < anchor.p) return none;
  let hi = -Infinity;
  for (let j = anchor.i; j < h4.length; j++) hi = Math.max(hi, h4[j].h);
  return { bias: 1, lo: anchor.p, hi };
}

// ---------- Fase 2: H1 (POI + sweep) ----------
interface Poi {
  lo: number;
  hi: number;
  kind: "OB" | "FVG";
}

function findPoi(h1: Candle[], k: number, bandLo: number, bandHi: number): Poi | null {
  const from = Math.max(2, k - SEQ.H1_POI_LOOKBACK);
  let best: Poi | null = null;
  for (let i = k; i >= from; i--) {
    // FVG rialzista
    const gap = h1[i].l - h1[i - 2].h;
    if (gap >= SEQ.H1_FVG_MIN) {
      const z = { lo: h1[i - 2].h, hi: h1[i].l, kind: "FVG" as const };
      if (z.lo <= bandHi && z.hi >= bandLo && !mitigated(h1, i, k, z.lo)) best = best ?? z;
    }
    // order block: ultima candela ribassista prima di un'onda rialzista con corpo grande
    const a = atr(h1, i);
    if (!Number.isNaN(a) && h1[i].c > h1[i].o && h1[i].c - h1[i].o >= SEQ.H1_OB_BODY_ATR * a) {
      for (let m = i - 1; m >= Math.max(0, i - 4); m--) {
        if (h1[m].c < h1[m].o) {
          const z = { lo: h1[m].l, hi: h1[m].h, kind: "OB" as const };
          if (z.lo <= bandHi && z.hi >= bandLo && !mitigated(h1, i, k, z.lo)) best = best ?? z;
          break;
        }
      }
    }
    if (best) break;
  }
  return best;
}

// zona mitigata se dopo la sua formazione una candela H1 (prima di k) ha chiuso sotto il suo minimo
function mitigated(h1: Candle[], formedAt: number, k: number, zoneLo: number): boolean {
  for (let j = formedAt + 1; j < k; j++) if (h1[j].c < zoneLo) return true;
  return false;
}

function dayLow(h1: Candle[], k: number): number | null {
  const day = Math.floor(h1[k].t / 86400e3);
  let lo = Infinity;
  for (let j = k - 1; j >= 0; j--) {
    const d = Math.floor(h1[j].t / 86400e3);
    if (d === day - 1) lo = Math.min(lo, h1[j].l);
    if (d < day - 1) break;
  }
  return Number.isFinite(lo) ? lo : null;
}

// ---------- ricerca e simulazione (solo BUY su candele eventualmente specchiate) ----------
function runLong(c5: Candle[], flip: boolean): SeqTrade[] {
  const h1 = aggregate(c5, H1);
  const h4 = aggregate(c5, H4);
  const idxAt = new Map<number, number>();
  c5.forEach((c, i) => idxAt.set(c.t, i));
  const trades: SeqTrade[] = [];
  const sign = flip ? -1 : 1;
  const px = (p: number) => sign * p; // riporta un prezzo nello spazio reale
  let busyUntil = 0;
  let h4Count = 0;
  let st: H4State = { bias: 0, lo: 0, hi: 0 };

  for (let k = 10; k < h1.length; k++) {
    const end = h1[k].t + H1;
    if (end <= busyUntil) continue;
    // H4 chiuse fino a questo momento
    let n = h4Count;
    while (n < h4.length && h4[n].t + H4 <= end) n++;
    if (n !== h4Count) {
      h4Count = n;
      st = h4State(h4.slice(0, n));
    }
    if (st.bias !== 1) continue;
    const range = st.hi - st.lo;
    if (range <= 0) continue;
    const mid = st.lo + range / 2;
    if (h1[k].c >= mid) continue; // solo Discount per i BUY
    const bandTop = st.hi - SEQ.FIB_LO * range;
    const bandBot = st.hi - SEQ.FIB_HI * range;

    // sweep della liquidità sul minimo H1 appena chiuso
    const { lows } = swings(h1.slice(Math.max(0, k - SEQ.H1_LEVEL_LOOKBACK), k + 1), SEQ.H1_SWING_N);
    const offset = Math.max(0, k - SEQ.H1_LEVEL_LOOKBACK);
    const levels = lows.filter((s) => offset + s.i <= k - 1 - SEQ.H1_SWING_N).map((s) => s.p);
    const pdl = dayLow(h1, k);
    if (pdl !== null) levels.push(pdl);
    const cand = h1[k];
    const lvl = levels.find((L) => cand.l < L && L - cand.l <= SEQ.SWEEP_MAX_WICK && cand.c > L);
    if (lvl === undefined) continue;

    const poi = findPoi(h1, k, bandBot, bandTop);
    if (!poi) continue;
    if (!(cand.l <= poi.hi && cand.h >= poi.lo)) continue; // lo sweep deve avvenire dentro il POI

    const sweepExtreme = cand.l;
    const s0 = idxAt.get(end);
    if (s0 === undefined) continue;

    // ---- Fase 3-4: 5M ----
    const limitJ = Math.min(c5.length - 1, s0 + SEQ.SWEEP_TO_CHOCH_MS / M5);
    let placed: { j: number; entry: number; fvgLo: number; fvgHi: number } | null = null;
    for (let j = s0; j <= limitJ; j++) {
      if (c5[j].l < sweepExtreme - SEQ.SL_BUFFER) break; // setup invalidato: sotto lo stop previsto
      const win = c5.slice(Math.max(0, j - 80), j + 1);
      const jj = win.length - 1;
      const { highs } = swings(win, SEQ.M5_SWING_N);
      const sh = highs.filter((s) => s.i + SEQ.M5_SWING_N <= jj).pop();
      if (!sh) continue;
      if (c5[j].c < sh.p + SEQ.CHOCH_MIN) continue;
      const w = c5.slice(Math.max(0, j - (SEQ.DISP_CANDLES - 1)), j + 1);
      const disp = c5[j].h - Math.min(...w.map((c) => c.l));
      if (disp < SEQ.DISP_MIN || c5[j].c <= c5[j].o) continue;
      // FVG dentro il displacement
      let bestGap = 0, lo = 0, hi = 0;
      for (let a = Math.max(0, j - (SEQ.DISP_CANDLES - 1)); a + 2 <= j; a++) {
        const gap = c5[a + 2].l - c5[a].h;
        if (gap >= SEQ.FVG_MIN && gap > bestGap) { bestGap = gap; lo = c5[a].h; hi = c5[a + 2].l; }
      }
      if (!bestGap) continue;
      const ce = (lo + hi) / 2;
      if (ce >= c5[j].c) continue;
      placed = { j, entry: ce, fvgLo: lo, fvgHi: hi };
      break;
    }
    if (!placed) continue;

    // ---- Fase 5: ordine, gestione, esito ----
    const entry = placed.entry;
    const sl = sweepExtreme - SEQ.SL_BUFFER;
    const risk = entry - sl;
    if (risk <= 0) continue;
    const tp1 = entry + SEQ.TP1_RR * risk;
    const beTrig = entry + SEQ.BE_RR * risk;
    const beStop = entry + SEQ.BE_OFFSET;
    const { highs: h1Highs } = swings(h1.slice(Math.max(0, k - 120), k + 1), SEQ.H1_SWING_N);
    const off2 = Math.max(0, k - 120);
    const structural = h1Highs.filter((s) => off2 + s.i <= k - SEQ.H1_SWING_N && s.p > entry).pop();
    const tp2 = Math.max(structural?.p ?? tp1, tp1);

    const placedAt = c5[placed.j].t + M5;
    let filledAt: number | null = null;
    let be = false, tp1Hit = false;
    let outcome: SeqTrade["outcome"] = "expired";
    let rGross = 0;
    let closedAt = placedAt + SEQ.ENTRY_TTL_MS;
    let done = false;
    for (let m = placed.j + 1; m < c5.length && !done; m++) {
      const c = c5[m];
      if (filledAt === null) {
        if (c.t >= placedAt + SEQ.ENTRY_TTL_MS) { outcome = "expired"; closedAt = c.t; break; }
        if (c.l <= sl || c.h >= tp1) { outcome = "cancelled"; closedAt = c.t; break; }
        if (c.l <= entry) filledAt = c.t; else continue;
        // la candela di esecuzione conta anche per lo stop (stima prudente)
      }
      const stop = be ? beStop : sl;
      if (c.l <= stop) {
        if (tp1Hit) { outcome = "tp1_be"; rGross = 0.5 * SEQ.TP1_RR + 0.5 * ((stop - entry) / risk); }
        else if (be) { outcome = "be"; rGross = (stop - entry) / risk; }
        else { outcome = "sl"; rGross = -1; }
        closedAt = c.t + M5; done = true; break;
      }
      if (!be && c.h >= beTrig) { be = true; if (c.l <= beStop) { outcome = tp1Hit ? "tp1_be" : "be"; rGross = tp1Hit ? 0.5 * SEQ.TP1_RR + 0.5 * (SEQ.BE_OFFSET / risk) : SEQ.BE_OFFSET / risk; closedAt = c.t + M5; done = true; break; } }
      if (!tp1Hit && c.h >= tp1) tp1Hit = true;
      if (tp1Hit && c.h >= tp2) { outcome = "tp1_tp2"; rGross = 0.5 * SEQ.TP1_RR + 0.5 * ((tp2 - entry) / risk); closedAt = c.t + M5; done = true; break; }
      if (filledAt !== null && c.t - filledAt >= SEQ.MAX_HOLD_MS) {
        const r = (c.c - entry) / risk;
        outcome = "timeout"; rGross = tp1Hit ? 0.5 * SEQ.TP1_RR + 0.5 * r : r; closedAt = c.t + M5; done = true; break;
      }
    }
    if (!done && filledAt !== null) { outcome = "timeout"; rGross = 0; closedAt = c5[c5.length - 1].t + M5; }
    busyUntil = closedAt;
    const filled = filledAt !== null;
    trades.push({
      dir: flip ? "short" : "long",
      sweepAt: end, placedAt, filledAt, closedAt,
      entry: px(entry), sl: px(sl), tp1: px(tp1), tp2: px(tp2), risk, sweepExtreme: px(sweepExtreme),
      poi: flip ? { lo: -poi.hi, hi: -poi.lo, kind: poi.kind } : poi,
      outcome, rGross: filled ? rGross : 0, rNet: filled ? rGross - SEQ.SPREAD / risk : 0,
    });
  }
  return trades;
}

// Setup e simulazione su tutto lo storico a 5 minuti (BUY e SELL, un trade alla volta).
export function runSequence(c5: Candle[]): SeqTrade[] {
  const longs = runLong(c5, false);
  const shorts = runLong(mirror(c5), true);
  const all = [...longs, ...shorts].sort((a, b) => a.placedAt - b.placedAt);
  const out: SeqTrade[] = [];
  let busy = 0;
  for (const t of all) {
    if (t.placedAt < busy) continue; // già in un trade (o in attesa di uno)
    out.push(t);
    busy = t.closedAt;
  }
  return out;
}

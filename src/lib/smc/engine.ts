// Motore SMC deterministico per XAUUSD H1: struttura, liquidità, sweep, aree (FVG/OB), premium/discount e piano 1:2.
// Nessuna AI: ogni numero deriva da regole scritte, quindi il risultato è spiegabile e ripetibile.

export interface Candle {
  t: number; // millisecondi UTC di apertura candela
  o: number;
  h: number;
  l: number;
  c: number;
}

export type Dir = "long" | "short";
export type Quality = "high" | "medium" | "low";

export interface Zone {
  lo: number;
  hi: number;
  kind: "FVG" | "OB" | "FVG+OB" | "OTE";
}

export interface SmcResult {
  dir: Dir;
  quality: Quality;
  score: number; // 0-6
  checks: { key: string; ok: boolean }[];
  price: number;
  atr: number;
  atH: string; // ultima candela usata (UTC)
  structure: { trend: "up" | "down" | "range"; lastEvent: { kind: "BOS" | "CHoCH"; dir: "up" | "down"; level: number } | null; protectedLevel: number | null };
  liquidity: { pdh: number | null; pdl: number | null; asiaH: number | null; asiaL: number | null };
  sweep: { side: "buy-side" | "sell-side"; level: number; barsAgo: number } | null;
  range: { lo: number; hi: number; eq: number; zone: "premium" | "discount" };
  zone: Zone;
  plan: { type: "limit" | "market"; entry: number; sl: number; tp: number; risk: number; rr: 2; validUntil: string; invalidation: number };
  target: { label: string; level: number } | null;
  chart: { candles: Candle[]; pdh: number | null; pdl: number | null };
}

// ---------- utilità ----------

function atrSeries(cs: Candle[], period = 14): number[] {
  const tr = cs.map((c, i) => (i === 0 ? c.h - c.l : Math.max(c.h - c.l, Math.abs(c.h - cs[i - 1].c), Math.abs(c.l - cs[i - 1].c))));
  return tr.map((_, i) => {
    if (i < period) return NaN;
    let s = 0;
    for (let k = i - period + 1; k <= i; k++) s += tr[k];
    return s / period;
  });
}

interface Swing {
  i: number;
  p: number;
}

function findSwings(cs: Candle[], n: number): { highs: Swing[]; lows: Swing[] } {
  const highs: Swing[] = [];
  const lows: Swing[] = [];
  for (let i = n; i < cs.length - n; i++) {
    let isH = true;
    let isL = true;
    for (let k = 1; k <= n; k++) {
      if (cs[i].h <= cs[i - k].h || cs[i].h < cs[i + k].h) isH = false;
      if (cs[i].l >= cs[i - k].l || cs[i].l > cs[i + k].l) isL = false;
    }
    if (isH) highs.push({ i, p: cs[i].h });
    if (isL) lows.push({ i, p: cs[i].l });
  }
  return { highs, lows };
}

const fmtUtc = (t: number) => new Date(t).toISOString().slice(0, 16).replace("T", " ") + " UTC";

// Tipo di ingresso e prezzo per una zona: "market" se il prezzo è già dentro, "limit" se bisogna
// aspettare che ci arrivi.
function planEntryType(zoneLo: number, zoneHi: number, price: number, biasDir: 1 | -1) {
  const zmid = (zoneLo + zoneHi) / 2;
  const inside = price >= zoneLo && price <= zoneHi;
  const type: "limit" | "market" = inside ? "market" : "limit";
  const entry = inside ? price : biasDir === 1 ? Math.min(zmid, price) : Math.max(zmid, price);
  return { zmid, type, entry };
}

// Un ingresso "limit" già toccato nelle ultime `lookback` candele è un'idea già scattata (vinta,
// persa o ancora in corso): non va riproposta come se fosse ancora da aspettare.
function recentlyTouched(cs: Candle[], N: number, biasDir: 1 | -1, entry: number, lookback = 24): boolean {
  const from = Math.max(0, N - 1 - lookback);
  for (let j = from; j <= N - 1; j++) {
    if (biasDir === 1 && cs[j].l <= entry) return true;
    if (biasDir === -1 && cs[j].h >= entry) return true;
  }
  return false;
}

// ---------- struttura (BOS / CHoCH) ----------

function structure(cs: Candle[], n: number) {
  const { highs, lows } = findSwings(cs, n);
  let trend = 0;
  let last: SmcResult["structure"]["lastEvent"] = null;
  let lastEventIdx = -1;
  const brokenH = new Set<number>();
  const brokenL = new Set<number>();
  for (let j = n * 2; j < cs.length; j++) {
    const confH = highs.filter((s) => s.i + n <= j && !brokenH.has(s.i));
    const confL = lows.filter((s) => s.i + n <= j && !brokenL.has(s.i));
    const lh = confH[confH.length - 1];
    const ll = confL[confL.length - 1];
    if (lh && cs[j].c > lh.p) {
      last = { kind: trend === -1 ? "CHoCH" : "BOS", dir: "up", level: lh.p };
      lastEventIdx = j;
      trend = 1;
      confH.forEach((s) => brokenH.add(s.i));
    } else if (ll && cs[j].c < ll.p) {
      last = { kind: trend === 1 ? "CHoCH" : "BOS", dir: "down", level: ll.p };
      lastEventIdx = j;
      trend = -1;
      confL.forEach((s) => brokenL.add(s.i));
    }
  }
  return { trend, last, lastEventIdx, highs, lows };
}

// ---------- analisi principale ----------

export function analyze(all: Candle[]): SmcResult | { error: string } {
  const cs = all.slice(-300);
  if (cs.length < 80) return { error: "not enough data" };
  const atrs = atrSeries(cs);
  const N = cs.length;
  const atr = atrs[N - 1];
  if (!atr || Number.isNaN(atr)) return { error: "atr unavailable" };
  const price = cs[N - 1].c;

  // struttura esterna (n=5) e interna (n=2)
  const ext = structure(cs, 5);
  const highs = ext.highs;
  const lows = ext.lows;
  const lastH = highs.slice(-2);
  const lastL = lows.slice(-2);
  let trend: "up" | "down" | "range" = "range";
  if (lastH.length === 2 && lastL.length === 2) {
    if (lastH[1].p > lastH[0].p && lastL[1].p > lastL[0].p) trend = "up";
    else if (lastH[1].p < lastH[0].p && lastL[1].p < lastL[0].p) trend = "down";
  }
  let biasDir: 1 | -1 = ext.trend === 1 ? 1 : ext.trend === -1 ? -1 : 1;
  if (trend === "up") biasDir = 1;
  else if (trend === "down") biasDir = -1;
  else if (ext.trend === 0) {
    const mid = (Math.max(...cs.slice(-100).map((c) => c.h)) + Math.min(...cs.slice(-100).map((c) => c.l))) / 2;
    biasDir = price >= mid ? 1 : -1;
  }
  const dir: Dir = biasDir === 1 ? "long" : "short";

  // liquidità: PDH/PDL e range asiatico
  const lastDay = new Date(cs[N - 1].t).toISOString().slice(0, 10);
  const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);
  const prevDayStr = [...new Set(cs.map((c) => dayOf(c.t)))].filter((d) => d < lastDay).pop();
  const prev = cs.filter((c) => dayOf(c.t) === prevDayStr);
  const pdh = prev.length ? Math.max(...prev.map((c) => c.h)) : null;
  const pdl = prev.length ? Math.min(...prev.map((c) => c.l)) : null;
  const hourOf = (t: number) => new Date(t).getUTCHours();
  const asiaDay = hourOf(cs[N - 1].t) >= 6 ? lastDay : prevDayStr;
  const asia = cs.filter((c) => dayOf(c.t) === asiaDay && hourOf(c.t) < 6);
  const asiaH = asia.length ? Math.max(...asia.map((c) => c.h)) : null;
  const asiaL = asia.length ? Math.min(...asia.map((c) => c.l)) : null;

  // livelli candidati per gli sweep
  const levels: { side: "buy-side" | "sell-side"; level: number }[] = [];
  if (pdh) levels.push({ side: "buy-side", level: pdh });
  if (pdl) levels.push({ side: "sell-side", level: pdl });
  if (asiaH) levels.push({ side: "buy-side", level: asiaH });
  if (asiaL) levels.push({ side: "sell-side", level: asiaL });
  highs.slice(-3).forEach((s) => levels.push({ side: "buy-side", level: s.p }));
  lows.slice(-3).forEach((s) => levels.push({ side: "sell-side", level: s.p }));

  let sweep: SmcResult["sweep"] = null;
  for (let j = N - 1; j >= N - 24 && j >= 1 && !sweep; j--) {
    const a = atrs[j] || atr;
    for (const lv of levels) {
      if (lv.side === "buy-side" && cs[j].h > lv.level && cs[j].c < lv.level && cs[j].h - lv.level >= 0.15 * a && j > (highs.find((s) => s.p === lv.level)?.i ?? -1)) {
        sweep = { side: "buy-side", level: lv.level, barsAgo: N - 1 - j };
        break;
      }
      if (lv.side === "sell-side" && cs[j].l < lv.level && cs[j].c > lv.level && lv.level - cs[j].l >= 0.15 * a && j > (lows.find((s) => s.p === lv.level)?.i ?? -1)) {
        sweep = { side: "sell-side", level: lv.level, barsAgo: N - 1 - j };
        break;
      }
    }
  }

  // dealing range
  let rLo: number;
  let rHi: number;
  if (biasDir === 1) {
    const l = lows[lows.length - 1];
    rLo = l ? l.p : Math.min(...cs.slice(-60).map((c) => c.l));
    rHi = Math.max(...cs.slice(l ? l.i : N - 60).map((c) => c.h));
  } else {
    const h = highs[highs.length - 1];
    rHi = h ? h.p : Math.max(...cs.slice(-60).map((c) => c.h));
    rLo = Math.min(...cs.slice(h ? h.i : N - 60).map((c) => c.l));
  }
  if (rHi - rLo < 1.5 * atr) {
    rHi = Math.max(...cs.slice(-60).map((c) => c.h));
    rLo = Math.min(...cs.slice(-60).map((c) => c.l));
  }
  const eq = (rHi + rLo) / 2;

  // aree d'interesse nella direzione del bias: FVG e order block non invalidati
  interface Cand {
    zone: Zone;
    idx: number;
    score: number;
  }
  const cands: Cand[] = [];
  for (let i = N - 1; i >= 2 && i >= N - 90; i--) {
    const a = atrs[i] || atr;
    if (biasDir === 1) {
      const gapLo = cs[i - 2].h;
      const gapHi = cs[i].l;
      if (gapHi - gapLo >= 0.3 * a) {
        const invalid = cs.slice(i + 1).some((c) => c.c < gapLo);
        if (!invalid) cands.push({ zone: { lo: gapLo, hi: gapHi, kind: "FVG" }, idx: i, score: 0 });
      }
    } else {
      const gapHi = cs[i - 2].l;
      const gapLo = cs[i].h;
      if (gapHi - gapLo >= 0.3 * a) {
        const invalid = cs.slice(i + 1).some((c) => c.c > gapHi);
        if (!invalid) cands.push({ zone: { lo: gapLo, hi: gapHi, kind: "FVG" }, idx: i, score: 0 });
      }
    }
    // order block: ultima candela contraria prima di uno spostamento (corpo > 1,4 ATR)
    const body = Math.abs(cs[i].c - cs[i].o);
    if (body > 1.4 * a && i >= 2) {
      if (biasDir === 1 && cs[i].c > cs[i].o) {
        for (let k = i - 1; k >= Math.max(0, i - 4); k--) {
          if (cs[k].c < cs[k].o) {
            const z = { lo: cs[k].l, hi: cs[k].h, kind: "OB" as const };
            if (!cs.slice(i + 1).some((c) => c.c < z.lo)) cands.push({ zone: z, idx: k, score: 0 });
            break;
          }
        }
      }
      if (biasDir === -1 && cs[i].c < cs[i].o) {
        for (let k = i - 1; k >= Math.max(0, i - 4); k--) {
          if (cs[k].c > cs[k].o) {
            const z = { lo: cs[k].l, hi: cs[k].h, kind: "OB" as const };
            if (!cs.slice(i + 1).some((c) => c.c > z.hi)) cands.push({ zone: z, idx: k, score: 0 });
            break;
          }
        }
      }
    }
  }

  // solo aree dal lato giusto del prezzo (sotto per acquisti, sopra per vendite) o che lo contengono
  // e abbastanza vicine da poter essere raggiunte (entro 5 ATR dal prezzo)
  const usable = cands.filter((c) => (biasDir === 1 ? c.zone.lo < price : c.zone.hi > price) && Math.abs(price - (c.zone.lo + c.zone.hi) / 2) <= 5 * atr);
  for (const c of usable) {
    const overlap = usable.some((o) => o !== c && o.zone.kind !== c.zone.kind && o.zone.lo <= c.zone.hi && o.zone.hi >= c.zone.lo);
    const mid = (c.zone.lo + c.zone.hi) / 2;
    const proper = biasDir === 1 ? mid < eq : mid > eq;
    const dist = Math.abs(price - mid) / atr;
    c.score = (overlap ? 2 : 0) + (proper ? 2 : 0) + (dist <= 3 ? 1 : 0) - (dist > 6 ? 2 : 0) + (N - c.idx <= 30 ? 1 : 0);
    if (overlap) c.zone = { ...c.zone, kind: "FVG+OB" };
  }
  usable.sort((a, b) => b.score - a.score || Math.abs(price - (a.zone.lo + a.zone.hi) / 2) - Math.abs(price - (b.zone.lo + b.zone.hi) / 2));

  // Scelta della zona: si scorre l'elenco (già ordinato per punteggio) e si salta ogni zona il cui
  // ingresso limit è già stato toccato nelle ultime ore (idea già scattata, non più da aspettare) —
  // così un'analisi già vinta o persa durante la notte non viene riproposta come se fosse nuova.
  let zone: Zone | null = null;
  let zmid = 0;
  let type: "limit" | "market" = "limit";
  let entry = 0;
  for (const cand of usable) {
    const p = planEntryType(cand.zone.lo, cand.zone.hi, price, biasDir);
    if (p.type === "limit" && recentlyTouched(cs, N, biasDir, p.entry)) continue;
    zone = cand.zone;
    zmid = p.zmid;
    type = p.type;
    entry = p.entry;
    break;
  }

  if (!zone) {
    // nessuna area pulita e vicina rimasta fresca: zona OTE (62-79%) dell'ultimo impulso interno
    const inner = findSwings(cs, 2);
    let a0: number;
    let b0: number;
    if (biasDir === 1) {
      const l = inner.lows[inner.lows.length - 1];
      a0 = l ? l.p : Math.min(...cs.slice(-24).map((c) => c.l));
      b0 = Math.max(...cs.slice(l ? l.i : N - 24).map((c) => c.h));
    } else {
      const h = inner.highs[inner.highs.length - 1];
      b0 = h ? h.p : Math.max(...cs.slice(-24).map((c) => c.h));
      a0 = Math.min(...cs.slice(h ? h.i : N - 24).map((c) => c.l));
    }
    if (b0 - a0 < 1.2 * atr) {
      a0 = Math.min(...cs.slice(-24).map((c) => c.l));
      b0 = Math.max(...cs.slice(-24).map((c) => c.h));
    }
    const p1 = biasDir === 1 ? b0 - 0.79 * (b0 - a0) : a0 + 0.62 * (b0 - a0);
    const p2 = biasDir === 1 ? b0 - 0.62 * (b0 - a0) : a0 + 0.79 * (b0 - a0);
    const oteZone: Zone = { lo: Math.min(p1, p2), hi: Math.max(p1, p2), kind: "OTE" };
    const p = planEntryType(oteZone.lo, oteZone.hi, price, biasDir);
    if (!(p.type === "limit" && recentlyTouched(cs, N, biasDir, p.entry))) {
      zone = oteZone;
      zmid = p.zmid;
      type = p.type;
      entry = p.entry;
    }
  }

  // Anche la zona di riserva è già scattata di recente: non c'è un'idea fresca da proporre ora.
  if (!zone) return { error: "no fresh setup" };

  // piano di trade 1:2
  const swLow = sweep && sweep.side === "sell-side" && biasDir === 1 ? Math.min(...cs.slice(N - 24).map((c) => c.l)) : null;
  const swHigh = sweep && sweep.side === "buy-side" && biasDir === -1 ? Math.max(...cs.slice(N - 24).map((c) => c.h)) : null;
  let sl: number;
  if (biasDir === 1) {
    sl = Math.min(zone.lo, swLow !== null && swLow < zone.lo && zone.lo - swLow < 2.5 * atr ? swLow : zone.lo) - 0.25 * atr;
    if (entry - sl < 0.8 * atr) sl = entry - 0.8 * atr;
  } else {
    sl = Math.max(zone.hi, swHigh !== null && swHigh > zone.hi && swHigh - zone.hi < 2.5 * atr ? swHigh : zone.hi) + 0.25 * atr;
    if (sl - entry < 0.8 * atr) sl = entry + 0.8 * atr;
  }
  const risk = Math.abs(entry - sl);
  const tp = biasDir === 1 ? entry + 2 * risk : entry - 2 * risk;

  // obiettivo di liquidità più vicino oltre l'ingresso, per contestualizzare il TP
  const targets = [
    ...(biasDir === 1 ? [pdh && { label: "PDH", level: pdh }, asiaH && { label: "Asia high", level: asiaH }, highs.length ? { label: "swing high", level: highs[highs.length - 1].p } : null] : [pdl && { label: "PDL", level: pdl }, asiaL && { label: "Asia low", level: asiaL }, lows.length ? { label: "swing low", level: lows[lows.length - 1].p } : null]),
  ].filter(Boolean) as { label: string; level: number }[];
  const ahead = targets.filter((t) => (biasDir === 1 ? t.level > entry : t.level < entry)).sort((a, b) => Math.abs(a.level - entry) - Math.abs(b.level - entry));
  const target = ahead[0] ?? null;

  // qualità: sei controlli oggettivi
  const evtAligned = ext.last && ((biasDir === 1 && ext.last.dir === "up") || (biasDir === -1 && ext.last.dir === "down")) && N - 1 - ext.lastEventIdx <= 60;
  const sweepAligned = sweep && ((biasDir === 1 && sweep.side === "sell-side") || (biasDir === -1 && sweep.side === "buy-side"));
  const properZone = biasDir === 1 ? zmid < eq : zmid > eq;
  const tpInLiquidity = target ? (biasDir === 1 ? target.level >= tp - 0.5 * atr : target.level <= tp + 0.5 * atr) : false;
  const checks = [
    { key: "trend", ok: trend !== "range" },
    { key: "event", ok: !!evtAligned },
    { key: "sweep", ok: !!sweepAligned },
    { key: "confluence", ok: zone.kind === "FVG+OB" },
    { key: "zone", ok: properZone },
    { key: "target", ok: tpInLiquidity },
  ];
  const score = checks.filter((c) => c.ok).length;
  const quality: Quality = score >= 5 ? "high" : score >= 3 ? "medium" : "low";

  const lastT = cs[N - 1].t;
  return {
    dir,
    quality,
    score,
    checks,
    price,
    atr,
    atH: fmtUtc(lastT),
    structure: {
      trend,
      lastEvent: ext.last,
      protectedLevel: biasDir === 1 ? (lows.length ? lows[lows.length - 1].p : null) : highs.length ? highs[highs.length - 1].p : null,
    },
    liquidity: { pdh, pdl, asiaH, asiaL },
    sweep,
    range: { lo: rLo, hi: rHi, eq, zone: price > eq ? "premium" : "discount" },
    zone,
    plan: {
      type,
      entry,
      sl,
      tp,
      risk,
      rr: 2,
      validUntil: fmtUtc(lastT + 9 * 3600000),
      invalidation: sl,
    },
    target,
    chart: { candles: cs.slice(-72), pdh, pdl },
  };
}

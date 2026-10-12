import type { Candle } from "./engine";
import type { SmcSymbol } from "./symbols";

// Profilo di volume (POC, area di valore) per il blocco "confluenze" delle analisi.
// Fonte dei volumi: i future perpetui di Binance (XAUUSDT, BTCUSDT), gli stessi usati da GoldFlow. I prezzi dei
// perpetui differiscono di poco dallo spot, quindi tutto il profilo viene traslato della differenza tra l'ultimo
// prezzo spot (quello delle candele del motore) e l'ultimo prezzo del future.
// Se Binance non risponde o lo strumento non ha un future (es. GBPUSD) si ripiega su un profilo "per tempo"
// (TPO) costruito dalle candele che il motore ha gia': nessun volume, e lo dice il campo `source`.

export interface VolumeProfile {
  poc: number;
  vah: number; // limite alto dell'area di valore (70% dei volumi)
  val: number; // limite basso
  source: "volume" | "time";
}

// Finestra del profilo per tipo di analisi: abbastanza lunga da avere struttura, abbastanza corta da essere attuale.
export type ProfileKind = "daily" | "weekly" | "monthly";
const WINDOW: Record<ProfileKind, { interval: string; limit: number; tpoBars: number }> = {
  daily: { interval: "15m", limit: 672, tpoBars: 30 }, // 7 giorni di 15 minuti; o ~5 giorni di candele H4
  weekly: { interval: "1h", limit: 720, tpoBars: 30 }, // 30 giorni
  monthly: { interval: "4h", limit: 540, tpoBars: 26 }, // 90 giorni
};

interface Bar {
  h: number;
  l: number;
  v: number;
}

// Distribuisce il volume di ogni barra sulle fasce di prezzo che il suo range attraversa.
function build(bars: Bar[], bin: number): VolumeProfile | null {
  if (bars.length < 10 || !(bin > 0)) return null;
  const lo = Math.min(...bars.map((b) => b.l));
  const hi = Math.max(...bars.map((b) => b.h));
  const n = Math.max(1, Math.ceil((hi - lo) / bin));
  const vol = new Array<number>(n).fill(0);
  for (const b of bars) {
    const a = Math.min(n - 1, Math.floor((b.l - lo) / bin));
    const z = Math.min(n - 1, Math.floor((b.h - lo) / bin));
    const share = b.v / (z - a + 1);
    for (let k = a; k <= z; k++) vol[k] += share;
  }
  let poc = 0;
  for (let k = 1; k < n; k++) if (vol[k] > vol[poc]) poc = k;
  const total = vol.reduce((s, x) => s + x, 0);
  if (!(total > 0)) return null;
  // area di valore: si parte dal POC e si allarga dal lato piu' ricco finche' si copre il 70% del volume
  let a = poc;
  let z = poc;
  let acc = vol[poc];
  while (acc < 0.7 * total && (a > 0 || z < n - 1)) {
    const down = a > 0 ? vol[a - 1] : -1;
    const up = z < n - 1 ? vol[z + 1] : -1;
    if (up >= down) acc += vol[++z];
    else acc += vol[--a];
  }
  const px = (k: number) => lo + (k + 0.5) * bin;
  return { poc: px(poc), vah: lo + (z + 1) * bin, val: lo + a * bin, source: "volume" };
}

async function binanceBars(sym: string, interval: string, limit: number): Promise<{ bars: Bar[]; lastClose: number } | null> {
  const res = await fetch(`https://fapi.binance.com/fapi/v1/klines?symbol=${sym}&interval=${interval}&limit=${limit}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const rows = (await res.json()) as string[][];
  if (!Array.isArray(rows) || rows.length < 50) return null;
  const bars = rows.map((r) => ({ h: +r[2], l: +r[3], v: +r[5] })).filter((b) => Number.isFinite(b.h) && Number.isFinite(b.l) && b.v >= 0);
  return { bars, lastClose: +rows[rows.length - 1][4] };
}

// `candles` sono le candele del motore (spot) e `atr` la sua ATR: la dimensione della fascia e' un quarto di ATR.
const cache = new Map<string, { at: number; p: VolumeProfile | null }>();
export async function volumeProfile(sym: SmcSymbol, kind: ProfileKind, candles: Candle[], atr: number): Promise<VolumeProfile | null> {
  const ck = `${sym.id}:${kind}`;
  const hit = cache.get(ck);
  if (hit && Date.now() - hit.at < 15 * 60 * 1000) return hit.p;
  const p = await compute(sym, kind, candles, atr);
  cache.set(ck, { at: Date.now(), p });
  return p;
}

async function compute(sym: SmcSymbol, kind: ProfileKind, candles: Candle[], atr: number): Promise<VolumeProfile | null> {
  const w = WINDOW[kind];
  const bin = atr / 4;
  const spot = candles[candles.length - 1].c;
  if (sym.futures) {
    try {
      const f = await binanceBars(sym.futures, w.interval, w.limit);
      if (f) {
        const p = build(f.bars, bin);
        if (p) {
          const shift = spot - f.lastClose;
          return { poc: p.poc + shift, vah: p.vah + shift, val: p.val + shift, source: "volume" };
        }
      }
    } catch {
      // Binance non raggiungibile: si usa il profilo per tempo
    }
  }
  const p = build(candles.slice(-w.tpoBars).map((c) => ({ h: c.h, l: c.l, v: 1 })), bin);
  return p ? { ...p, source: "time" } : null;
}

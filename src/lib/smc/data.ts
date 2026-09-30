import type { Candle } from "./engine";

// Candele XAU/USD (TwelveData, piano gratuito), su H1 o H4. La risposta è in cache 5 minuti: tutti gli
// utenti/usi condividono la stessa richiesta per intervallo, quindi il consumo di quota è minimo.
// Cache in memoria dell'istanza: 5 minuti "fresca"; se il fornitore risponde con un errore (limite al minuto
// del piano gratuito) si usa l'ultima serie valida, purché non più vecchia di 12 ore.
const caches: Record<string, { at: number; candles: Candle[] } | null> = { "1h": null, "4h": null };

async function fetchOnce(key: string, interval: string): Promise<Candle[] | null> {
  const url = `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=${interval}&outputsize=320&timezone=UTC&apikey=${key}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  const j = (await res.json()) as { status?: string; values?: { datetime: string; open: string; high: string; low: string; close: string }[] };
  if (!res.ok || j.status === "error" || !j.values?.length) return null;
  return j.values
    .map((v) => ({ t: Date.parse(`${v.datetime.replace(" ", "T")}Z`), o: +v.open, h: +v.high, l: +v.low, c: +v.close }))
    .filter((c) => Number.isFinite(c.t) && Number.isFinite(c.c))
    .reverse();
}

async function getXau(interval: "1h" | "4h"): Promise<Candle[] | null> {
  const key = process.env.TWELVEDATA_API_KEY;
  if (!key) return null;
  const cache = caches[interval];
  if (cache && Date.now() - cache.at < 5 * 60 * 1000) return cache.candles;
  try {
    let candles = await fetchOnce(key, interval);
    if (!candles) {
      await new Promise((r) => setTimeout(r, 2500)); // un secondo tentativo dopo il limite al minuto
      candles = await fetchOnce(key, interval);
    }
    if (candles) {
      caches[interval] = { at: Date.now(), candles };
      return candles;
    }
  } catch {
    // si prova l'ultima serie valida
  }
  return cache && Date.now() - cache.at < 12 * 3600 * 1000 ? cache.candles : null;
}

export function getXauH1(): Promise<Candle[] | null> {
  return getXau("1h");
}

export function getXauH4(): Promise<Candle[] | null> {
  return getXau("4h");
}

// Il mercato dell'oro è chiuso dal venerdì ~22:00 UTC alla domenica ~22:00 UTC.
export function marketClosed(now = new Date()): boolean {
  const d = now.getUTCDay();
  const h = now.getUTCHours();
  return d === 6 || (d === 5 && h >= 21) || (d === 0 && h < 22);
}

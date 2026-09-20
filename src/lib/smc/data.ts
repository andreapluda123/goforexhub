import type { Candle } from "./engine";

// Candele XAU/USD H1 (TwelveData, piano gratuito). La risposta è in cache 5 minuti: tutti gli utenti condividono
// la stessa richiesta, quindi il consumo di quota è minimo.
// Cache in memoria dell'istanza: 5 minuti "fresca"; se il fornitore risponde con un errore (limite al minuto del piano
// gratuito) si usa l'ultima serie valida, purché non più vecchia di 12 ore.
let cache: { at: number; candles: Candle[] } | null = null;

async function fetchOnce(key: string): Promise<Candle[] | null> {
  const url = `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=1h&outputsize=320&timezone=UTC&apikey=${key}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  const j = (await res.json()) as { status?: string; values?: { datetime: string; open: string; high: string; low: string; close: string }[] };
  if (!res.ok || j.status === "error" || !j.values?.length) return null;
  return j.values
    .map((v) => ({ t: Date.parse(`${v.datetime.replace(" ", "T")}Z`), o: +v.open, h: +v.high, l: +v.low, c: +v.close }))
    .filter((c) => Number.isFinite(c.t) && Number.isFinite(c.c))
    .reverse();
}

export async function getXauH1(): Promise<Candle[] | null> {
  const key = process.env.TWELVEDATA_API_KEY;
  if (!key) return null;
  if (cache && Date.now() - cache.at < 5 * 60 * 1000) return cache.candles;
  try {
    let candles = await fetchOnce(key);
    if (!candles) {
      await new Promise((r) => setTimeout(r, 2500)); // un secondo tentativo dopo il limite al minuto
      candles = await fetchOnce(key);
    }
    if (candles) {
      cache = { at: Date.now(), candles };
      return candles;
    }
  } catch {
    // si prova l'ultima serie valida
  }
  return cache && Date.now() - cache.at < 12 * 3600 * 1000 ? cache.candles : null;
}

// Il mercato dell'oro è chiuso dal venerdì ~22:00 UTC alla domenica ~22:00 UTC.
export function marketClosed(now = new Date()): boolean {
  const d = now.getUTCDay();
  const h = now.getUTCHours();
  return d === 6 || (d === 5 && h >= 21) || (d === 0 && h < 22);
}

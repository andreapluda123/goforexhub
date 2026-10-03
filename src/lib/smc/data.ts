import type { Candle } from "./engine";

// Candele XAU/USD (TwelveData, piano gratuito: 800 richieste/giorno), su H1 o H4. Cache in memoria
// dell'istanza per intervallo, così tutti gli utenti/usi condividono la stessa richiesta.
// TTL diverso per intervallo: l'H1 serve reattivo per chi genera un'analisi sul sito; l'H4 forma
// una nuova candela solo ogni 4 ore, quindi una cache più lunga non perde nulla e taglia parecchio
// il consumo di quota (rilevante ora che H4 è interrogato anche da due cron automatiche).
const TTL_MS: Record<string, number> = { "1h": 5 * 60 * 1000, "4h": 20 * 60 * 1000, "1day": 60 * 60 * 1000, "1week": 6 * 60 * 60 * 1000 };
const caches: Record<string, { at: number; candles: Candle[] } | null> = { "1h": null, "4h": null, "1day": null, "1week": null };

async function fetchOnce(key: string, interval: string): Promise<{ candles: Candle[] | null; quotaExceeded: boolean }> {
  const url = `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=${interval}&outputsize=320&timezone=UTC&apikey=${key}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  const j = (await res.json()) as { status?: string; message?: string; values?: { datetime: string; open: string; high: string; low: string; close: string }[] };
  if (!res.ok || j.status === "error" || !j.values?.length) {
    // Quota giornaliera esaurita (429 "API credits"): un secondo tentativo fallirebbe comunque
    // e sprecherebbe un'altra chiamata, quindi va evitato.
    return { candles: null, quotaExceeded: res.status === 429 || /credits/i.test(j.message ?? "") };
  }
  const candles = j.values
    .map((v) => ({ t: Date.parse(`${v.datetime.replace(" ", "T")}Z`), o: +v.open, h: +v.high, l: +v.low, c: +v.close }))
    .filter((c) => Number.isFinite(c.t) && Number.isFinite(c.c))
    .reverse();
  return { candles, quotaExceeded: false };
}

async function getXau(interval: "1h" | "4h" | "1day" | "1week"): Promise<Candle[] | null> {
  const key = process.env.TWELVEDATA_API_KEY;
  if (!key) return null;
  const cache = caches[interval];
  if (cache && Date.now() - cache.at < TTL_MS[interval]) return cache.candles;
  try {
    let r = await fetchOnce(key, interval);
    if (!r.candles && !r.quotaExceeded) {
      await new Promise((res) => setTimeout(res, 2500)); // un secondo tentativo dopo il limite al minuto (non quello giornaliero)
      r = await fetchOnce(key, interval);
    }
    if (r.candles) {
      caches[interval] = { at: Date.now(), candles: r.candles };
      return r.candles;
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

// Candele giornaliere (analisi settimanale) e settimanali (analisi mensile).
export function getXauD1(): Promise<Candle[] | null> {
  return getXau("1day");
}

export function getXauW1(): Promise<Candle[] | null> {
  return getXau("1week");
}

// Il mercato dell'oro è chiuso dal venerdì ~22:00 UTC alla domenica ~22:00 UTC.
export function marketClosed(now = new Date()): boolean {
  const d = now.getUTCDay();
  const h = now.getUTCHours();
  return d === 6 || (d === 5 && h >= 21) || (d === 0 && h < 22);
}

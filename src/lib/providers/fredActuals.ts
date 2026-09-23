// Riempie il valore "attuale" per un piccolo gruppo di indicatori USA ad alto impatto usando la
// Federal Reserve Economic Data (FRED) API, gratuita per sempre (https://fred.stlouisfed.org).
// Il feed di ForexFactory usato per il calendario (vedi calendar.ts) non include MAI un valore
// attuale — non è un limite nostro, la loro chiave "actual" semplicemente non esiste in quel
// feed pubblico. Questo modulo colma il vuoto solo dove siamo certi della corrispondenza esatta
// fonte-indicatore: se il titolo non è in FRED_MAPPINGS, o se la pubblicazione su FRED non è
// abbastanza vicina alla data dell'evento, non si mostra nessun numero — meglio un trattino che
// un dato sbagliato o del mese sbagliato.
//
// Serve una chiave gratuita (registrazione istantanea, nessuna carta):
// https://fredaccount.stlouisfed.org/apikeys — va messa in FRED_API_KEY (.env.local e Vercel).

type FredUnits = "lin" | "chg" | "pch" | "pc1";

interface FredMapping {
  titles: string[]; // titoli esatti (case-insensitive) come li scrive il feed ForexFactory
  seriesId: string;
  units: FredUnits;
  scale?: number; // moltiplicatore prima di formattare (default 1)
  decimals: number;
  suffix: "%" | "K" | "";
}

// Solo indicatori USA per cui la corrispondenza con una serie FRED stabile è certa. Il resto
// (tutti gli altri paesi, e indicatori USA non elencati qui come i PMI di S&P Global o il
// Conference Board Consumer Confidence, che non sono pubblicati su FRED) resta senza attuale,
// come prima di questo modulo.
const FRED_MAPPINGS: FredMapping[] = [
  { titles: ["non-farm employment change", "non-farm payrolls", "nonfarm payrolls"], seriesId: "PAYEMS", units: "chg", decimals: 0, suffix: "K" },
  { titles: ["unemployment rate"], seriesId: "UNRATE", units: "lin", decimals: 1, suffix: "%" },
  { titles: ["cpi m/m"], seriesId: "CPIAUCSL", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["cpi y/y"], seriesId: "CPIAUCSL", units: "pc1", decimals: 1, suffix: "%" },
  { titles: ["core cpi m/m"], seriesId: "CPILFESL", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["core cpi y/y"], seriesId: "CPILFESL", units: "pc1", decimals: 1, suffix: "%" },
  { titles: ["pce price index m/m"], seriesId: "PCEPI", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["pce price index y/y"], seriesId: "PCEPI", units: "pc1", decimals: 1, suffix: "%" },
  { titles: ["core pce price index m/m"], seriesId: "PCEPILFE", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["core pce price index y/y"], seriesId: "PCEPILFE", units: "pc1", decimals: 1, suffix: "%" },
  { titles: ["retail sales m/m"], seriesId: "RSAFS", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["unemployment claims", "initial jobless claims"], seriesId: "ICSA", units: "lin", scale: 1 / 1000, decimals: 0, suffix: "K" },
  { titles: ["continuing jobless claims", "continuing claims"], seriesId: "CCSA", units: "lin", scale: 1 / 1000, decimals: 0, suffix: "K" },
  { titles: ["advance gdp q/q", "prelim gdp q/q", "final gdp q/q", "gdp q/q"], seriesId: "A191RL1Q225SBEA", units: "lin", decimals: 1, suffix: "%" },
  { titles: ["durable goods orders m/m"], seriesId: "DGORDER", units: "pch", decimals: 1, suffix: "%" },
  { titles: ["building permits"], seriesId: "PERMIT", units: "lin", decimals: 0, suffix: "K" },
  { titles: ["housing starts"], seriesId: "HOUST", units: "lin", decimals: 0, suffix: "K" },
  { titles: ["new home sales"], seriesId: "HSN1F", units: "lin", decimals: 0, suffix: "K" },
  { titles: ["industrial production m/m"], seriesId: "INDPRO", units: "pch", decimals: 1, suffix: "%" },
];

function findMapping(title: string): FredMapping | null {
  const t = title.trim().toLowerCase();
  return FRED_MAPPINGS.find((m) => m.titles.includes(t)) ?? null;
}

function formatValue(raw: number, m: FredMapping): string {
  return `${(raw * (m.scale ?? 1)).toFixed(m.decimals)}${m.suffix}`;
}

interface FredObservation {
  date: string;
  value: string;
  realtime_start: string;
}

async function fetchLatestObservation(seriesId: string, units: FredUnits, apiKey: string): Promise<FredObservation | null> {
  const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&units=${units}&sort_order=desc&limit=1&file_type=json&api_key=${apiKey}`;
  const res = await fetch(url, { next: { revalidate: 10800 }, signal: AbortSignal.timeout(8000) }); // 3 ore: i dati macro non cambiano più spesso
  if (!res.ok) return null;
  const j = (await res.json()) as { observations?: FredObservation[] };
  const obs = j.observations?.[0];
  if (!obs || obs.value === "." ) return null; // "." = valore non ancora disponibile su FRED
  return obs;
}

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

// Va chiamata PRIMA di rimuovere il campo "ts" (millisecondi UTC dell'evento) dagli eventi:
// muta "actual" sugli elementi passati quando trova una corrispondenza sicura.
export async function enrichWithFredActuals(events: EnrichableEvent[]): Promise<void> {
  const apiKey = process.env.FRED_API_KEY;
  if (!apiKey) return;
  const now = Date.now();

  await Promise.all(
    events.map(async (e) => {
      if (e.actual || e.currency !== "USD" || e.ts > now) return;
      const mapping = findMapping(e.title);
      if (!mapping) return;
      try {
        const obs = await fetchLatestObservation(mapping.seriesId, mapping.units, apiKey);
        if (!obs) return;
        // La pubblicazione su FRED deve essere vicina alla data dell'evento: altrimenti l'ultimo
        // dato disponibile potrebbe riferirsi a un mese diverso da quello che l'evento annuncia.
        const publishedAt = Date.parse(obs.realtime_start);
        if (!Number.isFinite(publishedAt) || Math.abs(publishedAt - e.ts) > 5 * 86400000) return;
        const num = parseFloat(obs.value);
        if (Number.isNaN(num)) return;
        e.actual = formatValue(num, mapping);
      } catch {
        // meglio nessun dato che un errore che blocca il calendario
      }
    })
  );
}

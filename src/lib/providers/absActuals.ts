// Riempie il valore "attuale" del tasso di disoccupazione australiano usando la Data API
// dell'ABS (Australian Bureau of Statistics), gratuita per sempre e senza chiave
// (https://data.api.abs.gov.au). Stesso spirito degli altri moduli *Actuals.ts: solo AUD, solo
// titoli mappati con certezza.

const BASE = "https://data.api.abs.gov.au/rest/data/LF";
// MEASURE=M13 (Unemployment rate) . SEX=3 (Persons) . AGE=1599 (Total) . TSEST=20 (Seasonally
// Adjusted) . REGION=AUS (Australia) . FREQ=M (Monthly) — ordine e codici verificati con una
// interrogazione live all'API, non a memoria.
const SERIES_KEY = "M13.3.1599.20.AUS.M";
const TITLES = ["unemployment rate"];

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

interface AbsResponse {
  data?: {
    dataSets?: { series?: Record<string, { observations?: Record<string, number[]> }> }[];
    structures?: { dimensions?: { observation?: { values?: { id: string }[] }[] } }[];
  };
}

// L'API dell'ABS non indica quando un dato è stato pubblicato (a differenza di FRED/Eurostat):
// come rete di sicurezza si controlla invece che il periodo dell'ultima osservazione non sia
// troppo lontano dalla data dell'evento (il consueto ritardo di pubblicazione è di 3-6 settimane).
function periodToMs(id: string): number | null {
  const m = id.match(/^(\d{4})-(\d{2})$/);
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, 15);
}

export async function enrichWithAbsActuals(events: EnrichableEvent[]): Promise<void> {
  const now = Date.now();
  const candidates = events.filter((e) => !e.actual && e.currency === "AUD" && e.ts <= now && TITLES.includes(e.title.trim().toLowerCase()));
  if (candidates.length === 0) return;

  let latest: { value: number; periodMs: number } | null | undefined;

  const fetchLatest = async () => {
    if (latest !== undefined) return latest;
    try {
      const res = await fetch(`${BASE}/${SERIES_KEY}?format=json&lastNObservations=1&detail=dataonly`, { next: { revalidate: 10800 } });
      if (!res.ok) { latest = null; return latest; }
      const j = (await res.json()) as AbsResponse;
      const series = j.data?.dataSets?.[0]?.series ?? {};
      const key = Object.keys(series)[0];
      const obsMap = key ? series[key].observations : undefined;
      const timeValues = j.data?.structures?.[0]?.dimensions?.observation?.[0]?.values;
      if (!obsMap || !timeValues) { latest = null; return latest; }
      const idx = Object.keys(obsMap)[0];
      const value = obsMap[idx]?.[0];
      const periodId = timeValues[Number(idx)]?.id;
      const periodMs = periodId ? periodToMs(periodId) : null;
      if (value === undefined || periodMs === null) { latest = null; return latest; }
      latest = { value, periodMs };
    } catch {
      latest = null;
    }
    return latest;
  };

  await Promise.all(
    candidates.map(async (e) => {
      const l = await fetchLatest();
      if (!l) return;
      if (Math.abs(l.periodMs - e.ts) > 70 * 86400000) return; // periodo troppo lontano dalla data dell'evento
      e.actual = `${l.value.toFixed(1)}%`;
    })
  );
}

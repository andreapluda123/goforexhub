// Riempie il valore "attuale" dei principali indicatori australiani usando la Data API dell'ABS
// (Australian Bureau of Statistics), gratuita per sempre e senza chiave
// (https://data.api.abs.gov.au). Stesso spirito degli altri moduli *Actuals.ts: solo AUD, solo
// titoli mappati con certezza, e solo dataflow ABS ancora attivi — "RT" (Retail Trade) e
// "BUSINESS_TURNOVER" sono stati ufficialmente ritirati da ABS (CEASED) e sono stati esclusi
// perché non hanno più dati recenti; niente sostituto trovato finora per le vendite al dettaglio.

const BASE = "https://data.api.abs.gov.au/rest/data";

type AbsKind = "direct" | "index_yoy"; // index_yoy: la chiave punta all'indice, il confronto y/y è calcolato qui

interface AbsMapping {
  titles: string[]; // titoli esatti (case-insensitive) come li scrive il feed ForexFactory
  dataset: string; // dataflow ABS (LF, CPI, ANA_EXP...)
  key: string; // chiave SDMX punto-separata, verificata con una interrogazione live, non a memoria
  kind: AbsKind;
  decimals: number;
  freshDays: number; // finestra di scarto rispetto alla data dell'evento (dipende dalla cadenza: mensile o trimestrale)
}

const ABS_MAPPINGS: AbsMapping[] = [
  // MEASURE=M13 (Unemployment rate) . SEX=3 (Persons) . AGE=1599 (Total) . TSEST=20 (SA) . REGION=AUS . FREQ=M
  { titles: ["unemployment rate"], dataset: "LF", key: "M13.3.1599.20.AUS.M", kind: "direct", decimals: 1, freshDays: 70 },
  // MEASURE=2 (variazione sul periodo precedente) . INDEX=10001 (All groups CPI) . TSEST=10 (Original) . REGION=50 (Australia) . FREQ=Q
  { titles: ["cpi q/q"], dataset: "CPI", key: "2.10001.10.50.Q", kind: "direct", decimals: 1, freshDays: 110 },
  // MEASURE=1 (numero indice): la variazione y/y non è pubblicata come misura diretta per questa
  // combinazione, va calcolata a mano confrontando con l'indice di 4 trimestri prima.
  { titles: ["cpi y/y"], dataset: "CPI", key: "1.10001.10.50.Q", kind: "index_yoy", decimals: 1, freshDays: 110 },
  // MEASURE=PCT_VCH (variazione % a volumi concatenati) . DATA_ITEM=GPM (GDP) . SECTOR=SSS (tutti i settori) . TSEST=20 (SA) . REGION=AUS . FREQ=Q
  { titles: ["gdp q/q"], dataset: "ANA_EXP", key: "PCT_VCH.GPM.SSS.20.AUS.Q", kind: "direct", decimals: 1, freshDays: 110 },
];

function findMapping(title: string): AbsMapping | null {
  const t = title.trim().toLowerCase();
  return ABS_MAPPINGS.find((m) => m.titles.includes(t)) ?? null;
}

// "2026-07" (mensile) -> metà mese; "2026-Q2" (trimestrale) -> metà del trimestre. Solo per il
// controllo di freschezza, non serve maggiore precisione.
function periodToMs(id: string): number | null {
  const m = id.match(/^(\d{4})-(\d{2})$/);
  if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, 15);
  const q = id.match(/^(\d{4})-Q([1-4])$/);
  if (q) return Date.UTC(Number(q[1]), (Number(q[2]) - 1) * 3 + 1, 15);
  return null;
}

interface AbsResponse {
  data?: {
    dataSets?: { series?: Record<string, { observations?: Record<string, number[]> }> }[];
    structures?: { dimensions?: { observation?: { values?: { id: string }[] }[] } }[];
  };
}

interface AbsSeries {
  values: number[]; // dal più recente (indice 0) al più vecchio
  periodIds: string[]; // stesso ordine
}

async function fetchAbsSeries(dataset: string, key: string, lastN: number): Promise<AbsSeries | null> {
  try {
    const url = `${BASE}/${dataset}/${key}?format=json&lastNObservations=${lastN}`;
    const res = await fetch(url, { next: { revalidate: 10800 }, signal: AbortSignal.timeout(8000) }); // 3 ore
    if (!res.ok) return null;
    const j = (await res.json()) as AbsResponse;
    const series = j.data?.dataSets?.[0]?.series ?? {};
    const seriesKey = Object.keys(series)[0];
    const obsMap = seriesKey ? series[seriesKey].observations : undefined;
    const timeValues = j.data?.structures?.[0]?.dimensions?.observation?.[0]?.values;
    if (!obsMap || !timeValues) return null;
    const indices = Object.keys(obsMap).map(Number).sort((a, b) => a - b);
    const values = indices.map((i) => obsMap[String(i)]?.[0]).filter((v): v is number => v !== undefined);
    const periodIds = indices.map((i) => timeValues[i]?.id).filter((p): p is string => !!p);
    if (values.length === 0 || values.length !== periodIds.length) return null;
    return { values, periodIds };
  } catch {
    return null;
  }
}

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

export async function enrichWithAbsActuals(events: EnrichableEvent[]): Promise<void> {
  const now = Date.now();
  const candidates = events.filter((e) => !e.actual && e.currency === "AUD" && e.ts <= now && findMapping(e.title));
  if (candidates.length === 0) return;

  const cache = new Map<string, Promise<AbsSeries | null>>();
  const load = (m: AbsMapping) => {
    const cacheKey = `${m.dataset}:${m.key}`;
    let p = cache.get(cacheKey);
    if (!p) {
      p = fetchAbsSeries(m.dataset, m.key, m.kind === "index_yoy" ? 5 : 1);
      cache.set(cacheKey, p);
    }
    return p;
  };

  await Promise.all(
    candidates.map(async (e) => {
      const mapping = findMapping(e.title);
      if (!mapping) return;
      const series = await load(mapping);
      if (!series) return;
      const periodMs = periodToMs(series.periodIds[0]);
      if (periodMs === null || Math.abs(periodMs - e.ts) > mapping.freshDays * 86400000) return;

      let num: number;
      if (mapping.kind === "direct") {
        num = series.values[0];
      } else {
        if (series.values.length < 5) return; // serve l'indice di 4 trimestri prima
        const yearAgo = series.values[4];
        if (!yearAgo) return;
        num = (series.values[0] / yearAgo - 1) * 100;
      }
      if (!Number.isFinite(num)) return;
      e.actual = `${num.toFixed(mapping.decimals)}%`;
    })
  );
}

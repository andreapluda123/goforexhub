// Riempie il valore "attuale" per i principali indicatori dell'Eurozona usando l'API pubblica di
// Eurostat (https://ec.europa.eu/eurostat/api), gratuita per sempre e senza chiave. Stesso spirito
// di fredActuals.ts (per gli USA): riempie solo dove il titolo è mappato con certezza, il paese è
// EUR, e la pubblicazione è vicina alla data dell'evento — altrimenti resta il trattino.
//
// Nota tecnica: Eurostat non calcola sempre la variazione mensile come FRED (units=pch): per
// l'inflazione va calcolata a mano dall'indice (vedi kind: "index_mm"). Il codice geografico
// "area euro" cambia a volte da un dataset all'altro (composizione dei paesi membri diversa per
// data di aggiornamento): si provano più candidati finché uno risponde con dati.

const BASE = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data";
const GEO_CANDIDATES = ["EA21", "EA20", "EA19", "EA"];

type EurostatKind = "direct" | "index_mm";

interface EurostatMapping {
  titles: string[]; // titoli esatti (case-insensitive) come li scrive il feed ForexFactory
  dataset: string;
  params: Record<string, string>;
  kind: EurostatKind;
  decimals: number;
}

const EUROSTAT_MAPPINGS: EurostatMapping[] = [
  { titles: ["cpi y/y", "cpi flash estimate y/y", "hicp y/y"], dataset: "prc_hicp_manr", params: { unit: "RCH_A", coicop: "CP00" }, kind: "direct", decimals: 1 },
  { titles: ["core cpi y/y", "core cpi flash estimate y/y"], dataset: "prc_hicp_manr", params: { unit: "RCH_A", coicop: "TOT_X_NRG_FOOD" }, kind: "direct", decimals: 1 },
  { titles: ["cpi m/m"], dataset: "prc_hicp_midx", params: { unit: "I15", coicop: "CP00" }, kind: "index_mm", decimals: 1 },
  { titles: ["core cpi m/m"], dataset: "prc_hicp_midx", params: { unit: "I15", coicop: "TOT_X_NRG_FOOD" }, kind: "index_mm", decimals: 1 },
  { titles: ["unemployment rate"], dataset: "une_rt_m", params: { unit: "PC_ACT", s_adj: "SA", age: "TOTAL", sex: "T" }, kind: "direct", decimals: 1 },
  { titles: ["gdp q/q", "flash gdp q/q", "advance gdp q/q", "prelim gdp q/q", "final gdp q/q"], dataset: "namq_10_gdp", params: { na_item: "B1GQ", s_adj: "SCA", unit: "CLV_PCH_PRE" }, kind: "direct", decimals: 1 },
  { titles: ["retail sales m/m"], dataset: "sts_trtu_m", params: { nace_r2: "G47", s_adj: "SCA", unit: "PCH_PRE", indic_bt: "VOL_SLS" }, kind: "direct", decimals: 1 },
  { titles: ["industrial production m/m"], dataset: "sts_inpr_m", params: { nace_r2: "B-D", s_adj: "SCA", unit: "PCH_PRE", indic_bt: "PRD" }, kind: "direct", decimals: 1 },
];

function findMapping(title: string): EurostatMapping | null {
  const t = title.trim().toLowerCase();
  return EUROSTAT_MAPPINGS.find((m) => m.titles.includes(t)) ?? null;
}

interface EurostatSeries {
  order: string[]; // periodi in ordine cronologico crescente
  values: Map<string, number>; // periodo -> valore (solo quelli già pubblicati)
  updated: string; // data di ultimo aggiornamento del dataset (ISO)
}

async function fetchEurostatSeries(dataset: string, params: Record<string, string>): Promise<EurostatSeries | null> {
  for (const geo of GEO_CANDIDATES) {
    const qs = new URLSearchParams({ format: "JSON", geo, lastTimePeriod: "6", ...params });
    try {
      const res = await fetch(`${BASE}/${dataset}?${qs.toString()}`, { next: { revalidate: 10800 }, signal: AbortSignal.timeout(8000) }); // 3 ore
      if (!res.ok) continue;
      const j = (await res.json()) as {
        updated?: string;
        value?: Record<string, number>;
        dimension?: { time?: { category?: { index?: Record<string, number> } } };
      };
      const timeCat = j.dimension?.time?.category?.index;
      const rawValues = j.value;
      if (!timeCat || !rawValues) continue;
      const order = Object.entries(timeCat).sort((a, b) => a[1] - b[1]).map(([label]) => label);
      if (order.length === 0) continue;
      const values = new Map<string, number>();
      for (const [label, pos] of Object.entries(timeCat)) {
        const v = rawValues[String(pos)];
        if (v !== undefined && v !== null) values.set(label, v);
      }
      if (values.size === 0) continue; // niente per questo codice geo, si prova il prossimo candidato
      return { order, values, updated: j.updated ?? "" };
    } catch {
      // si prova il prossimo candidato geo
    }
  }
  return null;
}

function latestAvailable(s: EurostatSeries): { value: number; prevValue: number | null } | null {
  for (let i = s.order.length - 1; i >= 0; i--) {
    const label = s.order[i];
    const value = s.values.get(label);
    if (value !== undefined) {
      const prevLabel = i > 0 ? s.order[i - 1] : undefined;
      const prevValue = prevLabel !== undefined ? s.values.get(prevLabel) ?? null : null;
      return { value, prevValue };
    }
  }
  return null;
}

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

// Va chiamata PRIMA di rimuovere il campo "ts" dagli eventi (vedi calendar.ts): muta "actual"
// sugli elementi passati quando trova una corrispondenza sicura per la valuta EUR.
export async function enrichWithEurostatActuals(events: EnrichableEvent[]): Promise<void> {
  const now = Date.now();

  await Promise.all(
    events.map(async (e) => {
      if (e.actual || e.currency !== "EUR" || e.ts > now) return;
      const mapping = findMapping(e.title);
      if (!mapping) return;
      try {
        const series = await fetchEurostatSeries(mapping.dataset, mapping.params);
        if (!series) return;
        const latest = latestAvailable(series);
        if (!latest) return;
        // La pubblicazione del dataset deve essere vicina alla data dell'evento, altrimenti
        // l'ultimo dato disponibile potrebbe riferirsi a un periodo diverso da quello annunciato.
        const publishedAt = Date.parse(series.updated);
        if (!Number.isFinite(publishedAt) || Math.abs(publishedAt - e.ts) > 5 * 86400000) return;

        let num: number;
        if (mapping.kind === "direct") {
          num = latest.value;
        } else {
          if (latest.prevValue === null || latest.prevValue === 0) return;
          num = (latest.value / latest.prevValue - 1) * 100;
        }
        if (!Number.isFinite(num)) return;
        e.actual = `${num.toFixed(mapping.decimals)}%`;
      } catch {
        // meglio nessun dato che un errore che blocca il calendario
      }
    })
  );
}

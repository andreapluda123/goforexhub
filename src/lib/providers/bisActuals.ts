// Riempie il valore "attuale" per la decisione sui tassi di SNB (Svizzera) e BOJ (Giappone)
// usando l'API pubblica della BIS (Bank for International Settlements), gratuita per sempre e
// senza chiave: raccoglie i tassi guida di molte banche centrali in un unico formato aperto
// (https://data.bis.org). Non copre altri indicatori (CPI, PIL...): per quelli servirebbero le
// fonti nazionali (SNB e-Datenportal per la Svizzera è protetto da anti-bot e ha rifiutato le
// richieste; e-Stat per il Giappone richiede una registrazione gratuita che solo l'utente può
// fare, non ancora impostata).

const BASE = "https://stats.bis.org/api/v1/data/WS_CBPOL";

interface BisMapping {
  currency: string;
  refArea: string; // codice paese BIS (REF_AREA)
  titles: string[]; // titoli esatti (case-insensitive) come li scrive il feed ForexFactory
}

const BIS_MAPPINGS: BisMapping[] = [
  { currency: "CHF", refArea: "CH", titles: ["snb policy rate"] },
  { currency: "JPY", refArea: "JP", titles: ["boj policy rate"] },
];

function findMapping(currency: string, title: string): BisMapping | null {
  const t = title.trim().toLowerCase();
  return BIS_MAPPINGS.find((m) => m.currency === currency && m.titles.includes(t)) ?? null;
}

// Parser minimo di una riga CSV con campi tra virgolette (il campo TITLE contiene virgole).
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else cur += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

function isoDate(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

export async function enrichWithBisActuals(events: EnrichableEvent[]): Promise<void> {
  const now = Date.now();
  const candidates = events.filter((e) => !e.actual && e.ts <= now && findMapping(e.currency, e.title));
  if (candidates.length === 0) return;

  await Promise.all(
    candidates.map(async (e) => {
      const mapping = findMapping(e.currency, e.title);
      if (!mapping) return;
      try {
        const start = isoDate(e.ts);
        const end = isoDate(e.ts + 3 * 86400000);
        const url = `${BASE}/D.${mapping.refArea}/all?format=csv&startPeriod=${start}&endPeriod=${end}`;
        const res = await fetch(url, { next: { revalidate: 10800 }, signal: AbortSignal.timeout(8000) });
        if (!res.ok) return;
        const text = await res.text();
        const lines = text.trim().split("\n");
        if (lines.length < 2) return;
        const header = parseCsvLine(lines[0]);
        const valueIdx = header.indexOf("OBS_VALUE");
        if (valueIdx === -1) return;
        const first = parseCsvLine(lines[1]); // la prima riga nella finestra è la più vicina all'evento
        const num = parseFloat(first[valueIdx]);
        if (Number.isNaN(num)) return;
        e.actual = `${num.toFixed(2)}%`;
      } catch {
        // meglio nessun dato che un errore che blocca il calendario
      }
    })
  );
}

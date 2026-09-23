// Riempie il valore "attuale" per la decisione sui tassi della Bank of Canada usando la API
// Valet, gratuita per sempre e senza chiave (https://www.bankofcanada.ca/valet/docs). Stesso
// spirito degli altri moduli *Actuals.ts: solo CAD, solo titoli mappati con certezza.

const SERIES_ID = "V39079"; // "Target for the overnight rate (business daily)"
const TITLES = ["overnight rate", "boc overnight rate", "boc rate decision", "overnight rate target"];

interface EnrichableEvent {
  ts: number;
  currency: string;
  title: string;
  actual: string | null;
}

function isoDate(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

// Il tasso è una serie giornaliera dei giorni lavorativi che resta invariata tra una decisione e
// l'altra: si cerca la prima osservazione a partire dal giorno dell'evento (fino a 3 giorni dopo,
// per i weekend/festivi), che sarà il nuovo tasso deciso quel giorno.
export async function enrichWithBocActuals(events: EnrichableEvent[]): Promise<void> {
  const now = Date.now();
  const candidates = events.filter((e) => !e.actual && e.currency === "CAD" && e.ts <= now && TITLES.includes(e.title.trim().toLowerCase()));
  if (candidates.length === 0) return;

  await Promise.all(
    candidates.map(async (e) => {
      try {
        const start = isoDate(e.ts);
        const end = isoDate(e.ts + 3 * 86400000);
        const url = `https://www.bankofcanada.ca/valet/observations/${SERIES_ID}/json?start_date=${start}&end_date=${end}`;
        const res = await fetch(url, { next: { revalidate: 10800 }, signal: AbortSignal.timeout(8000) });
        if (!res.ok) return;
        const j = (await res.json()) as { observations?: { d: string; [k: string]: unknown }[] };
        const first = j.observations?.[0];
        const raw = first?.[SERIES_ID] as { v?: string } | undefined;
        if (!raw?.v) return;
        const num = parseFloat(raw.v);
        if (Number.isNaN(num)) return;
        e.actual = `${num.toFixed(2)}%`;
      } catch {
        // meglio nessun dato che un errore che blocca il calendario
      }
    })
  );
}

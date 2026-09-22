import { CalendarEvent, ImpactLevel } from "@/types";
import { FALLBACK_CALENDAR } from "@/data/fallback";
import { dayInTz, timeInTz } from "@/lib/tz";
import { enrichWithFredActuals } from "./fredActuals";
import { enrichWithEurostatActuals } from "./eurostatActuals";
import { enrichWithBocActuals } from "./bocActuals";
import { enrichWithAbsActuals } from "./absActuals";
import { enrichWithBisActuals } from "./bisActuals";

// Feed pubblico ufficiale di ForexFactory (usato dal loro stesso widget embeddabile).
// Gratuito per sempre, nessuna registrazione o API key richiesta. Copre l'intera
// settimana corrente (dom-sab); non esistono varianti lastweek/nextweek a questo path.
// Rate limit: 2 richieste/5 minuti per IP — la cache Next.js (revalidate) lo rispetta ampiamente.
const THIS_WEEK_FEED = "https://nfs.faireconomy.media/ff_calendar_thisweek.json";

interface FfEvent {
  title: string;
  country: string;
  date: string; // ISO con timezone, es. 2026-09-18T08:30:00-04:00
  impact: "High" | "Medium" | "Low" | "Holiday" | "Non-Economic";
  forecast: string;
  previous: string;
  actual?: string;
}

function mapImpact(impact: FfEvent["impact"]): ImpactLevel {
  if (impact === "High") return "high";
  if (impact === "Medium") return "medium";
  if (impact === "Low") return "low";
  return "none";
}

async function fetchFeed(url: string): Promise<FfEvent[]> {
  const res = await fetch(url, { next: { revalidate: 900 } });
  if (res.ok) return res.json();

  // Una risposta di errore (es. 429) non va messa in cache per 15 minuti:
  // ritenta una volta bypassando la cache prima di arrendersi al fallback.
  const retry = await fetch(url, { cache: "no-store" });
  if (!retry.ok) throw new Error(`ForexFactory feed error: ${retry.status}`);
  return retry.json();
}

export async function getEconomicCalendar(params: {
  from: string;
  to: string;
  tz?: string;
}): Promise<{ events: CalendarEvent[]; live: boolean }> {
  try {
    const all = await fetchFeed(THIS_WEEK_FEED);

    const tz = params.tz ?? "UTC";

    const withTs = all
      .map((e, idx) => {
        const ts = Date.parse(e.date);
        return {
          id: `${e.date}-${e.country}-${idx}`,
          ts,
          date: dayInTz(ts, tz),
          time: timeInTz(ts, tz),
          currency: e.country,
          title: e.title,
          impact: mapImpact(e.impact),
          actual: e.actual || null,
          forecast: e.forecast || null,
          previous: e.previous || null,
        };
      })
      .filter((e) => e.date >= params.from && e.date <= params.to)
      .sort((a, b) => a.ts - b.ts);

    // Il feed ForexFactory non ha mai un valore attuale: lo aggiungiamo dove possibile per un
    // gruppo di indicatori mappati con certezza (USA via FRED, Eurozona via Eurostat, Canada via
    // Bank of Canada, Australia via ABS, tassi guida di Svizzera e Giappone via BIS — nessuna
    // chiave richiesta tranne FRED). Nessun effetto per gli eventi non mappati.
    await Promise.all([
      enrichWithFredActuals(withTs),
      enrichWithEurostatActuals(withTs),
      enrichWithBocActuals(withTs),
      enrichWithAbsActuals(withTs),
      enrichWithBisActuals(withTs),
    ]);

    const events: CalendarEvent[] = withTs.map(({ ts, ...rest }) => { void ts; return rest; });

    return { events, live: true };
  } catch (err) {
    console.error("getEconomicCalendar fallback:", err);
    return { events: FALLBACK_CALENDAR, live: false };
  }
}

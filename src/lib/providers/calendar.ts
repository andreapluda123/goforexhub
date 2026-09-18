import { CalendarEvent, ImpactLevel } from "@/types";
import { FALLBACK_CALENDAR } from "@/data/fallback";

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
}): Promise<{ events: CalendarEvent[]; live: boolean }> {
  try {
    const all = await fetchFeed(THIS_WEEK_FEED);

    const events: CalendarEvent[] = all
      .filter((e) => {
        const day = e.date.slice(0, 10);
        return day >= params.from && day <= params.to;
      })
      .map((e, idx) => ({
        id: `${e.date}-${e.country}-${idx}`,
        date: e.date.slice(0, 10),
        time: e.date.slice(11, 16),
        currency: e.country,
        title: e.title,
        impact: mapImpact(e.impact),
        actual: e.actual || null,
        forecast: e.forecast || null,
        previous: e.previous || null,
      }))
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    return { events, live: true };
  } catch (err) {
    console.error("getEconomicCalendar fallback:", err);
    return { events: FALLBACK_CALENDAR, live: false };
  }
}

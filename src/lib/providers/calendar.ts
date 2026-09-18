import { CalendarEvent, ImpactLevel } from "@/types";
import { FALLBACK_CALENDAR } from "@/data/fallback";

// Financial Modeling Prep — piano free (250 richieste/giorno).
// Registrazione gratuita: https://site.financialmodelingprep.com/developer/docs
function mapImpact(impact: string | undefined): ImpactLevel {
  if (!impact) return "none";
  const v = impact.toLowerCase();
  if (v === "high") return "high";
  if (v === "medium") return "medium";
  if (v === "low") return "low";
  return "none";
}

interface FmpEconomicEvent {
  date: string;
  country: string;
  event: string;
  currency?: string;
  impact?: string;
  actual: number | null;
  estimate: number | null;
  previous: number | null;
}

export async function getEconomicCalendar(params: {
  from: string;
  to: string;
}): Promise<{ events: CalendarEvent[]; live: boolean }> {
  const apiKey = process.env.FMP_API_KEY;

  if (!apiKey) {
    return { events: FALLBACK_CALENDAR, live: false };
  }

  try {
    const url = `https://financialmodelingprep.com/stable/economic-calendar?from=${params.from}&to=${params.to}&apikey=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 300 } });

    if (!res.ok) throw new Error(`FMP calendar error: ${res.status}`);

    const raw: FmpEconomicEvent[] = await res.json();

    const events: CalendarEvent[] = raw
      .filter((e) => e.currency)
      .map((e, idx) => {
        const dt = new Date(e.date);
        return {
          id: `${e.date}-${idx}`,
          date: dt.toISOString().slice(0, 10),
          time: dt.toISOString().slice(11, 16),
          currency: e.currency ?? e.country,
          title: e.event,
          impact: mapImpact(e.impact),
          actual: e.actual !== null ? String(e.actual) : null,
          forecast: e.estimate !== null ? String(e.estimate) : null,
          previous: e.previous !== null ? String(e.previous) : null,
        };
      });

    return { events, live: true };
  } catch (err) {
    console.error("getEconomicCalendar fallback:", err);
    return { events: FALLBACK_CALENDAR, live: false };
  }
}

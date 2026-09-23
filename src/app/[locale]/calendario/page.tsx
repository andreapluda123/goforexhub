import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import { calendarSignal } from "@/lib/calendarSignal";
import ImpactBadge from "@/components/ImpactBadge";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path, alternates } from "@/i18n/routes";
import { CALENDAR_TZ, todayIn } from "@/lib/tz";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? {
          title: "Live Forex Economic Calendar",
          description:
            "Live forex economic calendar: macroeconomic data, market impact, actual, forecast and previous values. Updated in real time.",
        }
      : {
          title: "Calendario Economico Forex in Tempo Reale",
          description:
            "Calendario economico forex live: dati macroeconomici, impatto sul mercato, valori attuali, previsti e precedenti. Aggiornato in tempo reale.",
        };

  return { ...meta, alternates: alternates("calendario", locale) };
}

export const revalidate = 120;

function shiftDate(dateStr: string, days: number) {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Colore del dato "attuale" rispetto alle attese, come su ForexFactory.
const SIGNAL_CLASS: Record<"good" | "bad" | "flat", string> = {
  good: "text-accent",
  bad: "text-danger",
  flat: "text-warning",
};

function formatDate(dateStr: string, locale: Locale) {
  return new Date(dateStr).toLocaleDateString(locale === "en" ? "en-US" : "it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export default async function CalendarioPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ date?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const sp = await searchParams;
  const tz = CALENDAR_TZ[locale];
  const date = sp.date || todayIn(tz);
  const { events, live } = await getEconomicCalendar({ from: date, to: date, tz });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((e, idx) => ({
      "@type": "Event",
      position: idx + 1,
      name: e.title,
      startDate: `${e.date}T${e.time === "All Day" ? "00:00" : e.time}`,
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-6">
        <h1 className="text-2xl font-bold">{dict.calendar.title}</h1>
        <p className="mt-1 text-sm text-muted">{live ? dict.calendar.liveNote : dict.calendar.fallbackNote}</p>
        <p className="mt-1 text-xs text-muted">{dict.calendar.timezoneNote}</p>
      </div>

      <div className="mb-4 flex items-center justify-between card px-4 py-3">
        <Link href={path("calendario", locale, `?date=${shiftDate(date, -1)}`)} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <ChevronLeft size={16} /> {dict.calendar.yesterday}
        </Link>
        <p className="font-semibold capitalize">{formatDate(date, locale)}</p>
        <Link href={path("calendario", locale, `?date=${shiftDate(date, 1)}`)} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          {dict.calendar.tomorrow} <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted">
        <span className="flex items-center gap-1"><ImpactBadge impact="high" dict={dict} /> {dict.calendar.legendHigh}</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="medium" dict={dict} /> {dict.calendar.legendMedium}</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="low" dict={dict} /> {dict.calendar.legendLow}</span>
      </div>
      <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> {dict.calendar.legendBeat}</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" /> {dict.calendar.legendMiss}</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> {dict.calendar.legendInLine}</span>
      </div>

      <div className="card overflow-hidden">
        {/* Intestazione colonne: solo da tablet in su, così ogni valore si legge senza dover ripetere l'etichetta a ogni riga (come su ForexFactory). */}
        <div className="hidden grid-cols-[64px_56px_96px_1fr_96px_96px_96px] gap-x-3 border-b border-border bg-surface-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted md:grid">
          <span>{dict.calendar.colTime}</span>
          <span>{dict.calendar.colCurrency}</span>
          <span>{dict.calendar.colImpact}</span>
          <span>{dict.calendar.colEvent}</span>
          <span className="text-right">{dict.calendar.colActual}</span>
          <span className="text-right">{dict.calendar.colForecast}</span>
          <span className="text-right">{dict.calendar.colPrevious}</span>
        </div>

        {events.length === 0 && (
          <p className="p-6 text-center text-sm text-muted">{dict.calendar.empty}</p>
        )}

        <div className="divide-y divide-border">
          {events.map((e) => {
            const signal = calendarSignal(e.title, e.actual, e.forecast, e.previous);
            const actualClass = signal ? `${SIGNAL_CLASS[signal]} font-bold` : "text-muted";
            return (
              <div key={e.id}>
                {/* Riga da tablet in su: colonne allineate all'intestazione sopra, senza etichette ripetute. */}
                <div className="hidden grid-cols-[64px_56px_96px_1fr_96px_96px_96px] items-center gap-x-3 px-4 py-3 text-sm md:grid">
                  <span className="text-muted">{e.time}</span>
                  <span className="font-mono text-xs font-semibold">{e.currency}</span>
                  <ImpactBadge impact={e.impact} dict={dict} />
                  <span className="min-w-0 truncate">{e.title}</span>
                  <span className={`text-right text-sm ${actualClass}`}>{e.actual ?? "—"}</span>
                  <span className="text-right text-sm text-muted">{e.forecast ?? "—"}</span>
                  <span className="text-right text-sm text-muted">{e.previous ?? "—"}</span>
                </div>

                {/* Card mobile: stessa informazione, in due righe invece che in colonne troppo strette. */}
                <div className="flex flex-col gap-1.5 px-4 py-3 text-sm md:hidden">
                  <div className="flex items-center gap-2">
                    <span className="w-12 shrink-0 text-muted">{e.time}</span>
                    <span className="w-10 shrink-0 font-mono text-xs font-semibold">{e.currency}</span>
                    <ImpactBadge impact={e.impact} dict={dict} />
                    <span className="min-w-0 flex-1">{e.title}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 pl-[88px] text-xs">
                    <span className={actualClass}>
                      {dict.calendar.actual} <span className="font-bold">{e.actual ?? "—"}</span>
                    </span>
                    <span className="text-muted">
                      {dict.calendar.forecast} {e.forecast ?? "—"}
                    </span>
                    <span className="text-muted">
                      {dict.calendar.previous} {e.previous ?? "—"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <AdSlot slot="3333333333" className="min-h-[100px]" />
      </div>
    </div>
  );
}

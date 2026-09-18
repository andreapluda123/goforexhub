import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import ImpactBadge from "@/components/ImpactBadge";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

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

  return { ...meta, alternates: { canonical: `/${locale}/calendario` } };
}

export const revalidate = 120;

function shiftDate(dateStr: string, days: number) {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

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
  const date = sp.date || new Date().toISOString().slice(0, 10);
  const { events, live } = await getEconomicCalendar({ from: date, to: date });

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
      </div>

      <div className="mb-4 flex items-center justify-between card px-4 py-3">
        <Link href={`/${locale}/calendario?date=${shiftDate(date, -1)}`} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <ChevronLeft size={16} /> {dict.calendar.yesterday}
        </Link>
        <p className="font-semibold capitalize">{formatDate(date, locale)}</p>
        <Link href={`/${locale}/calendario?date=${shiftDate(date, 1)}`} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          {dict.calendar.tomorrow} <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mb-4 flex gap-3 text-xs text-muted">
        <span className="flex items-center gap-1"><ImpactBadge impact="high" dict={dict} /> {dict.calendar.legendHigh}</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="medium" dict={dict} /> {dict.calendar.legendMedium}</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="low" dict={dict} /> {dict.calendar.legendLow}</span>
      </div>

      <div className="card divide-y divide-border">
        {events.length === 0 && (
          <p className="p-6 text-center text-sm text-muted">{dict.calendar.empty}</p>
        )}
        {events.map((e) => (
          <div key={e.id} className="grid grid-cols-[60px_50px_70px_1fr_repeat(3,80px)] items-center gap-3 px-4 py-3 text-sm">
            <span className="text-muted">{e.time}</span>
            <span className="font-mono text-xs font-semibold">{e.currency}</span>
            <ImpactBadge impact={e.impact} dict={dict} />
            <span>{e.title}</span>
            <span className="text-right text-xs text-muted">{dict.calendar.actual} {e.actual ?? "—"}</span>
            <span className="text-right text-xs text-muted">{dict.calendar.forecast} {e.forecast ?? "—"}</span>
            <span className="text-right text-xs text-muted">{dict.calendar.previous} {e.previous ?? "—"}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <AdSlot slot="3333333333" className="min-h-[100px]" />
      </div>
    </div>
  );
}

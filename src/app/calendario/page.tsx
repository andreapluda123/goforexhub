import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import ImpactBadge from "@/components/ImpactBadge";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calendario Economico Forex in Tempo Reale",
  description:
    "Calendario economico forex live: dati macroeconomici, impatto sul mercato, valori attuali, previsti e precedenti. Aggiornato in tempo reale.",
  alternates: { canonical: "/calendario" },
};

export const revalidate = 120;

function shiftDate(dateStr: string, days: number) {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function formatDateIt(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export default async function CalendarioPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const params = await searchParams;
  const date = params.date || new Date().toISOString().slice(0, 10);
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
        <h1 className="text-2xl font-bold">Calendario Economico</h1>
        <p className="mt-1 text-sm text-muted">
          {live ? "Dati in tempo reale" : "Dati di esempio — configura FMP_API_KEY in .env.local per dati live"}
        </p>
      </div>

      <div className="mb-4 flex items-center justify-between card px-4 py-3">
        <Link href={`/calendario?date=${shiftDate(date, -1)}`} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <ChevronLeft size={16} /> Ieri
        </Link>
        <p className="font-semibold capitalize">{formatDateIt(date)}</p>
        <Link href={`/calendario?date=${shiftDate(date, 1)}`} className="flex items-center gap-1 text-sm text-muted hover:text-foreground">
          Domani <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mb-4 flex gap-3 text-xs text-muted">
        <span className="flex items-center gap-1"><ImpactBadge impact="high" /> Impatto Alto</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="medium" /> Impatto Medio</span>
        <span className="flex items-center gap-1"><ImpactBadge impact="low" /> Impatto Basso</span>
      </div>

      <div className="card divide-y divide-border">
        {events.length === 0 && (
          <p className="p-6 text-center text-sm text-muted">Nessun evento in programma per questo giorno.</p>
        )}
        {events.map((e) => (
          <div key={e.id} className="grid grid-cols-[60px_50px_70px_1fr_repeat(3,80px)] items-center gap-3 px-4 py-3 text-sm">
            <span className="text-muted">{e.time}</span>
            <span className="font-mono text-xs font-semibold">{e.currency}</span>
            <ImpactBadge impact={e.impact} />
            <span>{e.title}</span>
            <span className="text-right text-xs text-muted">A: {e.actual ?? "—"}</span>
            <span className="text-right text-xs text-muted">P: {e.forecast ?? "—"}</span>
            <span className="text-right text-xs text-muted">Pr: {e.previous ?? "—"}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <AdSlot slot="3333333333" className="min-h-[100px]" />
      </div>
    </div>
  );
}

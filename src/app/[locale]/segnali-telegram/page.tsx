import { Send, Bell, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/i18n/routes";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import SignalRecordSection from "@/components/SignalRecord";
import { getSignalRecord } from "@/lib/eaSignals";

export const revalidate = 300; // lo storico si aggiorna al massimo ogni 5 minuti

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
          title: "Free Trading Signal Room on Telegram",
          description: "Join GoForexHub's free forex signal room on Telegram: trading signals, real-time updates and community.",
        }
      : {
          title: "Sala Segnali Trading Gratuita su Telegram",
          description: "Unisciti alla sala segnali forex gratuita di GoForexHub su Telegram: segnali operativi, aggiornamenti in tempo reale e community.",
        };

  return { ...meta, alternates: alternates("segnali-telegram", locale) };
}

export default async function SegnaliTelegramPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const record = await getSignalRecord();
  const POINTS = [dict.signals.point1, dict.signals.point2, dict.signals.point3, dict.signals.point4];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <BreadcrumbLd locale={locale} routeKey="segnali-telegram" />
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <Send size={28} />
      </div>
      <h1 className="text-3xl font-bold">{dict.signals.title}</h1>
      <p className="mt-3 text-muted">{dict.signals.subtitle}</p>

      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 font-semibold text-black transition hover:opacity-90"
      >
        <Bell size={18} /> {dict.signals.cta}
      </a>

      <div className="mt-10 space-y-3 text-left">
        {POINTS.map((p) => (
          <div key={p} className="flex items-start gap-3 card p-4">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-sm">{p}</p>
          </div>
        ))}
      </div>

      <SignalRecordSection locale={locale} data={record} />

      <p className="mt-8 text-xs text-muted">{dict.signals.disclaimer}</p>
    </div>
  );
}

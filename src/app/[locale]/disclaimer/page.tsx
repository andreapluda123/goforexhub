import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/i18n/routes";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? { title: "Risk Disclaimer", description: "Information about trading risk and user/AI-generated content on GoForexHub." }
      : { title: "Disclaimer sul Rischio", description: "Informazioni sul rischio di trading, contenuti generati dagli utenti e dall'assistente AI su GoForexHub." };

  return { ...meta, alternates: alternates("disclaimer", locale) };
}

export default async function DisclaimerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <BreadcrumbLd locale={locale} routeKey="disclaimer" />
      <h1 className="mb-4 text-2xl font-bold">{dict.disclaimer.title}</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>{dict.disclaimer.p1}</p>
        <p>{dict.disclaimer.p2}</p>
        <p>{dict.disclaimer.p3}</p>
        <p>{dict.disclaimer.p4}</p>
      </div>
    </div>
  );
}

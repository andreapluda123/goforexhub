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
      ? { title: "About Us", description: "GoForexHub is the platform that combines economic calendar, news and forex trading community." }
      : { title: "Chi Siamo", description: "GoForexHub è la piattaforma italiana che unisce calendario economico, news e community di trading forex." };

  return { ...meta, alternates: alternates("chi-siamo", locale) };
}

export default async function ChiSiamoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <BreadcrumbLd locale={locale} routeKey="chi-siamo" />
      <h1 className="mb-4 text-2xl font-bold">{dict.aboutUs.title}</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>{dict.aboutUs.p1}</p>
        <p>{dict.aboutUs.p2}</p>
        <p>{dict.aboutUs.p3}</p>
      </div>
    </div>
  );
}

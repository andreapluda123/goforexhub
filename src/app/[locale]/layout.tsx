import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";
import LiveVisitors from "@/components/LiveVisitors";
import HtmlLangSetter from "@/components/HtmlLangSetter";
import CookieBanner from "@/components/CookieBanner";
import { LOCALES, Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { notFound } from "next/navigation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const titles: Record<Locale, string> = {
    it: "GoForexHub — Calendario Economico, News Forex e Community di Trading",
    en: "GoForexHub — Economic Calendar, Forex News and Trading Community",
  };
  const descriptions: Record<Locale, string> = {
    it: "Calendario economico in tempo reale, news forex aggiornate e la community internazionale dove i trader condividono analisi, segnali e trade idea. Segnali gratuiti su Telegram.",
    en: "Real-time economic calendar, up-to-date forex news and a trading community where traders share analysis, signals and trade ideas. Free signals on Telegram.",
  };

  return {
    metadataBase: new URL(siteUrl),
    title: { default: titles[locale], template: `%s | GoForexHub` },
    description: descriptions[locale],
    keywords:
      locale === "it"
        ? ["calendario economico forex", "news forex tempo reale", "forum trading", "segnali forex gratis", "analisi forex"]
        : ["forex economic calendar", "live forex news", "trading forum", "free forex signals", "forex analysis"],
    alternates: {
      canonical: `/${locale}`,
      languages: { it: "/it", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: locale === "it" ? "it_IT" : "en_US",
      siteName: "GoForexHub",
      title: titles[locale],
      description: descriptions[locale],
      url: `${siteUrl}/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
    },
    robots: { index: true, follow: true },
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : undefined,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <>
      <HtmlLangSetter locale={locale} />
      <Header locale={locale} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} />
      <AIAssistant locale={locale} dict={dict} />
      <LiveVisitors label={locale === "it" ? "online ora" : "online now"} />
      <CookieBanner locale={locale} />
    </>
  );
}

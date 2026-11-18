import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { ThemeInitScript } from "@/components/ThemeToggle";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";
import LiveVisitors from "@/components/LiveVisitors";
import CookieBanner from "@/components/CookieBanner";
import PushKeepAlive from "@/components/rooms/PushKeepAlive";
import MobileTabBar from "@/components/MobileTabBar";
import { path } from "@/i18n/routes";
import { LOCALES, Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { notFound } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif corsivo solo per le parole chiave dei titoli (tocco "da pellicola").
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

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
    it: "GoForexHub: accademia di trading gratuita e sale segnali",
    en: "GoForexHub: free trading academy and signal rooms",
  };
  const descriptions: Record<Locale, string> = {
    it: "Impara il trading con un'accademia gratuita e ricevi i segnali dei trader professionisti sul telefono. Calendario economico, news e strumenti. Il trading comporta un rischio elevato di perdita.",
    en: "Learn to trade with a free academy and get professional traders' signals on your phone. Economic calendar, news and tools. Trading carries a high level of risk.",
  };

  return {
    metadataBase: new URL(siteUrl),
    title: { default: titles[locale], template: `%s | GoForexHub` },
    description: descriptions[locale],
    keywords:
      locale === "it"
        ? ["corso di trading online gratuito", "impara il trading", "segnali forex", "segnali oro XAUUSD", "smart money concepts", "gestione del rischio trading", "calendario economico forex", "news forex tempo reale", "analisi forex"]
        : ["free online trading course", "learn to trade", "forex signals", "gold XAUUSD signals", "smart money concepts", "trading risk management", "forex economic calendar", "live forex news", "forex analysis"],
    alternates: {
      canonical: `/${locale}`,
      languages: { it: "/it", en: "/en", "x-default": "/it" },
    },
    openGraph: {
      type: "website",
      locale: locale === "it" ? "it_IT" : "en_US",
      alternateLocale: locale === "it" ? ["en_US"] : ["it_IT"],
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
    icons: { apple: "/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: "GoForexHub", statusBarStyle: "black-translucent" },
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

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  // Questo è il layout radice: <html lang> è già nell'HTML del server (utile ai motori di ricerca e
  // ai lettori di schermo), non impostato dopo il caricamento con JavaScript.
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeInitScript />
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        {/* Il consenso (Google Consent Mode) va impostato PRIMA che qualsiasi script Google
            (AdSense incluso) parta, altrimenti la prima richiesta pubblicitaria/analytics
            partirebbe senza sapere se l'utente ha acconsentito. */}
        {gaId && <GoogleAnalytics id={gaId} />}
        {adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <Header locale={locale} dict={dict} />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer locale={locale} dict={dict} />
        <AIAssistant locale={locale} dict={dict} />
        <LiveVisitors label={locale === "it" ? "online ora" : "online now"} />
        <MobileTabBar
          liveLabel={locale === "it" ? "Segnali in diretta" : "Live signals"}
          items={[
            { key: "home", href: `/${locale}`, label: "Home" },
            { key: "academy", href: path("accademia", locale), label: locale === "it" ? "Accademia" : "Academy" },
            { key: "signals", href: path("sale-segnali", locale), label: locale === "it" ? "Segnali" : "Signals" },
            { key: "notifications", href: `${path("profilo", locale)}/notifiche`, label: locale === "it" ? "Notifiche" : "Alerts" },
            { key: "dashboard", href: path("profilo", locale), label: locale === "it" ? "Cruscotto" : "Dashboard" },
          ]}
        />
        <PushKeepAlive locale={locale} />
        <CookieBanner locale={locale} />
      </body>
    </html>
  );
}

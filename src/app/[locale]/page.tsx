import { getLiveQuotes } from "@/lib/providers/quotes";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import { getForexNews } from "@/lib/providers/news";
import { getThreads } from "@/lib/community";
import LiveTicker from "@/components/LiveTicker";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { CALENDAR_TZ, todayIn } from "@/lib/tz";
import { getLatestArticles } from "@/lib/articles/store";
import HomeIntro from "@/components/home/HomeIntro";
import { getPublicProof } from "@/lib/rooms/feed";
import HomeLive from "@/components/home/HomeLive";

export const revalidate = 60;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const tz = CALENDAR_TZ[locale];
  const today = todayIn(tz);
  const [{ quotes }, { events }, { items: news }, { threads: hotThreads }, latestArticles, proof] = await Promise.all([
    getLiveQuotes(),
    getEconomicCalendar({ from: today, to: today, tz }),
    getForexNews(),
    getThreads(undefined, "hot", locale),
    getLatestArticles(3),
    getPublicProof(),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const tgPublic = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "GoForexHub",
      url: `${siteUrl}/${locale}`,
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "GoForexHub",
      url: siteUrl,
      logo: `${siteUrl}/icon-512.png`,
      sameAs: tgPublic && tgPublic.startsWith("http") ? [tgPublic] : undefined,
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LiveTicker initial={quotes} />
      <HomeIntro locale={locale} proof={proof}>
        <HomeLive locale={locale} dict={dict} events={events} news={news} articles={latestArticles} threads={hotThreads} />
      </HomeIntro>
    </>
  );
}

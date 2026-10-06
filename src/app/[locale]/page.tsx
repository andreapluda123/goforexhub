import Link from "next/link";
import { ArrowRight, Send, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { getLiveQuotes } from "@/lib/providers/quotes";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import { getForexNews } from "@/lib/providers/news";
import { getThreads } from "@/lib/community";
import LiveTicker from "@/components/LiveTicker";
import AdSlot from "@/components/AdSlot";
import ImpactBadge from "@/components/ImpactBadge";
import BiasBadge from "@/components/BiasBadge";
import AuthorName from "@/components/AuthorName";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path } from "@/i18n/routes";
import { CALENDAR_TZ, todayIn } from "@/lib/tz";
import { GUIDES } from "@/data/guides";
import { GUIDE_SLUGS } from "@/data/guideSlugs";
import { getLatestArticles } from "@/lib/articles/store";
import { ANALYSIS_UI } from "@/data/analysisUi";
import { ETHERFI } from "@/data/partners";
import { COURSE_IDS, COURSE_TEXT, coursePath } from "@/data/course";

export const revalidate = 60;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const tz = CALENDAR_TZ[locale];
  const today = todayIn(tz);
  const [{ quotes }, { events }, { items: news }, { threads: hotThreads }, latestArticles] = await Promise.all([
    getLiveQuotes(),
    getEconomicCalendar({ from: today, to: today, tz }),
    getForexNews(),
    getThreads(undefined, "hot", locale),
    getLatestArticles(3),
  ]);

  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || "Broker Partner";
  const brokerUrl = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL || path("broker-partner", locale);
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || path("segnali-telegram", locale);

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
      sameAs: tgPublic && tgPublic.startsWith("http") ? [tgPublic] : undefined,
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LiveTicker initial={quotes} />

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-surface to-background">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="live-dot h-2 w-2 rounded-full bg-accent" /> {dict.home.liveBadge}
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {dict.home.heroTitle}
            <span className="text-accent-2">{dict.home.heroTitleHighlight}</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">{dict.home.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              <Send size={16} /> {dict.home.ctaSignals}
            </a>
            <Link
              href={`/${locale}/community`}
              className="flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:bg-surface-2"
            >
              <Users size={16} /> {dict.home.ctaCommunity}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-3">
        {/* Colonna principale */}
        <div className="space-y-8 lg:col-span-2">
          {/* Calendario di oggi */}
          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-semibold">
                <TrendingUp size={18} className="text-accent-2" /> {dict.home.calendarToday}
              </h2>
              <Link href={path("calendario", locale)} className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                {dict.home.fullCalendar} <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-2">
              {events.slice(0, 6).map((e) => (
                <div key={e.id} className="flex items-center gap-3 border-b border-border/60 py-2 text-sm last:border-0">
                  <span className="w-14 shrink-0 text-muted">{e.time}</span>
                  <span className="w-10 shrink-0 font-mono text-xs text-muted">{e.currency}</span>
                  <ImpactBadge impact={e.impact} dict={dict} />
                  <span className="flex-1">{e.title}</span>
                  {e.forecast && (
                    <span className="hidden shrink-0 text-xs text-muted sm:inline">
                      {dict.home.forecastShort} {e.forecast}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <AdSlot slot="1111111111" className="min-h-[100px]" />

          {/* News */}
          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{dict.home.latestNews}</h2>
              <Link href={`/${locale}/news`} className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                {dict.home.allNews} <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-4">
              {news.slice(0, 5).map((n) => (
                <a
                  key={n.id}
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-border/60 pb-3 last:border-0"
                >
                  <p className="text-sm font-medium hover:text-accent-2">{n.headline}</p>
                  <p className="mt-1 text-xs text-muted">{n.source}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Analisi */}
          {latestArticles.length > 0 && (
            <section className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">{ANALYSIS_UI[locale].latest}</h2>
                <Link href={path("analisi", locale)} className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                  {ANALYSIS_UI[locale].all} <ArrowRight size={14} />
                </Link>
              </div>
              <div className="space-y-3">
                {latestArticles.map((a) => (
                  <Link key={a.id} href={path("analisi", locale, `/${a.slug}`)} className="block border-b border-border/60 pb-3 last:border-0">
                    <p className="text-sm font-medium hover:text-accent-2">{locale === "it" ? a.title_it : a.title_en}</p>
                    <p className="mt-1 text-xs text-muted">{a.assets.join(" · ")}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Guide */}
          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{dict.guides.homeTitle}</h2>
              <Link href={path("guide", locale)} className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                {dict.header.nav.guides} <ArrowRight size={14} />
              </Link>
            </div>
            {COURSE_IDS.map((course) => (
              <Link
                key={course}
                href={coursePath(course, locale)}
                className="mb-2 block rounded-lg border border-accent/50 bg-accent/5 p-3 text-sm font-medium transition hover:border-accent-2"
              >
                {COURSE_TEXT[course][locale].homeLink}
              </Link>
            ))}
            <div className="grid gap-2 sm:grid-cols-2">
              {(["what-is-forex", "pips-lots-leverage", "economic-calendar", "position-size"] as const).map((k) => (
                <Link
                  key={k}
                  href={path("guide", locale, `/${GUIDE_SLUGS[k][locale]}`)}
                  className="rounded-lg border border-border p-3 text-sm transition hover:border-accent-2"
                >
                  {GUIDES[k].title[locale]}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* CTA Broker */}
          <section className="card overflow-hidden">
            <div className="bg-brand/10 p-5">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-brand">
                <ShieldCheck size={16} /> {dict.home.brokerBadge}
              </p>
              <p className="mb-4 text-sm text-muted">
                {dict.home.brokerText.replace("{broker}", brokerName)}
              </p>
              <a
                href={brokerUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block rounded-lg bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
              >
                {dict.home.brokerCta}
              </a>
              <p className="mt-2 text-center text-[10px] text-muted">{dict.home.brokerDisclaimer}</p>
            </div>
          </section>

          {/* Partner: carta crypto (link alla pagina interna, che riporta l'avviso di affiliazione) */}
          <section className="card overflow-hidden">
            <div className="p-5">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-accent-2">{ETHERFI[locale].homeBadge}</p>
              <p className="mb-4 text-sm text-muted">{ETHERFI[locale].homeText}</p>
              <Link
                href={path("carta-crypto", locale)}
                className="block rounded-lg border border-border px-4 py-2.5 text-center text-sm font-semibold transition hover:border-accent-2"
              >
                {ETHERFI[locale].homeCta}
              </Link>
              <p className="mt-2 text-center text-[10px] text-muted">{ETHERFI[locale].homeNote}</p>
            </div>
          </section>

          {/* Community highlights */}
          <section className="card p-5">
            <h2 className="mb-4 font-semibold">{dict.home.fromCommunity}</h2>
            <div className="space-y-3">
              {hotThreads.slice(0, 4).map((t) => (
                <Link
                  key={t.id}
                  href={`/${locale}/community/${t.category_slug}/${t.id}`}
                  className="block border-b border-border/60 pb-3 text-sm last:border-0 hover:text-accent-2"
                >
                  <div className="mb-1 flex items-center gap-2">
                    {t.bias && <BiasBadge bias={t.bias} dict={dict} />}
                    <span className="line-clamp-1 font-medium">{t.title}</span>
                  </div>
                  <p className="text-xs text-muted">
                    <AuthorName name={t.author_name} authorId={t.author_id} /> · {t.reply_count} {dict.home.repliesUnit} · {t.upvotes} {dict.home.votesUnit}
                  </p>
                </Link>
              ))}
            </div>
            <Link href={`/${locale}/community`} className="mt-4 flex items-center gap-1 text-sm text-accent-2 hover:underline">
              {dict.home.goToCommunity} <ArrowRight size={14} />
            </Link>
          </section>

          <AdSlot slot="2222222222" className="min-h-[250px]" />
        </div>
      </div>
    </>
  );
}

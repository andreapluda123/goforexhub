import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { path } from "@/i18n/routes";
import { ETHERFI } from "@/data/partners";
import { ANALYSIS_UI } from "@/data/analysisUi";
import ImpactBadge from "@/components/ImpactBadge";
import BiasBadge from "@/components/BiasBadge";
import AuthorName from "@/components/AuthorName";
import Reveal from "@/components/cinema/Reveal";

type Ev = { id: string | number; time: string; currency: string; impact: never | string; title: string; forecast?: string | null };

// Dati dal vivo (calendario, news, analisi, community) con lo stesso linguaggio visivo del resto della home.
// I dati arrivano dalla pagina: qui non si recupera niente.
export default function HomeLive({
  locale, dict, events, news, articles, threads,
}: {
  locale: Locale;
  dict: Dictionary;
  events: { id: string | number; time: string; currency: string; impact: any; title: string; forecast?: string | null }[];
  news: { id: string | number; url: string; headline: string; source: string }[];
  articles: { id: string | number; slug: string; title_it: string; title_en: string; assets: string[] }[];
  threads: { id: string | number; category_slug: string; bias?: any; title: string; author_name: string; author_id: string; reply_count: number; upvotes: number }[];
}) {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  return (
    <section className="mx-auto max-w-7xl px-4 pb-28">
      <Reveal>
        <p className="eyebrow mb-5 flex items-center gap-3 text-gold"><span>06</span><span className="h-px w-10 bg-gold/50" />{t("Sul mercato, oggi", "On the market, today")}</p>
        <h2 className="display-lg max-w-3xl">
          {t("Cosa muove i prezzi ", "What's moving prices ")}
          <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("adesso.", "right now.")}</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="glass h-full rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold tracking-tight">{dict.home.calendarToday}</h3>
              <Link href={path("calendario", locale)} className="flex items-center gap-1 text-sm font-bold text-accent-2 hover:underline">{dict.home.fullCalendar} <ArrowRight size={14} /></Link>
            </div>
            {events.length === 0 && <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">{t("Nessun evento in calendario oggi. Il mercato è più calmo: guarda il calendario completo per i prossimi giorni.", "No events on the calendar today. Markets are quieter: check the full calendar for the days ahead.")}</p>}
            <div className="space-y-1">
              {events.slice(0, 6).map((e) => (
                <div key={e.id} className="flex items-center gap-3 border-b border-border/60 py-2.5 text-sm last:border-0">
                  <span className="w-14 shrink-0 font-mono text-xs text-muted">{e.time}</span>
                  <span className="w-10 shrink-0 font-mono text-xs font-bold text-muted">{e.currency}</span>
                  <ImpactBadge impact={e.impact} dict={dict} />
                  <span className="flex-1">{e.title}</span>
                  {e.forecast && <span className="hidden shrink-0 text-xs text-muted sm:inline">{dict.home.forecastShort} {e.forecast}</span>}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass h-full rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold tracking-tight">{dict.home.latestNews}</h3>
              <Link href={`/${locale}/news`} className="flex items-center gap-1 text-sm font-bold text-accent-2 hover:underline">{dict.home.allNews} <ArrowRight size={14} /></Link>
            </div>
            <div className="space-y-3">
              {news.slice(0, 5).map((n) => (
                <a key={n.id} href={n.url} target="_blank" rel="noopener noreferrer" className="block border-b border-border/60 pb-3 last:border-0">
                  <p className="text-sm font-semibold leading-snug transition hover:text-accent-2">{n.headline}</p>
                  <p className="eyebrow mt-1.5 text-[10px] text-muted">{n.source}</p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {articles.length > 0 && (
          <Reveal className="lg:col-span-2">
            <div className="glass h-full rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-extrabold tracking-tight">{ANALYSIS_UI[locale].latest}</h3>
                <Link href={path("analisi", locale)} className="flex items-center gap-1 text-sm font-bold text-accent-2 hover:underline">{ANALYSIS_UI[locale].all} <ArrowRight size={14} /></Link>
              </div>
              <div className="grid gap-x-8 gap-y-3 sm:grid-cols-1">
                {articles.map((a) => (
                  <Link key={a.id} href={path("analisi", locale, `/${a.slug}`)} className="block border-b border-border/60 pb-3 last:border-0">
                    <p className="text-sm font-semibold leading-snug transition hover:text-accent-2">{locale === "it" ? a.title_it : a.title_en}</p>
                    <p className="eyebrow mt-1.5 text-[10px] text-muted">{a.assets.join(" · ")}</p>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={100} className={articles.length > 0 ? "" : "lg:col-span-3"}>
          <div className="glass h-full rounded-3xl p-6">
            <h3 className="mb-4 text-lg font-extrabold tracking-tight">{dict.home.fromCommunity}</h3>
            <div className="space-y-3">
              {threads.slice(0, 4).map((th) => (
                <Link key={th.id} href={`/${locale}/community/${th.category_slug}/${th.id}`} className="block border-b border-border/60 pb-3 text-sm last:border-0 hover:text-accent-2">
                  <div className="mb-1 flex items-center gap-2">
                    {th.bias && <BiasBadge bias={th.bias} dict={dict} />}
                    <span className="line-clamp-1 font-semibold">{th.title}</span>
                  </div>
                  <p className="text-xs text-muted"><AuthorName name={th.author_name} authorId={th.author_id} /> · {th.reply_count} {dict.home.repliesUnit} · {th.upvotes} {dict.home.votesUnit}</p>
                </Link>
              ))}
            </div>
            <Link href={`/${locale}/community`} className="mt-4 flex items-center gap-1 text-sm font-bold text-accent-2 hover:underline">{dict.home.goToCommunity} <ArrowRight size={14} /></Link>
          </div>
        </Reveal>
      </div>

      {/* Partner: carta crypto (rimanda alla pagina interna, che riporta l'avviso di affiliazione) */}
      <Reveal className="mt-4">
        <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-[10px] text-accent-2">{ETHERFI[locale].homeBadge}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{ETHERFI[locale].homeText}</p>
            <p className="mt-2 text-[11px] text-muted">{ETHERFI[locale].homeNote}</p>
          </div>
          <Link href={path("carta-crypto", locale)} className="rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-bold transition hover:border-accent-2">{ETHERFI[locale].homeCta}</Link>
        </div>
      </Reveal>
    </section>
  );
}

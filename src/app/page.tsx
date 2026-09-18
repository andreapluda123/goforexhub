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

export const revalidate = 60;

export default async function HomePage() {
  const today = new Date().toISOString().slice(0, 10);
  const [{ quotes }, { events }, { items: news }, { threads: hotThreads }] = await Promise.all([
    getLiveQuotes(),
    getEconomicCalendar({ from: today, to: today }),
    getForexNews(),
    getThreads(undefined, "hot"),
  ]);

  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || "il nostro Broker Partner";
  const brokerUrl = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL || "/broker-partner";
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "/segnali-telegram";

  return (
    <>
      <LiveTicker initial={quotes} />

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-surface to-background">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="live-dot h-2 w-2 rounded-full bg-accent" /> Dati aggiornati in tempo reale
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Il forex hub moderno per traders che vogliono <span className="text-accent-2">vedere di più</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Calendario economico live, news in tempo reale e una community italiana dove
            analisi e trade idea si condividono davvero. Più chiaro, più veloce, più utile.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              <Send size={16} /> Entra nella Sala Segnali Gratuita
            </a>
            <Link
              href="/community"
              className="flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:bg-surface-2"
            >
              <Users size={16} /> Esplora la Community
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
                <TrendingUp size={18} className="text-accent-2" /> Calendario Economico — Oggi
              </h2>
              <Link href="/calendario" className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                Calendario completo <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-2">
              {events.slice(0, 6).map((e) => (
                <div key={e.id} className="flex items-center gap-3 border-b border-border/60 py-2 text-sm last:border-0">
                  <span className="w-14 shrink-0 text-muted">{e.time}</span>
                  <span className="w-10 shrink-0 font-mono text-xs text-muted">{e.currency}</span>
                  <ImpactBadge impact={e.impact} />
                  <span className="flex-1">{e.title}</span>
                  {e.forecast && <span className="hidden shrink-0 text-xs text-muted sm:inline">Prev: {e.forecast}</span>}
                </div>
              ))}
            </div>
          </section>

          <AdSlot slot="1111111111" className="min-h-[100px]" />

          {/* News */}
          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Ultime News</h2>
              <Link href="/news" className="flex items-center gap-1 text-sm text-accent-2 hover:underline">
                Tutte le news <ArrowRight size={14} />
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
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* CTA Broker */}
          <section className="card overflow-hidden">
            <div className="bg-brand/10 p-5">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-brand">
                <ShieldCheck size={16} /> Broker Partner Consigliato
              </p>
              <p className="mb-4 text-sm text-muted">
                Apri un conto con {brokerName}, il broker che usiamo e consigliamo alla nostra community.
              </p>
              <a
                href={brokerUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block rounded-lg bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
              >
                Apri Conto Gratuito
              </a>
              <p className="mt-2 text-center text-[10px] text-muted">Link di affiliazione. Il trading comporta rischi.</p>
            </div>
          </section>

          {/* Community highlights */}
          <section className="card p-5">
            <h2 className="mb-4 font-semibold">Dalla Community</h2>
            <div className="space-y-3">
              {hotThreads.slice(0, 4).map((t) => (
                <Link
                  key={t.id}
                  href={`/community/${t.category_slug}/${t.id}`}
                  className="block border-b border-border/60 pb-3 text-sm last:border-0 hover:text-accent-2"
                >
                  <div className="mb-1 flex items-center gap-2">
                    {t.bias && <BiasBadge bias={t.bias} />}
                    <span className="line-clamp-1 font-medium">{t.title}</span>
                  </div>
                  <p className="text-xs text-muted">
                    {t.author_name} · {t.reply_count} risposte · {t.upvotes} voti
                  </p>
                </Link>
              ))}
            </div>
            <Link href="/community" className="mt-4 flex items-center gap-1 text-sm text-accent-2 hover:underline">
              Vai alla community <ArrowRight size={14} />
            </Link>
          </section>

          <AdSlot slot="2222222222" className="min-h-[250px]" />
        </div>
      </div>
    </>
  );
}

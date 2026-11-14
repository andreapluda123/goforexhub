import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Bell, Lock, MessageSquareOff, Smartphone, Zap } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { depositFor } from "@/lib/rooms/access";
import { DEMO_SIGNALS, ROOM_META } from "@/data/rooms";
import LevelLadder from "@/components/rooms/LevelLadder";
import SignalCard from "@/components/rooms/SignalCard";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return {
    title: locale === "it" ? "Sale segnali: oro, scalping e forex" : "Signal rooms: gold, scalping and forex",
    description:
      locale === "it"
        ? "Segnali di trading con entrata, take profit e stop, avvisi di apertura e aggiornamenti in tempo reale, direttamente sul telefono."
        : "Trading signals with entry, take profits and stop, opening alerts and live updates, straight to your phone.",
    alternates: alternates("sale-segnali", locale),
  };
}

export default async function RoomsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const sample = DEMO_SIGNALS.find((s) => s.id === 3)!;

  const HOW = [
    { icon: Zap, title: t("Avviso di apertura", "Opening alert"), text: t("Quando i trader stanno per entrare arriva un avviso breve, ad esempio «XAUUSD SELL NOW».", "When the traders are about to enter you get a short alert, e.g. “XAUUSD SELL NOW”.") },
    { icon: Bell, title: t("Segnale completo", "Full signal"), text: t("Subito dopo: strumento, direzione, entrata, stop loss e take profit. Solo testo, pronto da copiare nella tua piattaforma.", "Right after: instrument, direction, entry, stop loss and take profits. Text only, ready to copy into your platform.") },
    { icon: Smartphone, title: t("Aggiornamenti", "Updates"), text: t("Take profit preso, stop a pareggio, chiusura anticipata, ma anche gli stop colpiti. Li vedi tutti.", "Take profit hit, stop to breakeven, early close, and also stops hit. You see them all.") },
    { icon: MessageSquareOff, title: t("Niente rumore", "No noise"), text: t("Nessun commento, nessuna immagine: solo quello che serve per agire.", "No comments, no images: only what you need to act.") },
  ];

  return (
    <>
      <section className="lux-bg relative overflow-hidden border-b border-border">
        <div className="lux-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <p className="eyebrow mb-5 flex items-center gap-2 text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Sale segnali", "Signal rooms")}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {t("Segnali completi sul telefono, ", "Complete signals on your phone, ")}
            <span className="text-gradient">{t("senza pagare niente a noi.", "without paying us anything.")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {t(
              "Avviso, entrata, stop, take profit e ogni aggiornamento, perdite comprese. Si sbloccano con un deposito sul tuo conto presso un broker partner: i soldi restano tuoi. A pagarci è il broker, e ti spieghiamo come.",
              "Alert, entry, stop, take profits and every update, losses included. They unlock with a deposit in your own account at a partner broker: the money stays yours. The broker pays us, and we explain how."
            )}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={path("profilo", locale)} className="btn-pill btn-dark">
              {t("Come si sbloccano", "How they unlock")} <span className="btn-icon"><ArrowRight size={16} /></span>
            </Link>
            <Link href={`/${locale}#perche`} className="text-sm font-bold">{t("Perché è gratis →", "Why is it free →")}</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
        <section>
          <h2 className="mb-5 text-2xl font-bold tracking-tight">{t("Le sale", "The rooms")}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {ROOM_IDS.map((id: RoomId) => {
              const m = ROOM_META[id];
              return (
                <Link key={id} href={path("sale-segnali", locale, `/${id}`)} className={`card group flex flex-col p-5 transition hover:border-accent-2 ${m.active ? "" : "opacity-70"}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-brand/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-brand">{m.instruments.split(" ")[0]}</span>
                    {m.active ? <Lock size={15} className="text-muted" /> : <span className="text-[11px] font-semibold text-warning">{t("IN ARRIVO", "SOON")}</span>}
                  </div>
                  <h3 className="text-sm font-bold leading-snug tracking-tight">{ROOM_NAMES[id]}</h3>
                  <p className="mt-1 text-sm text-muted">{m.tagline[locale]}</p>
                  <p className="mt-3 text-xs text-muted">{m.style[locale]}</p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <span className="font-semibold">{t("da", "from")} {depositFor(id).toLocaleString("it-IT")} $</span>
                    <ArrowRight size={15} className="text-accent-2 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-bold tracking-tight">{t("Come funziona ogni segnale", "How every signal works")}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {HOW.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-5">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-2/10 text-accent-2"><Icon size={18} /></span>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{t("Così appare un segnale", "What a signal looks like")}</h2>
            <p className="mt-2 text-muted">{t("Una scheda di solo testo, con lo stato che si aggiorna man mano che il trade evolve.", "A text-only card whose status updates as the trade develops.")}</p>
          </div>
          <SignalCard s={sample} locale={locale} sample />
        </section>

        <section>
          <h2 className="mb-1 text-2xl font-bold tracking-tight">{t("Come si sbloccano", "How to unlock them")}</h2>
          <p className="mb-5 max-w-2xl text-muted">{t("Apri il conto con uno dei broker partner e deposita: più depositi, più sale si aprono. I livelli sono cumulativi.", "Open an account with one of the partner brokers and deposit: the more you deposit, the more rooms open. Levels are cumulative.")}</p>
          <LevelLadder locale={locale} />
        </section>

        <p className="rounded-lg border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
          {t(
            "Avvertenza: il trading comporta un rischio elevato di perdita del capitale. I segnali sono opinioni operative di trader professionisti e non costituiscono consulenza finanziaria né garanzia di risultato. Il sito è collegato ai broker partner (Vantage, StarTrader, PU Prime, Ultima Markets) e può ricevere un compenso dai clienti che apre.",
            "Warning: trading carries a high risk of losing capital. Signals are operational opinions of professional traders and are not financial advice nor a guarantee of results. The site is affiliated with partner brokers (Vantage, StarTrader, PU Prime, Ultima Markets) and may receive compensation for clients it refers."
          )}
        </p>
      </div>
    </>
  );
}

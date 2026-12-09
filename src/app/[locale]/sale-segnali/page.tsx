import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Bell, CheckCircle2, MessageSquareOff, Zap } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_GROUPS, type RoomId } from "@/lib/rooms/config";
import { ACCESS_RULE as R } from "@/lib/rooms/access";
import FormatCard from "@/components/rooms/FormatCard";
import { getPublicProof, getRoomSignals } from "@/lib/rooms/feed";
import { roomStats, type RoomStats } from "@/lib/rooms/stats";
import RoomProviderCard from "@/components/rooms/RoomProviderCard";
import { phoneNotes } from "@/data/phoneNotes";
import LevelLadder from "@/components/rooms/LevelLadder";
import SignalCard from "@/components/rooms/SignalCard";
import PageHero from "@/components/cinema/PageHero";
import PhoneMock from "@/components/cinema/PhoneMock";
import Reveal from "@/components/cinema/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return {
    title: locale === "it" ? "Segnali di trading forex e oro (XAUUSD) sul telefono" : "Forex and gold (XAUUSD) trading signals on your phone",
    description:
      locale === "it"
        ? "Sale segnali forex e oro: entrata, stop loss e take profit, avvisi di apertura e aggiornamenti in pips con notifiche push, direttamente sul telefono. Il trading comporta rischi."
        : "Forex and gold signal rooms: entry, stop loss and take profit, opening alerts and pip updates with push notifications, straight to your phone. Trading carries risk.",
    alternates: alternates("sale-segnali", locale),
  };
}

export const revalidate = 300;

export default async function RoomsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const proof = await getPublicProof();
  const roomStatsById = Object.fromEntries(await Promise.all(ROOM_IDS.map(async (id) => [id, roomStats(await getRoomSignals(id, 100))]))) as Record<RoomId, RoomStats>;
  const TODAY = new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Rome" }).format(new Date());

  const STEPS = [
    { icon: Zap, title: t("L'avviso", "The alert"), text: t("Quando i trader stanno per entrare arriva una riga: «SELL NOW» o «BUY NOW».", "When the traders are about to enter, you get one line: “SELL NOW” or “BUY NOW”.") },
    { icon: Bell, title: t("Il segnale", "The signal"), text: t("Subito dopo: strumento, direzione, entrata, stop e take profit. Solo testo, pronto da copiare.", "Right after: instrument, direction, entry, stop and take profits. Plain text, ready to copy.") },
    { icon: CheckCircle2, title: t("Gli aggiornamenti", "The updates"), text: t("Take profit preso, stop a pareggio, chiusura anticipata. E anche gli stop colpiti.", "Take profit hit, stop moved to breakeven, early close. And the stops that get hit, too.") },
    { icon: MessageSquareOff, title: t("Nessun rumore", "No noise"), text: t("Niente commenti, niente immagini: solo quello che serve per agire.", "No chatter, no images: only what you need to act.") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("Sale segnali", "Signal rooms")}
        seed={31}
        title={
          <>
            {t("Segnali completi sul telefono, ", "Full signals on your phone, ")}
            <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("senza pagare niente a noi.", "without paying us a thing.")}</span>
          </>
        }
        sub={t(
          "Avviso, entrata, stop, take profit e ogni aggiornamento, perdite comprese. Si sbloccano con un deposito sul tuo conto presso Vantage, il nostro broker partner: i soldi restano tuoi. A pagarci è il broker, e ti spieghiamo come.",
          "Alert, entry, stop, take profit and every update, losses included. They unlock with a deposit in your own account at our partner broker, Vantage: the money stays yours. The broker pays us, and we'll explain how."
        )}
      >
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href={path("profilo", locale)} className="btn-pill btn-dark btn-glow">
            {t("Come si sbloccano", "How they unlock")} <span className="btn-icon"><ArrowRight size={16} /></span>
          </Link>
          <Link href={`/${locale}#perche`} className="text-sm font-bold">{t("Perché è gratis →", "Why is it free? →")}</Link>
        </div>
      </PageHero>

      <div className="lux-bg">
        <div className="mx-auto max-w-7xl space-y-28 px-4 py-24">
          <section>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3 text-gold"><span>01</span><span className="h-px w-10 bg-gold/50" />{t("Le sale", "The rooms")}</p>
              <h2 className="display-lg max-w-3xl">{t("Scegli la sala ", "Pick the room ")}<span className="font-display text-gold-grad" style={{ fontWeight: 400 }}>{t("che fa per te.", "that suits you.")}</span></h2>
            </Reveal>
            <div className="mt-12 space-y-12">
              {ROOM_GROUPS.map((g) => (
                <div key={g.key}>
                  <p className="eyebrow mb-5 flex items-center gap-3 text-muted">{t(g.it, g.en)}<span className="h-px flex-1 bg-foreground/10" /></p>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {g.rooms.map((id, i) => (
                      <Reveal key={id} delay={i * 110} className="h-full"><RoomProviderCard id={id} stats={roomStatsById[id]} locale={locale} /></Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3 text-gold"><span>02</span><span className="h-px w-10 bg-gold/50" />{t("Come funziona ogni segnale", "How every signal works")}</p>
              <h2 className="display-lg max-w-3xl">{t("Quattro momenti, ", "Four moments, ")}<span className="font-display text-gold-grad" style={{ fontWeight: 400 }}>{t("dall'inizio alla fine.", "start to finish.")}</span></h2>
            </Reveal>
            <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
              <span aria-hidden className="flow-line absolute left-[12%] right-[12%] top-7 hidden h-px md:block" />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <li className="relative text-center">
                    <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-foreground/15 bg-surface text-accent-2 shadow-[0_0_40px_-8px_var(--accent-2)]"><s.icon size={22} /></span>
                    <p className="eyebrow mt-4 text-[10px] text-gold">0{i + 1}</p>
                    <p className="mt-1 text-lg font-extrabold tracking-tight">{s.title}</p>
                    <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </section>

          <section className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal><PhoneMock notes={phoneNotes(locale)} date={TODAY.charAt(0).toUpperCase() + TODAY.slice(1)} label={t("Così arrivano le notifiche sul telefono.", "This is how notifications reach your phone.")} /></Reveal>
            <Reveal delay={120}>
              <p className="eyebrow mb-5 flex items-center gap-3 text-gold"><span>03</span><span className="h-px w-10 bg-gold/50" />{t("Dentro la sala", "Inside the room")}</p>
              <h2 className="display-lg">{t("Una scheda chiara, ", "A clear card, ")}<span className="font-display text-gold-grad" style={{ fontWeight: 400 }}>{t("che si aggiorna da sola.", "that updates itself.")}</span></h2>
              <p className="mb-8 mt-4 max-w-lg text-muted">{t("Ogni segnale diventa una scheda di solo testo: lo stato cambia man mano che il trade evolve, così non devi scorrere una chat per capire a che punto siamo.", "Every signal becomes a text-only card. Its status changes as the trade develops, so you never have to scroll through a chat to see where things stand.")}</p>
              {proof ? (
                <div>
                  <SignalCard s={proof} locale={locale} />
                  <p className="mt-2 text-[11px] text-muted">{t("Un trade reale, già chiuso: le sale mostrano anche quelli in perdita.", "A real trade, already closed: the rooms show the losing ones too.")}</p>
                </div>
              ) : (
                <FormatCard locale={locale} />
              )}
            </Reveal>
          </section>

          <section>
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3 text-gold"><span>04</span><span className="h-px w-10 bg-gold/50" />{t("Come si sbloccano", "How they unlock")}</p>
              <h2 className="display-lg max-w-3xl">{t("Più depositi, ", "The more you deposit, ")}<span className="font-display text-gold-grad" style={{ fontWeight: 400 }}>{t("più sale si aprono.", "the more rooms open.")}</span></h2>
              <p className="mb-10 mt-4 max-w-2xl text-muted">{t(
                `Apri il conto con Vantage e deposita: il saldo resta sul tuo conto, a tuo nome. I livelli sono cumulativi. Il servizio è gratuito perché Vantage ci paga sul volume: le sale restano aperte ai conti attivi (almeno ${R.minLots} ${R.minLots === 1 ? 'lotto' : 'lotti'} ogni ${R.windowDays} giorni, depositi mantenuti). Il conto resta sempre tuo. Non è un invito a depositare di più: versa solo ciò che puoi permetterti di perdere.`,
                `Open an account with Vantage and deposit: the balance stays in your own account, in your name. Levels are cumulative. The service is free because Vantage pays us on volume, so the rooms stay open for active accounts (at least ${R.minLots} ${R.minLots === 1 ? 'lot' : 'lots'} every ${R.windowDays} days, deposits maintained). The account always stays yours. This is not an invitation to deposit more: only put in what you can afford to lose.`
              )}</p>
            </Reveal>
            <Reveal delay={100}><LevelLadder locale={locale} /></Reveal>
          </section>

          <p className="mx-auto max-w-4xl text-center text-xs leading-relaxed text-muted">
            {t(
              "Avvertenza: il trading comporta un rischio elevato di perdita del capitale. I segnali sono opinioni operative di trader professionisti e non costituiscono consulenza finanziaria né garanzia di risultato. Il sito ha un accordo con il broker partner Vantage e può ricevere un compenso per i clienti che presenta.",
              "Warning: trading carries a high level of risk to your capital. Signals are professional traders' views on the market and are not financial advice or a guarantee of results. The site has an agreement with its partner broker, Vantage, and may be paid for the clients it refers."
            )}
          </p>
        </div>
      </div>
    </>
  );
}

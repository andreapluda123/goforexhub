import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Bell, BookOpen, Check, Landmark, Lock, PlayCircle, Plus, Send, ShieldAlert, Wrench } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES } from "@/lib/rooms/config";
import { depositFor } from "@/lib/rooms/access";
import { BROKERS } from "@/lib/rooms/brokers";
import { ACADEMY_SECTIONS, DEMO_SIGNALS, ROOM_META, TOOLS_PREVIEW } from "@/data/rooms";
import SignalCard from "@/components/rooms/SignalCard";
import LevelLadder from "@/components/rooms/LevelLadder";
import { FAQ_HOME } from "@/data/faq";

// Home: promessa precisa + il perché è gratis, in modo trasparente.
// Regola dei testi: nessuna promessa di guadagno, nessun numero che non si possa dimostrare, conflitto di interessi dichiarato.
export default function HomeIntro({ locale }: { locale: Locale }) {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const sample = DEMO_SIGNALS.find((s) => s.id === 4)!;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || path("segnali-telegram", locale);
  const external = telegramUrl.startsWith("http");

  const FREE = [
    { title: t("Accademia completa", "The full academy"), text: t("Lezioni scritte con esempi numerici, video, esercizi e test di sezione. Dalle basi alla lettura del mercato.", "Written lessons with worked numbers, videos, exercises and section tests. From the basics to reading the market.") },
    { title: t("Strumenti di trading", "Trading tools"), text: t("Calcolatore del lotto, calendario economico, analisi dei grafici, news.", "Position size calculator, economic calendar, chart analysis, news.") },
    { title: t("Canale Telegram", "Telegram channel"), text: t("Analisi e contenuti ogni giorno, direttamente nel canale.", "Analysis and content every day, right in the channel.") },
    { title: t("Sale segnali*", "Signal rooms*"), text: t("Avvisi, segnali con entrata, stop e take profit, e ogni aggiornamento. *Servono un conto con un broker partner e un deposito minimo: i soldi restano tuoi.", "Alerts, signals with entry, stop and take profits, and every update. *You need an account with a partner broker and a minimum deposit: the money stays yours.") },
  ];

  return (
    <div className="lux-bg">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="lux-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 pb-0 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div className="pb-12 lg:pb-24">
            <p className="eyebrow mb-5 flex items-center gap-2 text-gold">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Accademia · Segnali · Strumenti", "Academy · Signals · Tools")}
            </p>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              {t("Impara il trading e ricevi i segnali dei professionisti.", "Learn trading and get the pros' signals.")}{" "}
              <span className="text-gradient">{t("Gratis.", "Free.")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {t(
                "Non paghi niente a noi: ci paga il broker partner con cui apri il conto, senza costi in più per te. Ecco cosa ricevi, e perché te lo diciamo apertamente.",
                "You pay us nothing: the partner broker you open an account with pays us, at no extra cost to you. Here is what you get, and why we tell you so openly."
              )}
            </p>
            <ul className="mt-6 space-y-2.5 text-[0.95rem]">
              {[
                t("Otto sezioni di accademia con lezioni, video e test", "Eight academy sections with lessons, videos and tests"),
                t("Segnali con entrata, stop e take profit, più ogni aggiornamento: perdite comprese", "Signals with entry, stop and take profits, plus every update: losses included"),
                t("Notifiche sul telefono, solo testo e numeri", "Phone notifications, just text and numbers"),
              ].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Check size={13} strokeWidth={3} /></span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={telegramUrl} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-pill btn-dark">
                {t("Seguimi su Telegram", "Follow me on Telegram")}
                <span className="btn-icon"><Send size={16} /></span>
              </a>
              <a href="#gratis" className="flex items-center gap-1.5 text-sm font-bold">
                {t("Cosa è gratis", "What's free")} <ArrowDown size={15} />
              </a>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted">
              {t("Nessun abbonamento, nessuna carta di credito. Il trading con leva comporta un rischio elevato: puoi perdere tutto il capitale.", "No subscription, no credit card. Leveraged trading carries a high risk: you can lose all your capital.")}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md self-end lg:max-w-xl">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-6 select-none text-center text-[9rem] font-black leading-none tracking-tighter text-foreground/[0.04] sm:text-[12rem]">ANDREA</span>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-xl">
              <Image src="/brand/andrea-pluda.png" alt="Andrea Pluda" fill priority sizes="(min-width:1024px) 576px, 90vw" className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
              <div className="absolute inset-x-6 bottom-0 h-24 bg-gradient-to-t from-[var(--background)] to-transparent" />
            </div>
            <div className="absolute left-0 top-10 hidden w-52 rounded-2xl border border-border bg-surface/90 p-3.5 shadow-2xl backdrop-blur sm:block">
              <p className="eyebrow flex items-center gap-1.5 text-accent-2"><Bell size={11} /> {t("Avviso", "Alert")}</p>
              <p className="mt-1.5 text-sm font-bold">XAUUSD <span className="text-danger">SELL NOW</span></p>
              <p className="text-[11px] text-muted">{t("Segnale completo in arrivo", "Full signal coming")}</p>
            </div>
            <div className="absolute bottom-16 right-0 hidden rounded-2xl border border-border bg-surface/90 px-4 py-3 shadow-2xl backdrop-blur sm:block">
              <p className="text-sm font-bold">Andrea Pluda</p>
              <p className="text-[11px] text-muted">{t("Fondatore di GoForexHub", "Founder of GoForexHub")}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20">
        {/* Cosa è gratis */}
        <section id="gratis" className="scroll-mt-24">
          <p className="eyebrow mb-3 text-gold">{t("Cosa è gratis", "What's free")}</p>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Tutto questo, senza pagare niente a noi.", "All of this, without paying us anything.")}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FREE.map((f, i) => (
              <div key={f.title} className="card p-6">
                <span className="eyebrow text-muted">0{i + 1}</span>
                <p className="mt-3 text-lg font-bold">{f.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Perché è gratis */}
        <section id="perche" className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10">
          <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><Landmark size={13} /> {t("La risposta onesta", "The honest answer")}</p>
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Perché è gratis? Perché ci paga il broker, non tu.", "Why is it free? Because the broker pays us, not you.")}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { n: "1", title: t("Tu scegli un broker", "You pick a broker"), text: t(`Se vuoi operare, apri un conto con uno dei nostri broker partner: ${BROKERS.map((b) => b.name).join(", ")}. La scelta è tua.`, `If you want to trade, open an account with one of our partner brokers: ${BROKERS.map((b) => b.name).join(", ")}. The choice is yours.`) },
              { n: "2", title: t("Il broker ci riconosce un compenso", "The broker pays us a fee"), text: t("Per i clienti che presentiamo, il broker versa a GoForexHub una commissione calcolata sul volume operato. La paga il broker: per te le condizioni del conto non cambiano.", "For the clients we refer, the broker pays GoForexHub a commission based on traded volume. The broker pays it: your account conditions do not change.") },
              { n: "3", title: t("Con quel compenso paghiamo tutto", "That income pays for everything"), text: t("Accademia, strumenti, sale segnali e notifiche sono finanziati così. Per questo tu a noi non paghi niente.", "Academy, tools, signal rooms and notifications are funded this way. That's why you pay us nothing.") },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-background/60 p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/15 text-sm font-bold text-brand">{s.n}</span>
                <p className="mt-3 font-bold">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-gold/40 bg-gold/5 p-5 text-sm leading-relaxed">
              <p className="font-bold text-gold">{t("Il conflitto di interessi, detto chiaramente", "The conflict of interest, stated plainly")}</p>
              <p className="mt-1.5 text-muted">{t("Abbiamo un interesse economico a che tu apra un conto con un broker partner. Lo dichiariamo perché hai il diritto di saperlo e di valutare con la tua testa. Per questo l'accademia ti insegna prima a proteggere il capitale.", "We have a financial interest in you opening an account with a partner broker. We say so because you have the right to know and to judge for yourself. That's why the academy teaches you capital protection first.")}</p>
            </div>
            <div className="rounded-2xl border border-border bg-background/60 p-5 text-sm leading-relaxed">
              <p className="font-bold">{t("Non sei obbligato a niente", "You're not obliged to anything")}</p>
              <p className="mt-1.5 text-muted">{t("Accademia, strumenti e canale Telegram sono aperti a tutti, senza conto. Il broker serve solo per entrare nelle sale segnali.", "Academy, tools and the Telegram channel are open to everyone, no account needed. A broker is only needed to enter the signal rooms.")}</p>
            </div>
          </div>
        </section>

        {/* Sale: come si sbloccano */}
        <section>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-3 text-gold">{t("Sale segnali", "Signal rooms")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Un segnale completo, dall'avviso alla chiusura.", "A complete signal, from alert to close.")}</h2>
              <p className="mt-4 max-w-lg text-muted">
                {t("Prima l'avviso di apertura, poi strumento, direzione, entrata, stop e take profit, poi ogni aggiornamento: take profit preso, stop a pareggio, chiusura, e anche gli stop colpiti. Niente commenti, niente immagini.", "First the opening alert, then instrument, direction, entry, stop and take profits, then every update: take profit hit, stop to breakeven, close, and also stops hit. No comments, no images.")}
              </p>
              <ul className="mt-6 space-y-2">
                {ROOM_IDS.map((id) => (
                  <li key={id}>
                    <Link href={path("sale-segnali", locale, `/${id}`)} className="card flex items-center justify-between gap-3 p-3.5 transition hover:border-accent-2">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">{ROOM_NAMES[id]}</span>
                        <span className="text-xs text-muted">{ROOM_META[id].tagline[locale]}</span>
                      </span>
                      <span className="shrink-0 text-xs">
                        {ROOM_META[id].active ? (
                          <span className="flex items-center gap-1.5 font-semibold"><Lock size={12} className="text-gold" /> {depositFor(id).toLocaleString("it-IT")} $</span>
                        ) : (
                          <span className="font-semibold text-warning">{t("IN ARRIVO", "SOON")}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <SignalCard s={sample} locale={locale} sample />
          </div>
          <div className="mt-12">
            <h3 className="text-xl font-bold tracking-tight">{t("Come si sbloccano", "How they unlock")}</h3>
            <p className="mb-5 mt-1 max-w-2xl text-sm text-muted">{t("Il deposito resta sul tuo conto, a tuo nome: noi non lo vediamo e non lo tocchiamo. Ci serve solo il numero del conto per verificare che il livello sia raggiunto. I livelli sono cumulativi.", "Your deposit stays in your account, in your name: we don't see it and we don't touch it. We only need the account number to verify the level has been reached. Levels are cumulative.")}</p>
            <LevelLadder locale={locale} />
          </div>
        </section>

        {/* Accademia */}
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow mb-3 text-gold">{t("Accademia", "Academy")}</p>
              <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Otto sezioni, un passo alla volta.", "Eight sections, one step at a time.")}</h2>
            </div>
            <Link href={path("accademia", locale)} className="flex items-center gap-1.5 text-sm font-bold text-accent-2 hover:underline">{t("Vedi il percorso", "See the path")} <ArrowRight size={14} /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMY_SECTIONS.map((s) => (
              <Link key={s.n} href={path("accademia", locale)} className="card group flex flex-col p-5 transition hover:border-accent-2">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-2xl font-black tracking-tight text-foreground/20 transition group-hover:text-accent-2">{s.n}</span>
                  {s.level > 0 ? <Lock size={14} className="text-gold" /> : <span className="eyebrow text-accent">{t("Gratis", "Free")}</span>}
                </div>
                <p className="text-[0.95rem] font-bold leading-snug">{s.title[locale]}</p>
                <p className="mt-auto flex items-center gap-3 pt-4 text-xs text-muted">
                  <span>{s.lessons} {t("lezioni", "lessons")}</span>
                  {s.videos > 0 && <span className="flex items-center gap-1"><PlayCircle size={12} />{s.videos}</span>}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Strumenti */}
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow mb-3 text-gold">{t("Strumenti", "Tools")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Per decidere con i numeri, non a sensazione.", "To decide with numbers, not on gut feeling.")}</h2>
            </div>
            <Link href={path("strumenti", locale)} className="flex items-center gap-1.5 text-sm font-bold text-accent-2 hover:underline">{t("Tutti gli strumenti", "All tools")} <ArrowRight size={14} /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS_PREVIEW.map((x) => (
              <div key={x.key} className="card p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold">{x.title[locale]}</p>
                  {x.status === "soon" && <span className="eyebrow flex shrink-0 items-center gap-1 text-warning"><Wrench size={10} /> {t("a breve", "soon")}</span>}
                </div>
                <p className="mt-1.5 text-sm text-muted">{x.text[locale]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cosa NON promettiamo */}
        <section className="rounded-3xl border border-danger/30 bg-danger/5 p-6 sm:p-10">
          <p className="eyebrow mb-3 flex items-center gap-2 text-danger"><ShieldAlert size={14} /> {t("Prima di iniziare", "Before you start")}</p>
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Cosa non ti promettiamo.", "What we don't promise.")}</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 text-sm leading-relaxed md:grid-cols-2">
            {[
              t("Nessun guadagno garantito: nel trading si può perdere, anche tutto il capitale depositato.", "No guaranteed profit: in trading you can lose, even all the capital you deposit."),
              t("I CFD sono strumenti complessi e, a causa della leva, comportano un rischio elevato di perdere denaro rapidamente.", "CFDs are complex instruments and, because of leverage, carry a high risk of losing money quickly."),
              t("I segnali sono opinioni operative di trader professionisti, non consulenza finanziaria né raccomandazioni personalizzate.", "Signals are professional traders' operational opinions, not financial advice or personalised recommendations."),
              t("I risultati passati non garantiscono quelli futuri. Mostriamo gli stop colpiti, non solo i target presi.", "Past results do not guarantee future ones. We show stops hit, not just targets taken."),
              t("Opera solo con denaro che puoi permetterti di perdere, e valuta se hai le conoscenze per capire i rischi.", "Only trade with money you can afford to lose, and consider whether you have the knowledge to understand the risks."),
              t("Siamo pagati dai broker partner: abbiamo un interesse economico, e te lo diciamo.", "We are paid by partner brokers: we have a financial interest, and we tell you so."),
            ].map((x) => (
              <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />{x}</li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl">
          <p className="eyebrow mb-3 text-center text-gold">{t("Domande frequenti", "Frequently asked")}</p>
          <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Le domande che ti stai facendo.", "The questions you're asking yourself.")}</h2>
          <div className="space-y-3">
            {FAQ_HOME.map((f) => (
              <details key={f.q.it} className="faq card group px-5 py-4">
                <summary className="flex items-center justify-between gap-4 font-bold">
                  {f.q[locale]}
                  <Plus size={18} className="faq-plus shrink-0 text-accent-2 transition" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Chiusura */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/15 via-transparent to-accent-2/10" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t("Inizia dall'accademia. Non ti costa niente.", "Start with the academy. It costs nothing.")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">{t("Le basi sono aperte a tutti. Se poi vuoi le sale segnali, sai già come e perché si sbloccano.", "The basics are open to everyone. If you later want the signal rooms, you already know how and why they unlock.")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <Link href={path("accademia", locale)} className="btn-pill btn-dark">
                {t("Apri l'accademia", "Open the academy")} <span className="btn-icon"><BookOpen size={16} /></span>
              </Link>
              <a href={telegramUrl} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-2 text-sm font-bold">
                <Send size={15} /> {t("Seguimi su Telegram", "Follow me on Telegram")}
              </a>
            </div>
          </div>
        </section>

        <p className="mx-auto max-w-4xl text-center text-xs leading-relaxed text-muted">
          {t(
            "Avvertenza sui rischi: il trading di CFD e forex con leva comporta un rischio elevato di perdita del capitale e può non essere adatto a tutti. I contenuti hanno scopo educativo e informativo e non costituiscono consulenza in materia di investimenti. GoForexHub è legata da accordi di compenso ai broker partner (Vantage, StarTrader, PU Prime, Ultima Markets) e riceve una remunerazione sui clienti presentati. Le schede di segnale mostrate in questa pagina sono esempi grafici, non segnali reali.",
            "Risk warning: trading leveraged CFDs and forex carries a high risk of losing capital and may not be suitable for everyone. Content is educational and informational and is not investment advice. GoForexHub has compensation agreements with partner brokers (Vantage, StarTrader, PU Prime, Ultima Markets) and receives remuneration for clients referred. The signal cards on this page are design samples, not real signals."
          )}
        </p>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BellRing, BookOpen, Calculator, Check, Plus, Send, ShieldAlert, Wrench } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ROOM_IDS } from "@/lib/rooms/config";
import { BROKERS } from "@/lib/rooms/brokers";
import { ACADEMY_SECTIONS, TOOLS_PREVIEW } from "@/data/rooms";
import { FAQ_HOME } from "@/data/faq";
import { courseTotalMinutes, lessonKeys } from "@/data/course";
import LevelLadder from "@/components/rooms/LevelLadder";
import ChartScene from "@/components/cinema/ChartScene";
import Reveal from "@/components/cinema/Reveal";
import PhoneMock from "@/components/cinema/PhoneMock";
import { phoneNotes } from "@/data/phoneNotes";
import RoomPoster from "@/components/cinema/RoomPoster";
import FlowDiagram, { type FlowStep } from "@/components/cinema/FlowDiagram";
import SectionPoster from "@/components/cinema/SectionPoster";

function Chapter({ n, label }: { n: string; label: string }) {
  return (
    <p className="eyebrow mb-5 flex items-center gap-3 text-gold">
      <span>{n}</span>
      <span className="h-px w-10 bg-gold/50" />
      {label}
    </p>
  );
}

// Home. Regole dei testi: nessuna promessa di guadagno, nessun numero non dimostrabile, conflitto di interessi dichiarato.
export default function HomeIntro({ locale, children }: { locale: Locale; children?: ReactNode }) {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || path("segnali-telegram", locale);
  const external = telegramUrl.startsWith("http");
  const tg = external ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
  const lessonsOnline = lessonKeys("beginner").length + lessonKeys("ict").length;
  const hours = Math.round((courseTotalMinutes("beginner", locale) + courseTotalMinutes("ict", locale)) / 60);
  const names = BROKERS.map((b) => b.name);
  const brokerNames = `${names.slice(0, -1).join(", ")} ${t("o", "or")} ${names[names.length - 1]}`;

  const NOTES = phoneNotes(locale);

  const FREE = [
    { icon: BookOpen, title: t("Accademia completa", "The full academy"), text: t("Lezioni con esempi numerici, video, esercizi e un test a fine sezione. Dalle basi alla lettura del mercato.", "Lessons with worked examples, videos, exercises and a quiz at the end of each section. From the basics to reading the market.") },
    { icon: Calculator, title: t("Strumenti", "Tools"), text: t("Calcolatore del lotto, calendario economico, analisi dei grafici e news, nel tuo fuso orario.", "Position-size calculator, economic calendar, chart analysis and news, in your own time zone.") },
    { icon: Send, title: t("Canale Telegram", "Telegram channel"), text: t("Analisi e contenuti ogni giorno, nel canale. Aperto a tutti, senza conto.", "Analysis and content every day, in the channel. Open to everyone, no account needed.") },
    { icon: BellRing, title: t("Sale segnali*", "Signal rooms*"), text: t("Avvisi, segnali con entrata, stop e take profit, e ogni aggiornamento. *Serve un conto con un broker partner e un deposito minimo: i soldi restano tuoi.", "Alerts, signals with entry, stop and take profit, and every update. *You need an account with a partner broker and a minimum deposit: the money stays yours.") },
  ];

  const FLOW: FlowStep[] = [
    { icon: "you", link: t("Passo 1", "Step 1"), title: t("Tu scegli", "You choose"), text: t(`Se vuoi operare, apri un conto con un broker partner: ${brokerNames}. Se vuoi solo imparare, non serve alcun conto.`, `If you want to trade, open an account with a partner broker: ${brokerNames}. If you only want to learn, you don't need one.`) },
    { icon: "broker", link: t("Passo 2", "Step 2"), title: t("Il broker ci paga", "The broker pays us"), text: t("Per i clienti che presentiamo, il broker riconosce a GoForexHub una commissione sul volume operato. La paga lui, non tu.", "For the clients we refer, the broker pays GoForexHub a commission on the volume traded. They pay it, not you.") },
    { icon: "us", link: t("Passo 3", "Step 3"), title: t("Noi lo reinvestiamo", "We reinvest it"), text: t("Con quel compenso finanziamo accademia, strumenti, sale segnali e notifiche.", "That income funds the academy, the tools, the signal rooms and the notifications.") },
    { icon: "gift", link: t("Risultato", "The result"), title: t("Per te è gratis", "It's free for you"), text: t("A noi non paghi niente. Le sale si sbloccano con un deposito che resta sul tuo conto.", "You pay us nothing. The rooms unlock with a deposit that stays in your own account.") },
  ];

  return (
    <div className="lux-bg">
      {/* ─────────── Scena d'apertura ─────────── */}
      <section className="grain vignette relative overflow-hidden">
        <ChartScene seed={7} className="opacity-75" />
        <div className="spotlight right-[6%] top-0 h-[42rem] w-[48rem]" />
        <div className="relative z-[2] mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-7xl items-center gap-4 px-4 pb-6 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-8">
          <div className="pb-8 lg:pb-16">
            <p className="eyebrow mb-7 flex items-center gap-3 text-gold">
              <span className="h-px w-10 bg-gold/60" /> {t("Accademia · Segnali · Strumenti", "Academy · Signals · Tools")}
            </p>
            <h1>
              <span className="display-lg block max-w-2xl">{t("Impara il trading e ricevi i segnali dei professionisti.", "Learn to trade and get signals from professional traders.")}</span>
              <span className="display-serif text-gold-grad mt-3 block">{t("Gratis.", "Free.")}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              {t(
                "A noi non paghi niente: ci paga il broker partner con cui apri il conto, senza costi in più per te. Qui sotto trovi cosa ricevi e perché te lo diciamo apertamente.",
                "You pay us nothing: the partner broker you open an account with pays us, at no extra cost to you. Below is what you get, and why we're upfront about how it works."
              )}
            </p>
            <ul className="mt-7 space-y-3 text-[0.95rem]">
              {[
                t("Otto sezioni di accademia con lezioni, video e test", "Eight academy sections with lessons, videos and quizzes"),
                t("Segnali con entrata, stop e take profit, più ogni aggiornamento: anche le perdite", "Signals with entry, stop and take profit, plus every update: losses included"),
                t("Notifiche sul telefono, solo testo e numeri", "Phone notifications: just text and numbers"),
              ].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Check size={13} strokeWidth={3} /></span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={telegramUrl} {...tg} className="btn-pill btn-dark btn-glow">
                {t("Seguimi su Telegram", "Follow me on Telegram")}
                <span className="btn-icon"><Send size={16} /></span>
              </a>
              <a href="#gratis" className="flex items-center gap-1.5 text-sm font-bold">
                {t("Cosa è gratis", "What's free")} <ArrowDown size={15} />
              </a>
            </div>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-muted">
              {t("Nessun abbonamento, nessuna carta di credito. Il trading con leva comporta un rischio elevato: puoi perdere tutto il capitale.", "No subscription, no credit card. Leveraged trading carries a high level of risk: you can lose all of your capital.")}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md self-end lg:max-w-none">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] select-none text-center font-display text-[9rem] leading-none text-foreground/[0.05] sm:text-[13rem]">Andrea</span>
            <div className="absolute left-1/2 top-[10%] h-[68%] w-[72%] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand/45 to-accent-2/15 blur-3xl" aria-hidden />
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-xl">
              <Image src="/brand/andrea-pluda.png" alt="Andrea Pluda" fill priority sizes="(min-width:1024px) 576px, 90vw" className="rim-light object-contain object-bottom" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--background)] to-transparent" />
            </div>
            <div className="glass anim-float absolute left-0 top-[14%] hidden w-56 rounded-2xl p-3.5 sm:block">
              <p className="eyebrow flex items-center gap-1.5 text-[10px] text-accent-2"><BellRing size={11} /> {t("Avviso", "Alert")}</p>
              <p className="mt-1.5 text-sm font-bold">XAUUSD <span className="text-danger">SELL NOW</span></p>
              <p className="text-[11px] text-muted">{t("Segnale completo in arrivo", "Full signal on the way")}</p>
            </div>
            <div className="glass anim-float-slow absolute bottom-[22%] right-0 hidden rounded-2xl p-3.5 sm:block">
              <p className="eyebrow text-[10px] text-muted">{t("Entrata · Stop", "Entry · Stop")}</p>
              <p className="mt-1 font-mono text-sm font-bold">{t("3982–3986", "3,982–3,986")} · <span className="text-danger">{t("3996", "3,996")}</span></p>
            </div>
            <div className="glass absolute bottom-3 left-3 rounded-2xl px-4 py-3">
              <p className="text-sm font-bold">Andrea Pluda</p>
              <p className="text-[11px] text-muted">{t("Fondatore di GoForexHub", "Founder of GoForexHub")}</p>
            </div>
          </div>
        </div>
        <a href="#gratis" aria-label={t("Scorri", "Scroll")} className="eyebrow absolute bottom-5 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] text-muted lg:flex">
          {t("Scorri", "Scroll")} <span className="anim-breathe h-8 w-px bg-gradient-to-b from-muted to-transparent" />
        </a>
      </section>

      {/* ─────────── Titoli di testa: numeri veri ─────────── */}
      <section className="border-y border-border bg-surface/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 md:grid-cols-4">
          {[
            { v: String(lessonsOnline), l: t("lezioni già online", "lessons online now") },
            { v: `${hours}+`, l: t("ore di lettura", "hours of reading") },
            { v: "3", l: t("sale segnali", "signal rooms") },
            { v: t("0 €", "€0"), l: t("che paghi a noi", "what you pay us") },
          ].map((s) => (
            <div key={s.l} className="px-2 text-center md:border-l md:border-border first:md:border-l-0">
              <p className="display-lg text-gradient">{s.v}</p>
              <p className="eyebrow mt-2 text-[10px] text-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-32 px-4 py-28">
        {/* ─────────── 01 · Cosa è gratis ─────────── */}
        <section id="gratis" className="scroll-mt-24">
          <Reveal>
            <Chapter n="01" label={t("Cosa è gratis", "What's free")} />
            <h2 className="display-lg max-w-3xl">
              {t("Tutto questo, ", "All of this, ")}
              <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("senza pagare niente a noi.", "without paying us a thing.")}</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FREE.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/25 to-accent-2/20 text-accent-2"><f.icon size={22} /></span>
                  <p className="mt-5 text-lg font-extrabold tracking-tight">{f.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─────────── 02 · Perché è gratis ─────────── */}
        <section id="perche" className="scroll-mt-24">
          <Reveal>
            <Chapter n="02" label={t("La risposta onesta", "The honest answer")} />
            <h2 className="display-lg max-w-3xl">
              {t("Perché è gratis? ", "Why is it free? ")}
              <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("Perché ci paga il broker, non tu.", "Because the broker pays us, not you.")}</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14" delay={120}>
            <FlowDiagram steps={FLOW} />
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-gold/40 bg-gold/[0.06] p-7">
                <p className="eyebrow text-[10px] text-gold">{t("Il conflitto di interessi", "The conflict of interest")}</p>
                <p className="mt-3 text-xl font-extrabold tracking-tight">{t("Lo diciamo noi, prima che lo chieda tu.", "We say it before you have to ask.")}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t("Abbiamo un interesse economico a che tu apra un conto con un broker partner. Lo dichiariamo perché hai il diritto di saperlo e di valutare con la tua testa. Per questo l'accademia ti insegna prima a proteggere il capitale.", "We have a financial interest in you opening an account with a partner broker. We tell you because you have a right to know, and to make up your own mind. That's why the academy teaches you how to protect your capital first.")}</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="glass h-full rounded-3xl p-7">
                <p className="eyebrow text-[10px] text-accent">{t("Nessun obbligo", "No strings")}</p>
                <p className="mt-3 text-xl font-extrabold tracking-tight">{t("Non sei obbligato a niente.", "You're not obliged to anything.")}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t("Accademia, strumenti e canale Telegram sono aperti a tutti, senza conto. Il broker serve solo per entrare nelle sale segnali.", "The academy, the tools and the Telegram channel are open to everyone, with no account. You only need a broker to get into the signal rooms.")}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─────────── 03 · Le sale ─────────── */}
        <section>
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <PhoneMock notes={NOTES} date={t("Sabato 15 novembre", "Saturday, 15 November")} label={t("Anteprima grafica, con dati di esempio.", "Design preview, with sample data.")} />
            </Reveal>
            <div>
              <Reveal>
                <Chapter n="03" label={t("Le sale segnali", "The signal rooms")} />
                <h2 className="display-lg">
                  {t("Dall'avviso alla chiusura, ", "From the alert to the close, ")}
                  <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("senza perdere un passaggio.", "without missing a step.")}</span>
                </h2>
                <p className="mt-5 max-w-xl text-muted">
                  {t("Prima l'avviso di apertura, poi strumento, direzione, entrata, stop e take profit, poi ogni aggiornamento: take profit preso, stop a pareggio, chiusura. E anche gli stop colpiti. Niente commenti, niente immagini.", "First the opening alert, then instrument, direction, entry, stop and take profits, then every update: take profit hit, stop to breakeven, close. And the stops that get hit, too. No chatter, no images.")}
                </p>
              </Reveal>
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {ROOM_IDS.map((id, i) => (
                  <Reveal key={id} delay={i * 100} className="h-full"><RoomPoster id={id} locale={locale} /></Reveal>
                ))}
              </div>
            </div>
          </div>
          <Reveal className="mt-20">
            <h3 className="display-lg !text-3xl sm:!text-4xl">{t("Come si sbloccano", "How they unlock")}</h3>
            <p className="mb-8 mt-3 max-w-2xl text-sm leading-relaxed text-muted">{t("Il deposito resta sul tuo conto, a tuo nome: noi non lo vediamo e non lo tocchiamo. Ci serve solo il numero del conto per verificare il livello. I livelli sono cumulativi.", "Your deposit stays in your own account, in your name: we can't see it and we don't touch it. We only need the account number to check your level. Levels are cumulative.")}</p>
            <LevelLadder locale={locale} />
          </Reveal>
        </section>

        {/* ─────────── 04 · Accademia ─────────── */}
        <section>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Chapter n="04" label={t("L'accademia", "The academy")} />
                <h2 className="display-lg max-w-3xl">
                  {t("Otto sezioni. ", "Eight sections. ")}
                  <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("Un passo alla volta.", "One step at a time.")}</span>
                </h2>
              </div>
              <Link href={path("accademia", locale)} className="flex items-center gap-1.5 text-sm font-bold text-accent-2 hover:underline">{t("Vedi tutto il percorso", "See the whole path")} <ArrowRight size={14} /></Link>
            </div>
          </Reveal>
          <div className="snap-rail -mx-4 mt-12 px-4">
            {ACADEMY_SECTIONS.map((s, i) => (
              <SectionPoster key={s.n} s={s} index={i} locale={locale} href={path("accademia", locale)} />
            ))}
          </div>
        </section>

        {/* ─────────── 05 · Strumenti ─────────── */}
        <section>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Chapter n="05" label={t("Strumenti", "Tools")} />
                <h2 className="display-lg max-w-3xl">
                  {t("Per decidere con i numeri, ", "To decide with numbers, ")}
                  <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("non a sensazione.", "not on a hunch.")}</span>
                </h2>
              </div>
              <Link href={path("strumenti", locale)} className="flex items-center gap-1.5 text-sm font-bold text-accent-2 hover:underline">{t("Tutti gli strumenti", "All tools")} <ArrowRight size={14} /></Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS_PREVIEW.map((x, i) => (
              <Reveal key={x.key} delay={(i % 3) * 90}>
                <div className="glass h-full rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-extrabold tracking-tight">{x.title[locale]}</p>
                    {x.status === "soon" && <span className="eyebrow flex shrink-0 items-center gap-1 text-[10px] text-warning"><Wrench size={10} /> {t("a breve", "soon")}</span>}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{x.text[locale]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─────────── Cosa NON ti promettiamo ─────────── */}
        <Reveal>
          <section className="rounded-[2rem] border border-danger/30 bg-gradient-to-br from-danger/[0.07] to-transparent p-7 sm:p-12">
            <p className="eyebrow mb-4 flex items-center gap-2 text-[11px] text-danger"><ShieldAlert size={14} /> {t("Prima di iniziare", "Before you start")}</p>
            <h2 className="display-lg max-w-3xl">{t("Cosa ", "What we ")}<span className="font-display" style={{ fontWeight: 400 }}>{t("non", "don't")}</span>{t(" ti promettiamo.", " promise you.")}</h2>
            <ul className="mt-8 grid gap-x-12 gap-y-4 text-sm leading-relaxed md:grid-cols-2">
              {[
                t("Nessun guadagno garantito: nel trading si può perdere, anche tutto il capitale depositato.", "No guaranteed profit: in trading you can lose, even all of the capital you put in."),
                t("I CFD sono strumenti complessi e, a causa della leva, comportano un rischio elevato di perdere denaro rapidamente.", "CFDs are complex instruments and, because of leverage, carry a high risk of losing money quickly."),
                t("I segnali sono opinioni operative di trader professionisti, non consulenza finanziaria né raccomandazioni personalizzate.", "Signals are professional traders' views on the market, not financial advice or personal recommendations."),
                t("I risultati passati non garantiscono quelli futuri. Mostriamo gli stop colpiti, non solo i target presi.", "Past results don't guarantee future ones. We show the stops that get hit, not just the targets that get taken."),
                t("Opera solo con denaro che puoi permetterti di perdere, e chiediti se hai le conoscenze per capire i rischi.", "Only trade with money you can afford to lose, and ask yourself whether you understand the risks."),
                t("Siamo pagati dai broker partner: abbiamo un interesse economico, e te lo diciamo.", "The partner brokers pay us: we have a financial interest, and we're telling you so."),
              ].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />{x}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* ─────────── Domande ─────────── */}
        <section className="mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-4 text-center text-gold">{t("Domande frequenti", "Frequently asked questions")}</p>
            <h2 className="display-lg mb-10 text-center">{t("Le domande che ti stai facendo.", "The questions you're asking yourself.")}</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQ_HOME.map((f) => (
              <details key={f.q.it} className="faq glass rounded-2xl px-6 py-5">
                <summary className="flex items-center justify-between gap-4 font-bold">
                  {f.q[locale]}
                  <Plus size={18} className="faq-plus shrink-0 text-accent-2 transition" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {children}

      {/* ─────────── Finale ─────────── */}
      <section className="grain vignette relative overflow-hidden border-t border-border">
        <ChartScene seed={21} trend={0.07} levels={false} className="opacity-60" />
        <div className="spotlight left-1/2 top-0 h-[30rem] w-[56rem] -translate-x-1/2" />
        <div className="relative z-[2] mx-auto max-w-4xl px-4 py-32 text-center">
          <h2 className="display-xl">
            {t("Inizia dall'accademia.", "Start with the academy.")}
            <span className="display-serif text-gold-grad mt-3 block" style={{ fontSize: "clamp(3.2rem, 9vw, 7rem)" }}>{t("Non ti costa niente.", "It costs you nothing.")}</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg text-muted">{t("Le basi sono aperte a tutti. Se poi vorrai le sale segnali, saprai già come e perché si sbloccano.", "The basics are open to everyone. If you decide you want the signal rooms later, you'll already know how and why they unlock.")}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href={path("accademia", locale)} className="btn-pill btn-dark btn-glow">{t("Apri l'accademia", "Open the academy")} <span className="btn-icon"><BookOpen size={16} /></span></Link>
            <a href={telegramUrl} {...tg} className="flex items-center gap-2 text-sm font-bold"><Send size={15} /> {t("Seguimi su Telegram", "Follow me on Telegram")}</a>
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-4xl px-4 py-12 text-center text-xs leading-relaxed text-muted">
        {t(
          "Avvertenza sui rischi: il trading di CFD e forex con leva comporta un rischio elevato di perdita del capitale e può non essere adatto a tutti. I contenuti hanno scopo educativo e informativo e non costituiscono consulenza in materia di investimenti. GoForexHub è legata da accordi di compenso ai broker partner (Vantage, StarTrader, PU Prime, Ultima Markets) e riceve una remunerazione sui clienti presentati. Le schede e le notifiche mostrate in questa pagina sono esempi grafici, non segnali reali.",
          "Risk warning: trading leveraged CFDs and forex carries a high level of risk to your capital and may not be suitable for everyone. Our content is for education and information only and is not investment advice. GoForexHub has commission agreements with its partner brokers (Vantage, StarTrader, PU Prime, Ultima Markets) and is paid for the clients it refers. The cards and notifications on this page are design samples, not real signals."
        )}
      </p>
    </div>
  );
}

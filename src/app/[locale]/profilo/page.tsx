import Link from "next/link";
import type { Metadata } from "next";
import { BadgeCheck, Bell, BookOpen, ChevronRight, Gamepad2, Link2, Lock, ShieldCheck, Wrench } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES } from "@/lib/rooms/config";
import { canEnter, depositFor, euro, ACCESS_RULE as R, type LevelId } from "@/lib/rooms/access";
import { BROKERS } from "@/lib/rooms/brokers";
import { ACADEMY_SECTIONS, TOOLS_PREVIEW } from "@/data/rooms";
import LevelLadder from "@/components/rooms/LevelLadder";
import ChartScene from "@/components/cinema/ChartScene";
import AccessForm from "@/components/rooms/AccessForm";
import NotifyBox from "@/components/rooms/NotifyBox";
import { getViewer, roomsOf } from "@/lib/rooms/viewer";
import { getInbox } from "@/lib/rooms/feed";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: locale === "it" ? "Il tuo profilo" : "Your profile", alternates: alternates("profilo", locale), robots: { index: false } };
}

// Anteprima del design con utenti di esempio. ?anteprima=fondatore mostra il profilo con tutto sbloccato.
// Dopo i collegamenti mostrerà i dati veri dell'utente collegato.
export default async function ProfilePage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ anteprima?: string }> }) {
  const { locale: raw } = await params;
  const { anteprima } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const founder = anteprima === "fondatore" && process.env.NODE_ENV !== "production";
  const viewer = await getViewer();
  const isOwner = viewer.founder;                // il fondatore vero, collegato con la sua email
  const level: LevelId = founder ? 3 : viewer.level;
  const access = viewer.access;
  const realInbox = !founder && level >= 1 ? await getInbox(roomsOf(level), { limit: 8, locale }) : [];
  const loginHref = `${path("login", locale)}?next=${encodeURIComponent(path("profilo", locale))}`;
  const unlockedQuery = founder ? "?stato=sbloccato" : "";
  const BROKER_LIST = BROKERS.map((b) => ({ name: b.name, url: path("broker-partner", locale) }));

  const INBOX = [
    { kind: "lead", title: "XAUUSD SELL NOW", room: ROOM_NAMES.smc, when: t("4 min fa", "4 min ago") },
    { kind: "signal", title: t("XAUUSD SELL · entrata 3 982–3 986 · stop 3 996", "XAUUSD SELL · entry 3,982–3,986 · stop 3,996"), room: ROOM_NAMES.smc, when: t("3 min fa", "3 min ago") },
    { kind: "update", title: t("TP 2 preso · stop a pareggio", "TP 2 hit · stop moved to breakeven"), room: ROOM_NAMES.smc, when: t("ieri · 17:20", "yesterday · 17:20") },
    { kind: "update", title: t("Stop colpito", "Stopped out"), room: ROOM_NAMES.smc, when: t("2 giorni fa", "2 days ago") },
  ];
  const kindStyle: Record<string, string> = { lead: "bg-accent-2/15 text-accent-2", signal: "bg-brand/15 text-brand", update: "bg-accent/15 text-accent" };
  const kindLabel: Record<string, string> = { lead: t("Avviso", "Alert"), signal: t("Segnale", "Signal"), update: t("Aggiornamento", "Update") };

  return (
    <div className="lux-bg grain relative overflow-hidden">
      <ChartScene seed={51} levels={false} className="!bottom-auto h-[26rem] opacity-40" />
      <div className="relative z-[2] mx-auto max-w-7xl space-y-10 px-4 py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Il tuo spazio", "Your space")}</p>
            <h1 className="display-lg">{founder || isOwner ? t("Ciao, Andrea", "Hi, Andrea") : t("Ciao, trader", "Hi, trader")}</h1>
            {(founder || isOwner) && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold"><BadgeCheck size={14} /> {t("Fondatore · tutto sbloccato", "Founder · everything unlocked")}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {founder && <span className="rounded-full border border-border bg-surface px-3 py-1 font-medium text-muted">{t("Anteprima con dati di esempio", "Preview with sample data")}</span>}
            {process.env.NODE_ENV !== "production" && (
              <Link href={founder ? path("profilo", locale) : `${path("profilo", locale)}?anteprima=fondatore`} className="rounded-full border border-border bg-surface px-3 py-1 font-semibold transition hover:border-accent-2">
              {founder ? t("Vedi come utente nuovo", "See it as a new user") : t("Vedi come fondatore", "See it as the founder")}
            </Link>
            )}
            {(founder || isOwner) && (
              <Link href={`${path("profilo", locale)}/admin`} className="flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 font-semibold text-background transition hover:opacity-90"><ShieldCheck size={13} /> {t("Pannello di gestione", "Admin panel")}</Link>
            )}
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="card p-6 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><Link2 size={17} className="text-accent-2" /> {t("Conto del broker", "Broker account")}</h2>
              {founder || isOwner || access?.status === "approved" ? (
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">{isOwner ? t("Fondatore", "Founder") : t("Collegato · verificato", "Connected · verified")}</span>
              ) : (
                <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-semibold text-warning">{access?.status === "pending" ? t("In verifica", "Being checked") : access?.status === "warning" ? t("Attenzione", "Attention") : t("Non collegato", "Not connected")}</span>
              )}
            </div>
            {founder ? (
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Broker", "Broker")}</dt><dd className="mt-1 font-bold">Vantage</dd></div>
                <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Conto", "Account")}</dt><dd className="mt-1 font-mono font-bold">•••• 4821</dd></div>
                <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Livello", "Level")}</dt><dd className="mt-1 font-bold">3 · {t("tutto sbloccato", "everything unlocked")}</dd></div>
              </dl>
            ) : null}
            {founder ? (
              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs"><span className="eyebrow text-[10px] text-muted">{t("Deposito verificato", "Verified deposit")}</span><span className="font-mono font-bold">{euro(1200, locale)} / {euro(1000, locale)}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full w-full rounded-full bg-gradient-to-r from-brand via-accent-2 to-accent" /></div>
                  <p className="mt-2 text-xs text-muted">{t("Hai raggiunto l'ultimo livello: le tre sale sono aperte.", "You've reached the top level: all three rooms are open.")}</p>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs"><span className="eyebrow text-[10px] text-muted">{t(`Attività · ultimi ${R.windowDays} giorni`, `Activity · last ${R.windowDays} days`)}</span><span className="font-mono font-bold text-accent">{t("2,4 lotti", "2.4 lots")} / {R.minLots}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full w-full rounded-full bg-gradient-to-r from-accent-2 to-accent" /></div>
                  <p className="mt-2 text-xs text-muted">{t("Conto attivo: le sale restano aperte. Se scendi sotto la soglia ti avvisiamo prima di toglierle.", "Account active: the rooms stay open. If you fall below the threshold we'll warn you before removing them.")}</p>
                </div>
                <div className="grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-3"><p className="eyebrow text-[10px] text-muted">{t("Ultima verifica", "Last checked")}</p><p className="mt-1 font-semibold">12 {t("novembre", "November")} · 09:14</p></div>
                  <div className="rounded-xl border border-border p-3"><p className="eyebrow text-[10px] text-muted">{t("Notifiche sul telefono", "Phone notifications")}</p><p className="mt-1 font-semibold text-accent">{t("Attive", "On")}</p></div>
                </div>
              </div>
            ) : null}
            {!founder && isOwner && (
              <div className="space-y-3 text-sm leading-relaxed text-muted">
                <p>{t("Sei collegato come fondatore: tutte le sale sono aperte e non devi collegare nessun conto.", "You're signed in as the founder: every room is open and you don't need to link an account.")}</p>
                <p>{t("Dal pannello di gestione vedi cosa arriva dal VPS sala per sala, e approvi o rifiuti le richieste di accesso.", "From the admin panel you can see what's coming in from the VPS, room by room, and approve or decline access requests.")}</p>
              </div>
            )}
            {!founder && !isOwner && (
              <>
                {access && (access.status === "warning" || access.status === "removed" || access.status === "rejected" || access.status === "pending") && (
                  <div className={`mb-4 rounded-xl border p-4 text-sm leading-relaxed ${access.status === "pending" ? "border-border bg-background/50 text-muted" : "border-warning/50 bg-warning/10 text-foreground"}`}>
                    {access.status === "pending" && t(`Richiesta inviata per il conto •••• ${access.account_number.slice(-4)}: la stiamo controllando, di solito entro 24 ore.`, `Request sent for account •••• ${access.account_number.slice(-4)}: we're checking it, usually within 24 hours.`)}
                    {access.status === "warning" && t(`Una condizione di accesso non risulta rispettata. Hai ${R.graceDays} giorni per rimetterti in regola, poi le sale vengono tolte. Il conto non viene toccato.`, `One of the access conditions isn't being met. You have ${R.graceDays} days to put it right, then the rooms are removed. Your account isn't touched.`)}
                    {access.status === "removed" && t("L'accesso alle sale è stato rimosso perché le condizioni non risultavano rispettate. Puoi inviare una nuova richiesta qui sotto.", "Your access to the rooms was removed because the conditions weren't being met. You can send a new request below.")}
                    {access.status === "rejected" && t("La richiesta non è stata approvata. Controlla il numero del conto e il deposito, poi riprova qui sotto.", "The request wasn't approved. Check the account number and the deposit, then try again below.")}
                    {access.note && <span className="mt-2 block text-xs text-muted">{access.note}</span>}
                  </div>
                )}
                <p className="text-sm leading-relaxed text-muted">
                  {t(
                    "Per sbloccare le sale apri un conto con Vantage, il nostro broker partner, deposita e inserisci qui il numero del conto. Il deposito resta tuo, sul tuo conto: noi non possiamo accedervi. Dopo la verifica l'accesso si apre entro 24 ore.",
                    "To unlock the rooms, open an account with our partner broker, Vantage, make a deposit, and enter your account number here. Your deposit stays yours, in your own account: we can't get into it. Once we've checked it, access opens within 24 hours."
                  )}
                </p>
                <div className="mt-4 rounded-xl border border-border bg-background/50 p-4 text-xs leading-relaxed text-muted">
                  <p className="font-bold text-foreground">{t("Condizioni per tenere l'accesso", "Conditions for keeping access")}</p>
                  <ul className="mt-2 space-y-1.5">
                    <li>• {t(`Il conto Vantage collegato resta attivo: almeno ${R.minLots} ${R.minLots === 1 ? "lotto" : "lotti"} operati ogni ${R.windowDays} giorni.`, `Your linked Vantage account stays active: at least ${R.minLots} ${R.minLots === 1 ? "lot" : "lots"} traded every ${R.windowDays} days.`)}</li>
                    <li>• {t("I depositi netti restano almeno pari alla soglia del tuo livello (se prelevi, il livello scende; le perdite non contano).", "Net deposits stay at or above your level's threshold (if you withdraw, your level goes down; losses don't count).")}</li>
                    <li>• {t(`Se manca una condizione ti avvisiamo e hai ${R.graceDays} giorni per rimetterti in regola. Poi l'accesso alle sale viene rimosso.`, `If a condition isn't met we'll tell you and you have ${R.graceDays} days to put it right. After that, room access is removed.`)}</li>
                    <li>• {t("Il conto è sempre tuo e non viene toccato. Accademia, strumenti e Telegram restano aperti.", "The account is always yours and is never touched. The academy, tools and Telegram stay open.")}</li>
                  </ul>
                </div>
                <ol className="mt-5 space-y-3 text-sm">
                  {[t("Apri il conto con Vantage", "Open an account with Vantage"), t("Deposita: 300 € per Forex, 600 € per aggiungere Smart Money, 1.000 € per tutte e tre", "Deposit: €300 for Forex, €600 to add Smart Money, €1,000 for all three"), t("Inserisci qui il numero del conto", "Enter your account number here")].map((s, i) => (
                    <li key={s} className="flex items-center gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">{i + 1}</span>{s}</li>
                  ))}
                </ol>
                <p className="eyebrow mt-6 text-muted">{t("Il broker partner", "Our partner broker")}</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {BROKER_LIST.map((b) => (
                    <a key={b.name} href={b.url} className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">{b.name}</a>
                  ))}
                </div>
                {!viewer.signedIn ? (
                  <div className="mt-5 rounded-xl border border-border bg-background/50 p-4 text-sm">
                    <p className="text-muted">{t("Per inviare la richiesta accedi con la tua email: ti mandiamo un codice, niente password.", "To send the request, log in with your email: we'll send you a code, no password.")}</p>
                    <Link href={loginHref} className="mt-3 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">{t("Accedi", "Log in")}</Link>
                  </div>
                ) : access && (access.status === "pending" || access.status === "approved" || access.status === "warning") ? null : (
                  <AccessForm locale={locale} />
                )}
              </>
            )}
          </section>

          <section className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><Bell size={17} className="text-accent-2" /> {t("Notifiche", "Notifications")}</h2>
              <span className="eyebrow text-muted">{t("ultimi 14 giorni", "last 14 days")}</span>
            </div>
            {!founder && level >= 1 && (
              <div className="mb-4"><NotifyBox locale={locale} href={path("profilo", locale)} /></div>
            )}
            {founder || realInbox.length > 0 ? (
              <ul className="space-y-2.5">
                {(founder ? INBOX : realInbox.map((n) => ({ kind: n.kind, title: n.title, room: ROOM_NAMES[n.room], when: new Date(n.at).toLocaleString(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }) }))).map((n) => (
                  <li key={n.title + n.when} className="rounded-xl border border-border bg-background/50 p-3 text-sm">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${kindStyle[n.kind]}`}>{kindLabel[n.kind]}</span>
                      <span className="text-[11px] text-muted">{n.when}</span>
                    </div>
                    <p className="font-semibold leading-snug">{n.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{n.room}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">{t("Nessuna notifica ancora. Qui troverai avvisi, segnali e aggiornamenti, anche quelli scartati sul telefono.", "Nothing yet. This is where alerts, signals and updates will show up, including any you swiped away on your phone.")}</div>
            )}
          </section>
        </div>

        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight">{t("Le tue sale", "Your rooms")}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {ROOM_IDS.map((id) => {
              const open = canEnter(level, id);
              return (
                <Link key={id} href={`${path("sale-segnali", locale, `/${id}`)}${open ? unlockedQuery : ""}`} className={`card flex items-center gap-3 p-4 transition hover:border-accent-2 ${open ? "border-accent/40" : ""}`}>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${open ? "bg-accent/15 text-accent" : "bg-surface-2 text-gold"}`}>{open ? <ChevronRight size={17} /> : <Lock size={16} />}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{ROOM_NAMES[id]}</span>
                    <span className="text-xs text-muted">{open ? t("Aperta", "Open") : `${t("da", "from")} ${euro(depositFor(id), locale)}`}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight">{t("La scala degli accessi", "Your access levels")}</h2>
          <LevelLadder locale={locale} current={level} />
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><BookOpen size={17} className="text-accent-2" /> {t("Accademia", "Academy")}</h2>
              <Link href={path("accademia", locale)} className="text-sm font-semibold text-accent-2 hover:underline">{t("Riprendi", "Pick up where you left off")}</Link>
            </div>
            <ul className="space-y-3">
              {ACADEMY_SECTIONS.slice(0, 5).map((s, i) => {
                const done = founder ? [s.lessons, Math.round(s.lessons * 0.4), 0, 0, 0][i] : 0;
                const pct = Math.round((done / s.lessons) * 100);
                return (
                  <li key={s.n} className="text-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand/15 text-xs font-bold text-brand">{s.n}</span>
                      <span className="flex-1 truncate font-medium">{s.title[locale]}</span>
                      <span className="text-xs text-muted">{done}/{s.lessons}</span>
                    </div>
                    <div className="ml-10 mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-gradient-to-r from-brand to-accent-2" style={{ width: `${pct}%` }} /></div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-bold"><Gamepad2 size={17} className="text-accent-2" /> {t("Strumenti e giochi", "Tools and games")}</h2>
            <ul className="space-y-2.5">
              {TOOLS_PREVIEW.map((x) => (
                <li key={x.key} className="flex items-center gap-3 text-sm">
                  <span className="flex-1 truncate">{x.title[locale]}</span>
                  {x.status === "soon" && <span className="eyebrow flex items-center gap-1 text-warning"><Wrench size={10} /> {t("a breve", "soon")}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

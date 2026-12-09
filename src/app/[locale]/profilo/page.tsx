import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Bell, BookOpen, ChevronRight, Gamepad2, Link2, Lock, Radio, ShieldCheck, Wrench } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES } from "@/lib/rooms/config";
import { canEnter, depositFor, euro, LEVELS, ACCESS_RULE as R, type LevelId } from "@/lib/rooms/access";
import { BROKERS } from "@/lib/rooms/brokers";
import { TOOLS_PREVIEW } from "@/data/rooms";
import { COURSE_IDS, COURSE_LEVEL, COURSE_TEXT, coursePath, lessonKeys } from "@/data/course";
import { summarize, type Meta } from "@/lib/progress/store";
import { createClient } from "@/lib/supabase/server";
import LevelLadder from "@/components/rooms/LevelLadder";
import ChartScene from "@/components/cinema/ChartScene";
import AccessForm from "@/components/rooms/AccessForm";
import NotifyBox from "@/components/rooms/NotifyBox";
import SignalCard from "@/components/rooms/SignalCard";
import { getViewer, roomsOf } from "@/lib/rooms/viewer";
import { getInbox, getRoomSignals } from "@/lib/rooms/feed";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: locale === "it" ? "Il tuo profilo" : "Your profile", alternates: alternates("profilo", locale), robots: { index: false } };
}

export const dynamic = "force-dynamic";

const num = (v: number | string | null | undefined): number | null => (v === null || v === undefined || v === "" || Number.isNaN(Number(v)) ? null : Number(v));
const fmtDate = (iso: string | null | undefined, locale: Locale) => (iso ? new Date(iso).toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", timeZone: "Europe/Rome" }) : "—");

// Il cruscotto di chi e' collegato: conto e deposito, cosa si apre al livello dopo, ultimo segnale in diretta, avanzamento dei corsi, notifiche.
// Per chi non ha ancora un accesso mostra come si sblocca (conto Vantage, deposito, numero del conto).
export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const viewer = await getViewer();
  const isOwner = viewer.founder;
  const level: LevelId = viewer.level;
  const access = viewer.access;
  const rooms = roomsOf(level);
  const connected = isOwner || access?.status === "approved" || access?.status === "warning";
  const loginHref = `${path("login", locale)}?next=${encodeURIComponent(path("profilo", locale))}`;
  const BROKER_LIST = BROKERS.map((b) => ({ name: b.name, url: path("broker-partner", locale) }));

  const supabase = viewer.signedIn ? await createClient() : null;
  const meta = ((await supabase?.auth.getUser())?.data?.user?.app_metadata ?? {}) as Meta;
  const [inbox, liveRooms] = await Promise.all([
    level >= 1 ? getInbox(rooms, { limit: 8, locale }) : Promise.resolve([]),
    Promise.all(rooms.map((r) => getRoomSignals(r, 1))),
  ]);
  const live = liveRooms.flat().sort((a, b) => b.id - a.id)[0] ?? null;

  const deposit = num(access?.deposit_seen);
  const lots = num(access?.lots_window);
  const next = level < 3 ? LEVELS[level + 1] : null;
  const depositPct = isOwner || level === 3 ? 100 : next && deposit !== null ? Math.min(100, Math.round((deposit / next.deposit) * 100)) : 0;
  const lotsPct = lots !== null ? Math.min(100, Math.round((lots / R.minLots) * 100)) : 0;

  // Avanzamento dei corsi (salvato sull'account) e prima lezione da fare.
  const courses = COURSE_IDS.map((c) => {
    const s = summarize(meta, c);
    return { id: c, name: COURSE_TEXT[c][locale].courseName, done: s.count, total: s.total, locked: COURSE_LEVEL[c] > level, doneKeys: new Set(s.done), need: COURSE_LEVEL[c] };
  });
  const totalLessons = courses.reduce((n, c) => n + c.total, 0);
  const doneLessons = courses.reduce((n, c) => n + c.done, 0);
  const resume = courses.find((c) => !c.locked && c.done < c.total);
  const resumeKey = resume ? lessonKeys(resume.id).find((k) => !resume.doneKeys.has(k)) : undefined;

  const kindStyle: Record<string, string> = { lead: "bg-accent-2/15 text-accent-2", signal: "bg-brand/15 text-brand", update: "bg-accent/15 text-accent" };
  const kindLabel: Record<string, string> = { lead: t("Avviso", "Alert"), signal: t("Segnale", "Signal"), update: t("Aggiornamento", "Update") };
  const statusChip = isOwner
    ? { text: t("Fondatore", "Founder"), cls: "bg-gold/15 text-gold" }
    : access?.status === "approved" ? { text: t("Approvato", "Approved"), cls: "bg-accent/15 text-accent" }
    : access?.status === "warning" ? { text: t("Attenzione", "Attention"), cls: "bg-warning/15 text-warning" }
    : access?.status === "pending" ? { text: t("In verifica", "Being checked"), cls: "bg-warning/15 text-warning" }
    : { text: t("Non collegato", "Not connected"), cls: "bg-warning/15 text-warning" };

  return (
    <div className="lux-bg grain relative overflow-hidden">
      <ChartScene seed={51} levels={false} className="!bottom-auto h-[26rem] opacity-40" />
      <div className="relative z-[2] mx-auto max-w-7xl space-y-10 px-4 py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Il tuo spazio", "Your space")}</p>
            <h1 className="display-lg">{isOwner ? t("Ciao, Andrea", "Hi, Andrea") : t("Ciao, trader", "Hi, trader")}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className={`rounded-full px-3 py-1 ${statusChip.cls}`}>{statusChip.text}</span>
              {connected && <span className="rounded-full border border-border bg-surface px-3 py-1 text-muted">{t("Livello", "Level")} {level}/3</span>}
              {isOwner && <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-gold"><BadgeCheck size={14} /> {t("Tutto sbloccato", "Everything unlocked")}</span>}
            </div>
          </div>
          {isOwner && (
            <Link href={`${path("profilo", locale)}/admin`} className="flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background transition hover:opacity-90"><ShieldCheck size={13} /> {t("Pannello di gestione", "Admin panel")}</Link>
          )}
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="card p-6 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><Link2 size={17} className="text-accent-2" /> {t("Il tuo conto", "Your account")}</h2>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusChip.cls}`}>{statusChip.text}</span>
            </div>

            {connected ? (
              <div className="space-y-5">
                <dl className="grid gap-3 text-sm sm:grid-cols-4">
                  <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Conto", "Account")}</dt><dd className="mt-1 break-all font-mono font-bold">{isOwner ? t("Fondatore", "Founder") : access?.account_number}</dd></div>
                  <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Deposito", "Deposit")}</dt><dd className="mt-1 font-mono font-bold">{isOwner ? "—" : deposit !== null ? euro(deposit, locale) : t("da verificare", "to be checked")}</dd></div>
                  <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Sale aperte", "Rooms open")}</dt><dd className="mt-1 font-bold">{rooms.length}/3</dd></div>
                  <div className="rounded-xl bg-surface-2 p-3"><dt className="eyebrow text-muted">{t("Approvato", "Approved")}</dt><dd className="mt-1 font-bold">{isOwner ? "—" : fmtDate(access?.reviewed_at, locale)}</dd></div>
                </dl>

                {!isOwner && (
                  <>
                    <div>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="eyebrow text-[10px] text-muted">{next ? t(`Per aprire ${ROOM_NAMES[next.rooms[next.rooms.length - 1]].replace("ANDREA PLUDA ", "")}`, `To open ${ROOM_NAMES[next.rooms[next.rooms.length - 1]].replace("ANDREA PLUDA ", "")}`) : t("Deposito", "Deposit")}</span>
                        <span className="font-mono font-bold">{deposit !== null ? euro(deposit, locale) : "—"}{next ? ` / ${euro(next.deposit, locale)}` : ""}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-gradient-to-r from-brand via-accent-2 to-accent" style={{ width: `${depositPct}%` }} /></div>
                      <p className="mt-2 text-xs text-muted">
                        {next
                          ? deposit !== null
                            ? t(`Ti mancano ${euro(Math.max(0, next.deposit - deposit), locale)} per il livello ${next.id}.`, `${euro(Math.max(0, next.deposit - deposit), locale)} to go for level ${next.id}.`)
                            : t(`Il livello ${next.id} si apre con ${euro(next.deposit, locale)} di deposito.`, `Level ${next.id} opens with a ${euro(next.deposit, locale)} deposit.`)
                          : t("Hai raggiunto l'ultimo livello: tutte le sale sono aperte.", "You've reached the top level: every room is open.")}
                      </p>
                    </div>
                    <div>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="eyebrow text-[10px] text-muted">{t(`Attività · ultimi ${R.windowDays} giorni`, `Activity · last ${R.windowDays} days`)}</span>
                        <span className={`font-mono font-bold ${lots !== null && lots >= R.minLots ? "text-accent" : ""}`}>{lots !== null ? `${lots} ${t("lotti", "lots")}` : "—"} / {R.minLots}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-gradient-to-r from-accent-2 to-accent" style={{ width: `${lotsPct}%` }} /></div>
                      <p className="mt-2 text-xs text-muted">{t("Conto attivo: le sale restano aperte. Se scendi sotto la soglia ti avvisiamo prima di toglierle.", "Account active: the rooms stay open. If you fall below the threshold we'll warn you before removing them.")}</p>
                    </div>
                    <p className="text-xs text-muted">{t("Ultima verifica", "Last checked")}: {fmtDate(access?.checked_at ?? access?.reviewed_at, locale)}</p>
                  </>
                )}
                {access?.status === "warning" && (
                  <div className="rounded-xl border border-warning/50 bg-warning/10 p-4 text-sm leading-relaxed">
                    {t(`Una condizione di accesso non risulta rispettata. Hai ${R.graceDays} giorni per rimetterti in regola, poi le sale vengono tolte. Il conto non viene toccato.`, `One of the access conditions isn't being met. You have ${R.graceDays} days to put it right, then the rooms are removed. Your account isn't touched.`)}
                    {access.note && <span className="mt-2 block text-xs text-muted">{access.note}</span>}
                  </div>
                )}
                {isOwner && <p className="text-sm leading-relaxed text-muted">{t("Sei collegato come fondatore: tutte le sale sono aperte e non devi collegare nessun conto. Dal pannello di gestione vedi cosa arriva dal VPS e approvi le richieste.", "You're signed in as the founder: every room is open and you don't need to link an account. From the admin panel you see what's coming from the VPS and approve requests.")}</p>}
              </div>
            ) : (
              <>
                {access && (access.status === "removed" || access.status === "rejected" || access.status === "pending") && (
                  <div className={`mb-4 rounded-xl border p-4 text-sm leading-relaxed ${access.status === "pending" ? "border-border bg-background/50 text-muted" : "border-warning/50 bg-warning/10 text-foreground"}`}>
                    {access.status === "pending" && t(`Richiesta inviata per il conto •••• ${access.account_number.slice(-4)}: la stiamo controllando, di solito entro 24 ore.`, `Request sent for account •••• ${access.account_number.slice(-4)}: we're checking it, usually within 24 hours.`)}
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
                ) : access?.status === "pending" ? null : (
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
            {level >= 1 && <div className="mb-4"><NotifyBox locale={locale} href={path("profilo", locale)} allHref={`${path("profilo", locale)}/notifiche`} /></div>}
            {inbox.length > 0 ? (
              <ul className="space-y-2.5">
                {inbox.map((n) => (
                  <li key={n.id} className="rounded-xl border border-border bg-background/50 p-3 text-sm">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${kindStyle[n.kind]}`}>{kindLabel[n.kind]}</span>
                      <span className="text-[11px] text-muted">{new Date(n.at).toLocaleString(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" })}</span>
                    </div>
                    <p className="text-[11px] text-muted">{n.heading}</p>
                    <p className="font-semibold leading-snug">{n.title}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">{t("Nessuna notifica ancora. Qui troverai avvisi, segnali e aggiornamenti, anche quelli scartati sul telefono.", "Nothing yet. This is where alerts, signals and updates will show up, including any you swiped away on your phone.")}</div>
            )}
          </section>
        </div>

        {level >= 1 && (
          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"><Radio size={20} className="text-danger" /> {t("Ultimo segnale", "Latest signal")}</h2>
              {live && <Link href={path("sale-segnali", locale, `/${live.room}`)} className="flex items-center gap-1 text-sm font-semibold text-accent-2 hover:underline">{ROOM_NAMES[live.room].replace("ANDREA PLUDA ", "")} <ArrowRight size={14} /></Link>}
            </div>
            {live ? (
              <div className="max-w-2xl"><SignalCard s={live} locale={locale} /></div>
            ) : (
              <div className="card p-6 text-center text-sm text-muted">{t("Nessun segnale ancora: il primo comparirà qui appena i trader lo pubblicano.", "No signals yet: the first one will show up here as soon as the traders post it.")}</div>
            )}
          </section>
        )}

        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight">{t("Le tue sale", "Your rooms")}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ROOM_IDS.map((id) => {
              const open = canEnter(level, id);
              return (
                <Link key={id} href={path("sale-segnali", locale, `/${id}`)} className={`card flex items-center gap-3 p-4 transition hover:border-accent-2 ${open ? "border-accent/40" : ""}`}>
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
            <div className="mb-1 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-bold"><BookOpen size={17} className="text-accent-2" /> {t("Accademia", "Academy")}</h2>
              <span className="text-xs text-muted">{doneLessons} / {totalLessons} {t("lezioni", "lessons")}</span>
            </div>
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-gradient-to-r from-brand to-accent-2" style={{ width: `${totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0}%` }} /></div>
            {viewer.signedIn && resume && resumeKey && (
              <Link href={coursePath(resume.id, locale, resumeKey)} className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-accent-2/40 bg-accent-2/10 p-3 text-sm transition hover:border-accent-2">
                <span className="min-w-0"><span className="eyebrow block text-[10px] text-accent-2">{t("Riprendi da qui", "Pick up here")}</span><span className="block truncate font-semibold">{resume.name}</span></span>
                <ArrowRight size={16} className="shrink-0 text-accent-2" />
              </Link>
            )}
            <ul className="space-y-3">
              {courses.map((c) => (
                <li key={c.id} className="text-sm">
                  <div className="flex items-center gap-3">
                    <Link href={coursePath(c.id, locale)} className="flex-1 truncate font-medium hover:text-accent-2">{c.name}</Link>
                    {c.locked ? <span className="eyebrow flex items-center gap-1 text-gold"><Lock size={10} /> {t("livello", "level")} {c.need}</span> : <span className="text-xs text-muted">{c.done}/{c.total}</span>}
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-gradient-to-r from-brand to-accent-2" style={{ width: `${c.total ? Math.round((c.done / c.total) * 100) : 0}%` }} /></div>
                </li>
              ))}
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

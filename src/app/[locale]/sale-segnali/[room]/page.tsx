import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Bell, Lock, Unlock } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { canEnter, depositFor, euro } from "@/lib/rooms/access";
import { getViewer } from "@/lib/rooms/viewer";
import { getRoomSignals } from "@/lib/rooms/feed";
import NotifyBox from "@/components/rooms/NotifyBox";
import { ROOM_META } from "@/data/rooms";
import SignalFeed from "@/components/rooms/SignalFeed";
import LiveRefresh from "@/components/rooms/LiveRefresh";
import RoomBell from "@/components/rooms/RoomBell";
import RoomStatsCard from "@/components/rooms/RoomStatsCard";
import { roomStats } from "@/lib/rooms/stats";
import { getRoomPrefs } from "@/lib/rooms/prefs";
import ChartScene from "@/components/cinema/ChartScene";
import { ROOM_LOOK } from "@/components/cinema/RoomPoster";

export function generateStaticParams() {
  return ROOM_IDS.map((room) => ({ room }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; room: string }> }): Promise<Metadata> {
  const { locale: raw, room } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!ROOM_IDS.includes(room as RoomId)) return {};
  return { title: ROOM_NAMES[room as RoomId], description: ROOM_META[room as RoomId].description[locale], alternates: alternates("sale-segnali", locale) };
}

// Anteprima del design: con ?stato=sbloccato si vede la sala come la vedrà chi ha l'accesso.
export default async function RoomPage({ params, searchParams }: { params: Promise<{ locale: string; room: string }>; searchParams: Promise<{ stato?: string }> }) {
  const { locale: raw, room } = await params;
  const { stato } = await searchParams;
  if (!ROOM_IDS.includes(room as RoomId)) notFound();
  const id = room as RoomId;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const m = ROOM_META[id];
  const preview = stato === "sbloccato" && process.env.NODE_ENV !== "production";
  const viewer = await getViewer();
  const unlocked = m.active && (preview || canEnter(viewer.level, id));
  const prefs = unlocked ? await getRoomPrefs(viewer.userId) : null;
  // Solo trade veri, dal database. Chi non ha l'accesso non vede nessun segnale.
  const signals = unlocked && !preview ? await getRoomSignals(id, 100) : [];
  const stats = roomStats(signals);

  return (
    <div className="lux-bg grain relative overflow-hidden">
      {unlocked && <LiveRefresh seconds={10} />}
      <ChartScene seed={ROOM_IDS.indexOf(id) * 7 + 5} levels={false} className="!bottom-auto h-[34rem] opacity-50" />
      <div className="spotlight left-1/2 top-0 h-[30rem] w-[56rem] -translate-x-1/2" style={{ background: `radial-gradient(ellipse 50% 100% at 50% 0%, color-mix(in srgb, ${ROOM_LOOK[id].color} 38%, transparent), transparent)` }} />
    <div className="relative z-[2] mx-auto max-w-6xl px-4 py-12">
      <Link href={path("sale-segnali", locale)} className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground">
        <ArrowLeft size={15} /> {t("Tutte le sale", "All rooms")}
      </Link>

      <nav aria-label={t("Cambia sala", "Switch room")} className="sticky top-16 z-20 mb-6 flex w-fit max-w-full gap-1.5 overflow-x-auto rounded-full border border-border bg-surface/90 p-1.5 shadow-lg backdrop-blur">
        {ROOM_IDS.map((r) => (
          <Link key={r} href={path("sale-segnali", locale, `/${r}`)} aria-current={r === id ? "page" : undefined} className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold transition ${r === id ? "bg-foreground text-background" : "text-muted hover:text-foreground"}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${r === id ? "bg-gold/90 text-black" : "bg-surface-2"}`}>{ROOM_LOOK[r].mark}</span>
            {r === id ? ROOM_NAMES[r].replace("ANDREA PLUDA ", "") : ROOM_NAMES[r].replace("ANDREA PLUDA ", "").replace("XAU ", "")}
          </Link>
        ))}
      </nav>

      <header className="mb-10">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="eyebrow rounded-full border px-3 py-1 text-[10px]" style={{ color: ROOM_LOOK[id].color, borderColor: `color-mix(in srgb, ${ROOM_LOOK[id].color} 45%, transparent)` }}>{m.instruments}</span>
          <span className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
            {unlocked ? <Unlock size={12} className="text-accent" /> : <Lock size={12} className="text-gold" />} {unlocked ? t("Accesso attivo", "Access active") : t("Sala bloccata", "Locked")}
          </span>
          {unlocked && prefs && <RoomBell room={id} initial={prefs[id]} label={t("Notifiche di questa sala", "Notifications for this room")} />}
          {unlocked && <span className="flex items-center gap-1.5 text-xs text-muted"><span className="live-dot h-2 w-2 rounded-full bg-accent" /> {t("Live · si aggiorna ogni 10 secondi", "Live · refreshes every 10 seconds")}</span>}
        </div>
        <h1 className="display-lg">{ROOM_NAMES[id].replace("ANDREA PLUDA ", "")}</h1>
        <p className="eyebrow mt-2 text-[10px] text-gold">Andrea Pluda</p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{m.description[locale]}</p>
      </header>

      {!m.active ? (
        <div className="card p-8 text-center">
          <p className="text-lg font-semibold">{t("Questa sala apre presto", "This room opens soon")}</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">{t("Stiamo preparando i segnali sugli indici.", "We're getting the index signals ready.")}</p>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="min-w-0 space-y-4 lg:col-span-2">
            {unlocked && signals.length > 0 && <SignalFeed signals={signals} locale={locale} />}

            {unlocked && signals.length === 0 && (
              <div className="card p-8 text-center">
                <Bell size={22} className="mx-auto mb-2 text-accent-2" />
                <p className="font-semibold">{t("Nessun segnale ancora", "No signals yet")}</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">{t("Appena i trader pubblicano un trade lo vedi qui, con ogni aggiornamento, e ti arriva la notifica.", "As soon as the traders post a trade you'll see it here, with every update, and get a notification.")}</p>
              </div>
            )}

            {!unlocked && (
              <div className="card p-8 text-center">
                <Lock size={22} className="mx-auto mb-2 text-accent-2" />
                <p className="font-semibold">{t("Sblocca la sala", "Unlock the room")}</p>
                <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{t(`Con un deposito di ${euro(depositFor(id), "it")} sul tuo conto presso Vantage.`, `With a ${euro(depositFor(id), "en")} deposit in your account at Vantage.`)}</p>
                <Link href={path("profilo", locale)} className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">
                  {t("Come sbloccare", "How to unlock")}
                </Link>
              </div>
            )}
          </div>

          <aside className="min-w-0 space-y-4">
            {unlocked && <RoomStatsCard stats={stats} locale={locale} href={`${path("sale-segnali", locale, `/${id}`)}/statistiche`} />}
            {unlocked ? (
              <NotifyBox locale={locale} href={path("sale-segnali", locale, `/${id}`)} room={id} allHref={`${path("profilo", locale)}/notifiche`} />
            ) : (
              <div className="card p-5">
                <p className="mb-3 flex items-center gap-2 font-semibold"><Bell size={16} className="text-accent-2" /> {t("Notifiche", "Notifications")}</p>
                <p className="text-sm text-muted">{t("Con l'accesso alla sala ricevi avvisi, segnali e aggiornamenti come notifica sul dispositivo.", "With access to the room you get alerts, signals and updates as notifications on your device.")}</p>
              </div>
            )}
            <div className="card p-5 text-sm">
              <p className="mb-2 font-semibold">{t("Come usarla", "How to use it")}</p>
              <ul className="space-y-1.5 text-muted">
                <li>{t("Leggi l'avviso, poi il segnale completo.", "Read the alert, then the full signal.")}</li>
                <li>{t("Calcola il lotto in base al tuo rischio.", "Size your position to your risk.")}</li>
                <li>{t("Segui gli aggiornamenti fino alla chiusura.", "Follow the updates until the close.")}</li>
              </ul>
              <Link href={path("strumenti", locale)} className="mt-3 inline-block text-accent-2 hover:underline">{t("Calcolatore del lotto →", "Position size calculator →")}</Link>
            </div>
          </aside>
        </div>
      )}
    </div>
    </div>
  );
}
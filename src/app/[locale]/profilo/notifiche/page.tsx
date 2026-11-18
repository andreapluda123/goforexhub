import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Bell, Lock } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ROOM_NAMES } from "@/lib/rooms/config";
import { getViewer, roomsOf } from "@/lib/rooms/viewer";
import { getInbox } from "@/lib/rooms/feed";
import { getRoomPrefs } from "@/lib/rooms/prefs";
import NotifyBox from "@/components/rooms/NotifyBox";
import RoomBell from "@/components/rooms/RoomBell";
import LiveRefresh from "@/components/rooms/LiveRefresh";
import ChartScene from "@/components/cinema/ChartScene";
import { ROOM_LOOK } from "@/components/cinema/RoomPoster";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: locale === "it" ? "Tutte le notifiche" : "All notifications", alternates: alternates("profilo", locale), robots: { index: false } };
}

export const dynamic = "force-dynamic";
const TZ = "Europe/Rome";
function days(dayOf: (iso: string) => string) {
  const now = Date.now();
  return { today: dayOf(new Date(now).toISOString()), yesterday: dayOf(new Date(now - 86400000).toISOString()) };
}

// Il registro di tutto cio' che il sito ti ha comunicato negli ultimi 14 giorni: anche le notifiche perse o scartate sul telefono,
// nello stesso formato del push, raggruppate per giorno. Le sale che non vuoi si spengono con la campanella.
export default async function NotificationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const it = locale === "it";
  const t = (a: string, b: string) => (it ? a : b);
  const viewer = await getViewer();
  const rooms = roomsOf(viewer.level);
  const [items, prefs] = await Promise.all([rooms.length ? getInbox(rooms, { limit: 300, days: 14, locale }) : Promise.resolve([]), getRoomPrefs(viewer.userId)]);
  const dayOf = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));
  const { today, yesterday } = days(dayOf);
  const groups: { key: string; label: string; rows: typeof items }[] = [];
  for (const n of items) {
    const k = dayOf(n.at);
    let g = groups[groups.length - 1];
    if (!g || g.key !== k) {
      g = { key: k, label: k === today ? t("Oggi", "Today") : k === yesterday ? t("Ieri", "Yesterday") : new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).format(new Date(n.at)), rows: [] };
      groups.push(g);
    }
    g.rows.push(n);
  }

  return (
    <div className="lux-bg grain relative overflow-hidden">
      <ChartScene seed={61} levels={false} className="!bottom-auto h-[22rem] opacity-40" />
      <div className="relative z-[2] mx-auto max-w-5xl px-4 py-12">
        <Link href={path("profilo", locale)} className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft size={15} /> {t("Il tuo profilo", "Your profile")}</Link>
        <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Notifiche", "Notifications")}</p>
        <h1 className="display-lg">{t("Tutte le notifiche.", "Every notification.")}<br /><span className="text-muted">{t("Anche quelle perse o scartate.", "The missed ones and the dismissed ones too.")}</span></h1>
        <p className="mt-4 max-w-xl text-muted">{t("Tutto quello che il sito ti ha comunicato negli ultimi 14 giorni, comprese le notifiche che hai perso o fatto scorrere via dal telefono.", "Everything the site has told you in the last 14 days, including the ones you missed or swiped away on your phone.")}</p>

        {viewer.level < 1 ? (
          <div className="card mt-10 p-8 text-center">
            <Lock size={22} className="mx-auto mb-2 text-gold" />
            <p className="font-semibold">{t("Le notifiche si attivano con l'accesso a una sala", "Notifications turn on with access to a room")}</p>
            <Link href={path("profilo", locale)} className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">{t("Come sbloccare", "How to unlock")}</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="min-w-0 lg:col-span-2">
              <LiveRefresh seconds={15} />
              {groups.length === 0 ? (
                <div className="card p-8 text-center text-sm text-muted"><Bell size={22} className="mx-auto mb-2 text-accent-2" />{t("Nessuna notifica ancora: qui compariranno avvisi, segnali e aggiornamenti.", "Nothing yet: alerts, signals and updates will show up here.")}</div>
              ) : (
                groups.map((g) => (
                  <section key={g.key} className="mb-8">
                    <p className="eyebrow mb-3 text-xs uppercase text-muted">{g.label}</p>
                    <ul className="space-y-2.5">
                      {g.rows.map((n) => (
                        <li key={n.id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface/80 p-3.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-[10px] font-extrabold text-gold">{ROOM_LOOK[n.room].mark}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold">{n.heading}</span>
                            <span className="block text-sm text-muted">{n.title}</span>
                          </span>
                          <span className="shrink-0 font-mono text-xs text-muted">{new Date(n.at).toLocaleTimeString(it ? "it-IT" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ })}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))
              )}
            </div>
            <aside className="min-w-0 space-y-4">
              <NotifyBox locale={locale} href={`${path("profilo", locale)}/notifiche`} allHref={`${path("profilo", locale)}/notifiche`} hideList />
              <div className="card p-5">
                <p className="mb-1 font-semibold">{t("Quali sale ti notificano", "Which rooms notify you")}</p>
                <p className="mb-4 text-xs text-muted">{t("Spegni la campanella di una sala per non ricevere più le sue notifiche. Il registro qui a sinistra resta completo.", "Turn a room's bell off to stop its notifications. The log on the left stays complete.")}</p>
                <ul className="space-y-3">
                  {rooms.map((r) => (
                    <li key={r} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium">{ROOM_NAMES[r].replace("ANDREA PLUDA ", "")}</span>
                      <span className="rounded-full bg-[#17130f]"><RoomBell room={r} initial={prefs[r]} label={t(`Notifiche ${ROOM_NAMES[r].replace("ANDREA PLUDA ", "")}`, `${ROOM_NAMES[r].replace("ANDREA PLUDA ", "")} notifications`)} compact /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

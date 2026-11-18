import * as webpush from "web-push";
import { createAdminClient } from "@/lib/supabase/public";
import { ROOM_LEVEL } from "@/lib/rooms/access";
import { ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { messageTitle, pushContent, type PushCtx } from "@/lib/rooms/feed";
import { path } from "@/i18n/routes";
import type { Locale } from "@/i18n/config";

// Notifiche push (Web Push con chiavi VAPID). Arrivano anche a sito chiuso, sul telefono o sul computer.
// Variabili su Vercel: NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT.
let ready: boolean | null = null;
function configure(): boolean {
  if (ready !== null) return ready;
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT || "https://www.goforexhub.com";
  if (!pub || !priv) return (ready = false);
  webpush.setVapidDetails(subject, pub, priv);
  return (ready = true);
}

type Sub = { id: number; user_id: string; endpoint: string; p256dh: string; auth: string; locale: string; is_founder: boolean; rooms?: string[] | null };
export type PushPayload = { title: string; body: string; url: string; tag: string; urgent?: boolean; remove?: boolean };

// Chi ha scelto di non ricevere una sala (interruttore della campanella) non la riceve; null = tutte.
const wantsRoom = (s: Sub, room: RoomId) => !Array.isArray(s.rooms) || s.rooms.includes(room);
const short = (room: RoomId) => ROOM_NAMES[room].replace("ANDREA PLUDA ", "");

async function deliver(subs: Sub[], payloadFor: (s: Sub) => PushPayload): Promise<{ sent: number; removed: number }> {
  const db = createAdminClient();
  if (!db || !configure()) return { sent: 0, removed: 0 };
  let sent = 0;
  const gone: number[] = [];
  for (let i = 0; i < subs.length; i += 40) {
    await Promise.all(subs.slice(i, i + 40).map(async (s) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payloadFor(s)), { TTL: 900, urgency: "high" }  /* un trade vecchio di un quarto d'ora non va piu' consegnato */);
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.id); // il dispositivo ha tolto l'iscrizione
        else console.error("push: invio fallito", code ?? (e as Error).message);
      }
    }));
  }
  if (gone.length) await db.from("push_subscriptions").delete().in("id", gone);
  if (sent) await db.from("push_subscriptions").update({ last_ok_at: new Date().toISOString() }).in("id", subs.map((s) => s.id).filter((id) => !gone.includes(id)));
  return { sent, removed: gone.length };
}

// Manda la notifica di un nuovo messaggio della sala a chi ha diritto: il fondatore e chi ha un accesso attivo al livello giusto.
export async function notifyRoom(m: { messageId: number; room: RoomId; kind: string; text: string; parsed: Parameters<typeof messageTitle>[0]["parsed"]; ctx?: PushCtx }): Promise<{ eligible: number; sent: number; removed: number; reason?: string }> {
  const none = (reason: string) => ({ eligible: 0, sent: 0, removed: 0, reason });
  const db = createAdminClient();
  if (!db || !configure()) return none("push non configurato");
  if (!messageTitle({ kind: m.kind, text: m.text, parsed: m.parsed }, "it")) return none("niente di utile da notificare");
  const { data } = await db.from("push_subscriptions").select("*").limit(5000);
  const subs = (data ?? []) as Sub[];
  if (!subs.length) return none("nessun dispositivo iscritto");
  const need = ROOM_LEVEL[m.room];
  const ids = [...new Set(subs.filter((s) => !s.is_founder).map((s) => s.user_id))];
  const ok = new Set<string>();
  if (ids.length) {
    const { data: acc } = await db.from("room_access").select("user_id").in("user_id", ids).in("status", ["approved", "warning"]).gte("level", need);
    for (const r of (acc ?? []) as { user_id: string }[]) ok.add(r.user_id);
  }
  const eligible = subs.filter((s) => (s.is_founder || ok.has(s.user_id)) && wantsRoom(s, m.room));
  const res = await deliver(eligible, (s) => {
    const loc: Locale = s.locale === "en" ? "en" : "it";
    const c = pushContent({ kind: m.kind, parsed: m.parsed }, short(m.room), m.ctx ?? null, loc) ?? { title: short(m.room), body: messageTitle({ kind: m.kind, text: m.text, parsed: m.parsed }, loc) };
    return { title: c.title, body: c.body, url: path("sale-segnali", loc, `/${m.room}`), tag: `gfh-${m.messageId}`, urgent: m.kind !== "update" };
  });
  console.log(`push: messaggio ${m.messageId} (${m.room}/${m.kind}): ${res.sent} inviate su ${eligible.length}, ${res.removed} iscrizioni tolte`);
  return { eligible: eligible.length, sent: res.sent, removed: res.removed };
}


// Ritira la notifica di un messaggio che il trader ha cancellato: stessa audience di quando e' partita, stesso tag. Il service worker
// chiude la notifica gia' mostrata (se ancora sullo schermo) e ne mostra una breve che sparisce da sola.
export async function recallRoom(m: { messageId: number; room: RoomId; kind: string; text: string; parsed: Parameters<typeof messageTitle>[0]["parsed"] }): Promise<{ sent: number }> {
  const db = createAdminClient();
  if (!db || !configure()) return { sent: 0 };
  const { data } = await db.from("push_subscriptions").select("*").limit(5000);
  const subs = (data ?? []) as Sub[];
  const need = ROOM_LEVEL[m.room];
  const ids = [...new Set(subs.filter((s) => !s.is_founder).map((s) => s.user_id))];
  const ok = new Set<string>();
  if (ids.length) {
    const { data: acc } = await db.from("room_access").select("user_id").in("user_id", ids).in("status", ["approved", "warning"]).gte("level", need);
    for (const r of (acc ?? []) as { user_id: string }[]) ok.add(r.user_id);
  }
  const eligible = subs.filter((s) => (s.is_founder || ok.has(s.user_id)) && wantsRoom(s, m.room));
  const res = await deliver(eligible, (s) => {
    const loc: Locale = s.locale === "en" ? "en" : "it";
    return { title: `${short(m.room)} · ${loc === "it" ? "Messaggio rimosso" : "Message removed"}`, body: loc === "it" ? "Il trader ha cancellato il messaggio: ignoralo." : "The trader deleted this message: ignore it.", url: path("sale-segnali", loc, `/${m.room}`), tag: `gfh-${m.messageId}`, remove: true };
  });
  return { sent: res.sent };
}

// Notifica di prova alle sole iscrizioni di un utente.
export async function sendTestPush(userId: string): Promise<number> {
  const db = createAdminClient();
  if (!db || !configure()) return -1;
  const { data } = await db.from("push_subscriptions").select("*").eq("user_id", userId);
  const subs = (data ?? []) as Sub[];
  const res = await deliver(subs, (s) => {
    const it = s.locale !== "en";
    return { title: it ? "Prova · notifica di test" : "Test · test notification", body: it ? "Questa è una notifica di prova: le notifiche funzionano." : "This is a test notification: notifications are working.", url: path("profilo", it ? "it" : "en"), tag: `gfh-test-${Date.now()}` };
  });
  return res.sent;
}

// Controllo di salute (senza inviare nulla): chiavi VAPID presenti, firma possibile, quante iscrizioni ci sono.
export async function pushHealth(): Promise<{ configured: boolean; signs: boolean; subscriptions: number | null; founders: number | null }> {
  const configured = configure();
  let signs = false;
  if (configured) {
    try {
      webpush.generateRequestDetails({ endpoint: "https://fcm.googleapis.com/fcm/send/health", keys: { p256dh: "BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM", auth: "tBHItJI5svbpez7KI4CCXg" } }, "{}", { TTL: 60 });
      signs = true;
    } catch { signs = false; }
  }
  const db = createAdminClient();
  if (!db) return { configured, signs, subscriptions: null, founders: null };
  const all = await db.from("push_subscriptions").select("id", { count: "exact", head: true });
  const fo = await db.from("push_subscriptions").select("id", { count: "exact", head: true }).eq("is_founder", true);
  return { configured, signs, subscriptions: all.error ? null : all.count ?? 0, founders: fo.error ? null : fo.count ?? 0 };
}

// Notifica diretta a un utente (tutti i suoi dispositivi): per esempio "Accesso approvato". Non dipende dalle sale scelte.
export async function notifyUser(userId: string, make: (loc: Locale) => { title: string; body: string; url: string }, tag: string): Promise<number> {
  const db = createAdminClient();
  if (!db || !configure()) return 0;
  const { data } = await db.from("push_subscriptions").select("*").eq("user_id", userId);
  const res = await deliver((data ?? []) as Sub[], (s) => ({ ...make(s.locale === "en" ? "en" : "it"), tag: `${tag}-${Date.now()}`, urgent: true }));
  return res.sent;
}

// Notifica ai dispositivi del fondatore (es. nuova richiesta di accesso).
export async function notifyFounders(make: (loc: Locale) => { title: string; body: string; url: string }, tag: string): Promise<number> {
  const db = createAdminClient();
  if (!db || !configure()) return 0;
  const { data } = await db.from("push_subscriptions").select("*").eq("is_founder", true);
  const res = await deliver((data ?? []) as Sub[], (s) => ({ ...make(s.locale === "en" ? "en" : "it"), tag: `${tag}-${Date.now()}`, urgent: true }));
  return res.sent;
}

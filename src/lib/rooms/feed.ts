import { createAdminClient } from "@/lib/supabase/public";
import type { Locale } from "@/i18n/config";
import type { DemoSignal, DemoStatus } from "@/data/rooms";
import { ROOM_IDS, type RoomId } from "@/lib/rooms/config";

// Lettura dei dati veri delle sale (tabelle room_*). Solo lato server, con la chiave di servizio.
// I messaggi di prova (is_test) non escono mai da qui, tranne nel pannello del fondatore dove sono segnati.

type Bi = Record<Locale, string>;
const TZ = "Europe/Rome";

const dayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const hhmm = (d: Date) => new Intl.DateTimeFormat("it-IT", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(d);

function whenLabel(iso: string): Bi {
  const d = new Date(iso);
  const today = new Date();
  const diff = Math.round((Date.parse(dayKey(today)) - Date.parse(dayKey(d))) / 86400000);
  const time = hhmm(d);
  if (diff <= 0) return { it: `Oggi · ${time}`, en: `Today · ${time}` };
  if (diff === 1) return { it: `Ieri · ${time}`, en: `Yesterday · ${time}` };
  if (diff < 7) return { it: `${diff} giorni fa · ${time}`, en: `${diff} days ago · ${time}` };
  const it = new Intl.DateTimeFormat("it-IT", { timeZone: TZ, day: "numeric", month: "short" }).format(d);
  const en = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short" }).format(d);
  return { it: `${it} · ${time}`, en: `${en} · ${time}` };
}

// Numeri come testo neutro ("3982", "1.1285"): la scheda li mostra nel formato della lingua.
const n = (v: number | null | undefined) => (v === null || v === undefined ? "" : String(Number(v)));

const ORDER: Record<string, Bi> = {
  market: { it: "A mercato", en: "At market" },
  limit: { it: "Limit", en: "Limit" },
  stop: { it: "Stop", en: "Stop" },
  unspecified: { it: "Ordine", en: "Order" },
};

type SignalRow = {
  id: number; room: RoomId; symbol: string | null; side: "buy" | "sell"; order_type: string; entry_low: number | null; entry_high: number | null;
  stop_loss: number | null; take_profits: number[]; declared_rr: string | null; status: string; tp_reached: number; opened_at: string; lead_message_id: number | null;
};
type UpdateRow = { signal_id: number | null; update_type: string; tp_indexes: number[]; created_at: string; late: boolean; message_id: number };

function updateText(u: UpdateRow): { text: Bi; kind: "tp" | "breakeven" | "target" | "stop" } {
  const idx = u.tp_indexes?.length ? Math.max(...u.tp_indexes) : 0;
  switch (u.update_type) {
    case "tp_hit": return { text: { it: idx ? `TP ${idx} preso` : "Take profit preso", en: idx ? `TP ${idx} hit` : "Take profit hit" }, kind: "tp" };
    case "final_target": return { text: { it: "Tutti i target presi", en: "All targets hit" }, kind: "target" };
    case "breakeven": return { text: { it: "Stop a pareggio", en: "Stop moved to breakeven" }, kind: "breakeven" };
    case "close": return { text: { it: "Operazione chiusa", en: "Trade closed" }, kind: "tp" };
    case "stop_hit": return { text: { it: "Stop colpito", en: "Stopped out" }, kind: "stop" };
    default: return { text: { it: "Aggiornamento", en: "Update" }, kind: "tp" };
  }
}

// Ultimi segnali veri di una sala, nel formato della scheda (SignalCard).
export async function getRoomSignals(room: RoomId | null, limit = 12, opts: { closedOnly?: boolean; olderThanHours?: number } = {}): Promise<DemoSignal[]> {
  const db = createAdminClient();
  if (!db) return [];
  let q = db
    .from("room_signals")
    .select("id, room, symbol, side, order_type, entry_low, entry_high, stop_loss, take_profits, declared_rr, status, tp_reached, opened_at, lead_message_id")
    .eq("is_test", false);
  if (room) q = q.eq("room", room);
  if (opts.closedOnly) q = q.in("status", ["target", "stopped", "closed"]);
  if (opts.olderThanHours) q = q.lt("opened_at", new Date(Date.now() - opts.olderThanHours * 3600 * 1000).toISOString());
  const { data, error } = await q.order("opened_at", { ascending: false }).limit(limit);
  if (error || !data?.length) return [];
  const rows = data as SignalRow[];
  const ups = await db
    .from("room_updates")
    .select("signal_id, update_type, tp_indexes, created_at, late, message_id")
    .in("signal_id", rows.map((r) => r.id)).eq("is_test", false).order("created_at", { ascending: true });
  const byId = new Map<number, UpdateRow[]>();
  for (const u of (ups.data ?? []) as UpdateRow[]) {
    if (u.signal_id === null) continue;
    byId.set(u.signal_id, [...(byId.get(u.signal_id) ?? []), u]);
  }
  return rows.map((r) => {
    const entry = r.entry_low !== null && r.entry_high !== null && r.entry_high !== r.entry_low ? `${n(r.entry_low)} – ${n(r.entry_high)}` : n(r.entry_low ?? r.entry_high);
    const status: DemoStatus = (["open", "tp", "breakeven", "closed", "target", "stopped"] as const).includes(r.status as DemoStatus) ? (r.status as DemoStatus) : "open";
    const ordWord = ORDER[r.order_type] ?? ORDER.unspecified;
    const dir = r.side === "buy" ? { it: "Buy", en: "Buy" } : { it: "Sell", en: "Sell" };
    return {
      id: r.id, room: r.room, symbol: r.symbol ?? "—", side: r.side,
      orderType: { it: `${dir.it} ${ordWord.it}`.replace("Buy A mercato", "Buy a mercato").replace("Sell A mercato", "Sell a mercato"), en: `${dir.en} ${ordWord.en}`.replace("Buy At market", "Buy at market").replace("Sell At market", "Sell at market") },
      entry: entry || "—", stop: n(r.stop_loss) || "—", tps: (r.take_profits ?? []).map(n), status, tpReached: r.tp_reached ?? 0,
      rr: r.declared_rr ?? "—", when: whenLabel(r.opened_at), lead: r.lead_message_id !== null,
      updates: (byId.get(r.id) ?? []).filter((u) => !u.late).map((u) => ({ ...updateText(u), when: whenLabel(u.created_at) })),
    } satisfies DemoSignal;
  });
}

export type InboxItem = { id: number; kind: "lead" | "signal" | "update"; room: RoomId; title: string; at: string };

type Parsed = { symbol?: string | null; side?: string | null; entryLow?: number | null; entryHigh?: number | null; stopLoss?: number | null } | null;
type MsgRow = { id: number; kind: string; room: RoomId | null; text: string; posted_at: string; parsed: Parsed };

// Titolo breve di un messaggio (per la casella notifiche e per le notifiche push).
export function messageTitle(m: { kind: string; text: string; parsed: Parsed }, locale: Locale): string {
  const first = m.text.split("\n").map((s) => s.trim()).find(Boolean) ?? "";
  if (m.kind === "signal" && m.parsed?.symbol && m.parsed.side) {
    const p = m.parsed;
    const entry = p.entryLow !== null && p.entryLow !== undefined ? (p.entryHigh && p.entryHigh !== p.entryLow ? `${n(p.entryLow)}–${n(p.entryHigh)}` : n(p.entryLow)) : "";
    return `${p.symbol} ${String(p.side).toUpperCase()}${entry ? ` · ${locale === "it" ? "entrata" : "entry"} ${entry}` : ""}${p.stopLoss ? ` · stop ${n(p.stopLoss)}` : ""}`;
  }
  return first.length > 110 ? `${first.slice(0, 107)}…` : first;
}

// Ultimi avvisi, segnali e aggiornamenti delle sale indicate (per la casella notifiche e per il controllo "c'e' qualcosa di nuovo").
export async function getInbox(rooms: RoomId[], opts: { limit?: number; afterId?: number; locale?: Locale } = {}): Promise<InboxItem[]> {
  const db = createAdminClient();
  if (!db || !rooms.length) return [];
  let q = db.from("room_messages").select("id, kind, room, text, posted_at, parsed").eq("is_test", false).in("room", rooms).in("kind", ["lead", "signal", "update"]);
  if (opts.afterId) q = q.gt("id", opts.afterId);
  const { data, error } = await q.order("id", { ascending: false }).limit(opts.limit ?? 20);
  if (error || !data) return [];
  return (data as MsgRow[]).filter((m) => m.room).map((m) => ({ id: m.id, kind: m.kind as InboxItem["kind"], room: m.room as RoomId, title: messageTitle(m, opts.locale ?? "it"), at: m.posted_at }));
}

export type AdminOverview = {
  configured: boolean;
  users: number | null;
  messagesToday: number;
  messagesTotal: number;
  openSignals: number;
  lastByRoom: Record<RoomId, string | null>;
  recent: { id: number; at: string; source: string; kind: string; room: RoomId | null; text: string; test: boolean }[];
};

// Quadro per il pannello del fondatore: cosa sta arrivando dal VPS, sala per sala.
export async function getAdminOverview(): Promise<AdminOverview> {
  const empty: AdminOverview = { configured: false, users: null, messagesToday: 0, messagesTotal: 0, openSignals: 0, lastByRoom: { forex: null, smc: null, levels: null }, recent: [] };
  const db = createAdminClient();
  if (!db) return empty;
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const [today, total, open, users, recent, ...lasts] = await Promise.all([
    db.from("room_messages").select("id", { count: "exact", head: true }).eq("is_test", false).gte("posted_at", since),
    db.from("room_messages").select("id", { count: "exact", head: true }).eq("is_test", false),
    db.from("room_signals").select("id", { count: "exact", head: true }).eq("is_test", false).in("status", ["open", "tp", "breakeven"]),
    db.from("profiles").select("id", { count: "exact", head: true }),
    db.from("room_messages").select("id, posted_at, source_title, kind, room, text, is_test").order("id", { ascending: false }).limit(30),
    ...ROOM_IDS.map((r) => db.from("room_messages").select("posted_at").eq("room", r).eq("is_test", false).order("posted_at", { ascending: false }).limit(1).maybeSingle()),
  ]);
  const lastByRoom = { forex: null, smc: null, levels: null } as Record<RoomId, string | null>;
  ROOM_IDS.forEach((r, i) => { lastByRoom[r] = (lasts[i].data as { posted_at: string } | null)?.posted_at ?? null; });
  return {
    configured: true,
    users: users.error ? null : users.count ?? 0,
    messagesToday: today.count ?? 0,
    messagesTotal: total.count ?? 0,
    openSignals: open.count ?? 0,
    lastByRoom,
    recent: ((recent.data ?? []) as { id: number; posted_at: string; source_title: string; kind: string; room: RoomId | null; text: string; is_test: boolean }[]).map((m) => ({
      id: m.id, at: m.posted_at, source: m.source_title, kind: m.kind, room: m.room, text: m.text.length > 140 ? `${m.text.slice(0, 137)}…` : m.text, test: m.is_test,
    })),
  };
}

export function ago(iso: string | null, locale: Locale): string {
  if (!iso) return locale === "it" ? "nessun messaggio ancora" : "no messages yet";
  const mins = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (mins < 1) return locale === "it" ? "adesso" : "just now";
  if (mins < 60) return locale === "it" ? `${mins} min fa` : `${mins} min ago`;
  const h = Math.round(mins / 60);
  if (h < 48) return locale === "it" ? `${h} ore fa` : `${h} h ago`;
  const d = Math.round(h / 24);
  return locale === "it" ? `${d} giorni fa` : `${d} days ago`;
}

// Per le pagine pubbliche: l'ultimo trade VERO, gia' chiuso da almeno un giorno (vincente o perdente), mai uno ancora aperto.
// Se non ce n'e' nessuno ritorna null e la pagina mostra solo la descrizione del formato, senza numeri.
export async function getPublicProof(): Promise<DemoSignal | null> {
  return (await getRoomSignals(null, 1, { closedOnly: true, olderThanHours: 24 }))[0] ?? null;
}

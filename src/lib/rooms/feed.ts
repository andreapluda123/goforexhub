import { createAdminClient } from "@/lib/supabase/public";
import type { Locale } from "@/i18n/config";
import type { DemoSignal, DemoStatus } from "@/data/rooms";
import { ROOM_IDS, ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { derivePips } from "@/lib/rooms/pips";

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
  unspecified: { it: "", en: "" },
};

type SignalRow = {
  message_id: number; id: number; room: RoomId; symbol: string | null; side: "buy" | "sell"; order_type: string; entry_low: number | null; entry_high: number | null;
  stop_loss: number | null; take_profits: number[]; declared_rr: string | null; status: string; tp_reached: number; opened_at: string; lead_message_id: number | null;
};
type PipsEntry = { price?: number; pips: number | null };
type UpdateRow = { signal_id: number | null; update_type: string; tp_indexes: number[]; pips: number | null; prices: PipsEntry[] | null; created_at: string; late: boolean; message_id: number; at_entry?: boolean };

const pipsText = (v: number) => `${v < 0 ? "" : "+"}${Number.isInteger(v) ? v : Number(v.toFixed(1))} pips`;

// Testo sobrio di un aggiornamento: SOLO i pips dichiarati e, all'ultimo take profit, "Full take profit". Mai commenti dei trader.
// Se un aggiornamento non porta nessuna informazione utile ritorna null e non viene mostrato.
export function updateLabel(u: { type: string; tpIndexes: number[]; pips: number | null; prices: PipsEntry[] | null }, tpCount: number | null, loc: Locale): string | null {
  const nums = [u.pips, ...(u.prices ?? []).map((p) => p.pips)].filter((x): x is number => typeof x === "number" && Number.isFinite(x));
  const pips = nums.length ? Math.max(...nums) : null; // se il messaggio elenca piu' livelli vale il piu' lontano raggiunto
  const idx = u.tpIndexes?.length ? Math.max(...u.tpIndexes) : 0;
  const full = u.type === "final_target" || (tpCount !== null && tpCount > 0 && idx >= tpCount);
  if (full) return pips !== null ? `Full take profit · ${pipsText(pips)}` : "Full take profit";
  switch (u.type) {
    case "tp_hit": return idx ? `TP ${idx}${pips !== null ? ` · ${pipsText(pips)}` : ""}` : pips !== null ? pipsText(pips) : "Take profit";
    case "breakeven": return loc === "it" ? "Stop a pareggio" : "Stop to breakeven";
    case "be_hit": return loc === "it" ? "Chiuso a pareggio" : "Closed at breakeven";
    case "cancel": return loc === "it" ? "Ordine annullato" : "Order cancelled";
    case "close": return pips !== null ? `${loc === "it" ? "Chiuso" : "Closed"} · ${pipsText(pips)}` : loc === "it" ? "Chiuso" : "Closed";
    case "stop_hit": return "Stop loss";
    default: return pips !== null ? pipsText(pips) : null;
  }
}

const updateKind = (type: string): "tp" | "breakeven" | "target" | "stop" => (type === "final_target" ? "target" : type === "breakeven" || type === "be_hit" ? "breakeven" : type === "stop_hit" || type === "cancel" ? "stop" : "tp");

// Ultimi segnali veri di una sala, nel formato della scheda (SignalCard).
export async function getRoomSignals(room: RoomId | null, limit = 12, opts: { closedOnly?: boolean; olderThanHours?: number } = {}): Promise<DemoSignal[]> {
  const db = createAdminClient();
  if (!db) return [];
  let q = db
    .from("room_signals")
    .select("id, message_id, room, symbol, side, order_type, entry_low, entry_high, stop_loss, take_profits, declared_rr, status, tp_reached, opened_at, lead_message_id")
    .eq("is_test", false);
  if (room) q = q.eq("room", room);
  if (opts.closedOnly) q = q.in("status", ["target", "stopped", "closed"]);
  if (opts.olderThanHours) q = q.lt("opened_at", new Date(Date.now() - opts.olderThanHours * 3600 * 1000).toISOString());
  const { data, error } = await q.order("opened_at", { ascending: false }).limit(limit);
  if (error || !data?.length) return [];
  const rows = data as SignalRow[];
  const ups = await db
    .from("room_updates")
    .select("signal_id, update_type, tp_indexes, pips, prices, created_at, late, message_id, at_entry")
    .in("signal_id", rows.map((r) => r.id)).eq("is_test", false).order("created_at", { ascending: true });
  // Un aggiornamento e' "legato davvero" al segnale solo se e' una risposta al suo messaggio: gli altri (generici, senza risposta) sono
  // attaccati al segnale piu' recente per approssimazione, quindi i loro pips non entrano nei risultati ne' nelle statistiche.
  const sigMsgIds = rows.map((r) => r.message_id);
  const updMsgIds = ((ups.data ?? []) as UpdateRow[]).map((u) => u.message_id);
  const [sigMsgs, updMsgs] = await Promise.all([
    db.from("room_messages").select("id, dest_message_id").in("id", sigMsgIds),
    updMsgIds.length ? db.from("room_messages").select("id, reply_to_dest_id").in("id", updMsgIds) : Promise.resolve({ data: [] as { id: number; reply_to_dest_id: number | null }[] }),
  ]);
  const destOfSignalMsg = new Map(((sigMsgs.data ?? []) as { id: number; dest_message_id: number }[]).map((m) => [m.id, m.dest_message_id]));
  const replyOfUpdateMsg = new Map(((updMsgs.data ?? []) as { id: number; reply_to_dest_id: number | null }[]).map((m) => [m.id, m.reply_to_dest_id]));
  const byId = new Map<number, UpdateRow[]>();
  for (const u of (ups.data ?? []) as UpdateRow[]) {
    if (u.signal_id === null) continue;
    byId.set(u.signal_id, [...(byId.get(u.signal_id) ?? []), u]);
  }
  return rows.map((r) => {
    const entry = r.entry_low !== null && r.entry_high !== null && r.entry_high !== r.entry_low ? `${n(r.entry_low)} – ${n(r.entry_high)}` : n(r.entry_low ?? r.entry_high);
    const status: DemoStatus = (["open", "tp", "breakeven", "closed", "target", "stopped", "cancelled"] as const).includes(r.status as DemoStatus) ? (r.status as DemoStatus) : "open";
    const ordWord = ORDER[r.order_type] ?? ORDER.unspecified;
    const dir = r.side === "buy" ? { it: "Buy", en: "Buy" } : { it: "Sell", en: "Sell" };
    const tpN = (r.take_profits ?? []).length;
    const ups2 = (byId.get(r.id) ?? []).filter((u) => !u.late).flatMap((u) => {
      const type = u.update_type === "close" && u.at_entry ? "be_hit" : u.update_type;
      const base = { type, tpIndexes: u.tp_indexes ?? [], pips: u.pips, prices: u.prices };
      const it = updateLabel(base, tpN, "it");
      if (!it) return [];
      const en = updateLabel(base, tpN, "en") ?? it;
      const nums = [u.pips, ...(u.prices ?? []).map((p) => p.pips)].filter((x): x is number => typeof x === "number" && Number.isFinite(x));
      const linked = replyOfUpdateMsg.get(u.message_id) !== null && replyOfUpdateMsg.get(u.message_id) === destOfSignalMsg.get(r.message_id);
      const stated = nums.length ? Math.max(...nums) : null;
      // pips non scritti dal trader: calcolati dai prezzi del segnale (solo se l'aggiornamento risponde a questo segnale)
      const pips = !linked ? null : stated !== null ? stated : derivePips({ symbol: r.symbol, entryLow: r.entry_low, entryHigh: r.entry_high, stopLoss: r.stop_loss, takeProfits: r.take_profits }, { type: u.update_type, tpIndexes: u.tp_indexes ?? [] });
      const bare = { ...base, pips: null, prices: null };
      const labIt = updateLabel(bare, tpN, "it") ?? (type === "progress" ? "In corso" : it);
      const labEn = updateLabel(bare, tpN, "en") ?? (type === "progress" ? "Running" : en);
      return [{ text: { it, en }, label: { it: labIt, en: labEn }, pips, kind: updateKind(type), when: whenLabel(u.created_at) }];
    });
    const lastPips = [...ups2].reverse().find((x) => x.pips !== null)?.pips ?? null;
    return {
      id: r.id, room: r.room, symbol: r.symbol ?? "—", side: r.side,
      orderType: { it: `${dir.it} ${ordWord.it}`.trim().replace("Buy A mercato", "Buy a mercato").replace("Sell A mercato", "Sell a mercato"), en: `${dir.en} ${ordWord.en}`.trim().replace("Buy At market", "Buy at market").replace("Sell At market", "Sell at market") },
      entry: entry || "—", stop: n(r.stop_loss) || "—", tps: (r.take_profits ?? []).map(n), status, tpReached: r.tp_reached ?? 0,
      rr: r.declared_rr ?? "—", when: whenLabel(r.opened_at), lead: r.lead_message_id !== null,
      openedAt: r.opened_at, time: hhmm(new Date(r.opened_at)),
      pips: lastPips,
      updates: ups2,
    } satisfies DemoSignal;
  });
}

export type InboxItem = { id: number; kind: "lead" | "signal" | "update"; room: RoomId; title: string; heading: string; at: string };

type Parsed = { symbol?: string | null; side?: string | null; entryLow?: number | null; entryHigh?: number | null; stopLoss?: number | null; orderType?: string; takeProfits?: number[]; update?: { type: string; tpIndexes?: number[]; pips?: number | null; prices?: PipsEntry[] } | null } | null;
type MsgRow = { id: number; kind: string; room: RoomId | null; text: string; posted_at: string; parsed: Parsed };

// Titolo breve di un messaggio (per la casella notifiche e per le notifiche push). Costruito SOLO dai dati letti (strumento, direzione,
// livelli, pips): il testo libero dei trader non viene mai mostrato. Ritorna "" se non c'e' nulla di utile da dire.
export function messageTitle(m: { kind: string; text: string; parsed: Parsed }, locale: Locale): string {
  const p = m.parsed;
  if (m.kind === "signal" && p?.symbol && p.side) {
    const entry = p.entryLow !== null && p.entryLow !== undefined ? (p.entryHigh && p.entryHigh !== p.entryLow ? `${n(p.entryLow)}–${n(p.entryHigh)}` : n(p.entryLow)) : "";
    return `${p.symbol} ${String(p.side).toUpperCase()}${entry ? ` · ${locale === "it" ? "entrata" : "entry"} ${entry}` : ""}${p.stopLoss ? ` · stop ${n(p.stopLoss)}` : ""}`;
  }
  if (m.kind === "lead" && p?.side) return `${p.symbol ? `${p.symbol} ` : ""}${String(p.side).toUpperCase()} NOW`;
  if (m.kind === "update" && p?.update) return updateLabel({ type: p.update.type, tpIndexes: p.update.tpIndexes ?? [], pips: p.update.pips ?? null, prices: p.update.prices ?? null }, null, locale) ?? "";
  return "";
}

// Contenuto della notifica push, nello stile dei canali di segnali: titolo "SALA · 🔴 XAUUSD SELL" e corpo "TP2 ✅ +100 pips";
// per un segnale nuovo "SALA · Nuovo segnale" e corpo con entrata, take profit e stop. Solo dati letti, mai testo libero dei trader.
// `ctx` e' il segnale a cui si riferisce un aggiornamento (strumento, direzione, numero di take profit).
export type PushCtx = { symbol: string | null; side: string | null; tpCount: number | null } | null;
export function pushContent(m: { kind: string; parsed: Parsed }, room: string, ctx: PushCtx, loc: Locale): { title: string; body: string } | null {
  const p = m.parsed;
  const dot = (side: string | null | undefined) => (side === "sell" ? "🔴" : side === "buy" ? "🟢" : "");
  const dir = (symbol: string | null | undefined, side: string | null | undefined) => [dot(side), symbol, side ? String(side).toUpperCase() : ""].filter(Boolean).join(" ");
  const it = loc === "it";
  if (m.kind === "signal" && p?.symbol && p.side) {
    const type = p.orderType === "limit" ? " LIMIT" : p.orderType === "stop" ? " STOP" : "";
    const entry = p.entryLow !== null && p.entryLow !== undefined ? (p.entryHigh && p.entryHigh !== p.entryLow ? `${n(p.entryLow)}–${n(p.entryHigh)}` : n(p.entryLow)) : "";
    const parts = [`${dir(p.symbol, p.side)}${type}`, entry ? `${it ? "Entrata" : "Entry"} ${entry}` : "", p.takeProfits?.length ? `TP ${p.takeProfits.map(n).join(" / ")}` : "", p.stopLoss ? `SL ${n(p.stopLoss)}` : ""];
    return { title: `${room} · ${it ? "Nuovo segnale" : "New signal"}`, body: parts.filter(Boolean).join(" · ") };
  }
  if (m.kind === "lead" && p?.side) return { title: `${room} · ${it ? "Nuovo avviso" : "New alert"}`, body: `${dir(p.symbol, p.side)} NOW` };
  if (m.kind === "update" && p?.update) {
    const u = p.update;
    const nums = [u.pips, ...(u.prices ?? []).map((x) => x.pips)].filter((x): x is number => typeof x === "number" && Number.isFinite(x));
    const pips = nums.length ? Math.max(...nums) : null;
    const idx = u.tpIndexes?.length ? Math.max(...u.tpIndexes) : 0;
    const full = u.type === "final_target" || (ctx?.tpCount != null && ctx.tpCount > 0 && idx >= ctx.tpCount);
    const pt = pips !== null ? ` ${pipsText(pips)}` : "";
    let body: string | null = null;
    if (full) body = `Full take profit ✅${pt}`;
    else if (u.type === "tp_hit") body = idx ? `TP${idx} ✅${pt}` : pips !== null ? `✅${pt}` : "Take profit ✅";
    else if (u.type === "breakeven") body = it ? "Stop a pareggio" : "Stop to breakeven";
    else if (u.type === "be_hit") body = it ? "Chiuso a pareggio" : "Closed at breakeven";
    else if (u.type === "cancel") body = it ? "Ordine annullato" : "Order cancelled";
    else if (u.type === "close") body = `${it ? "Chiuso" : "Closed"}${pt}${pips !== null && pips > 0 ? " ✅" : ""}`;
    else if (u.type === "stop_hit") body = "Stop loss";
    else if (pips !== null) body = `${it ? "In corso" : "Running"} ${pt.trim()} 🚀`;
    if (!body) return null;
    return { title: ctx?.symbol && ctx.side ? `${room} · ${dir(ctx.symbol, ctx.side)}` : `${room} · ${it ? "Aggiornamento" : "Update"}`, body };
  }
  return null;
}

// Registro delle notifiche di una persona: avvisi, segnali e aggiornamenti delle sue sale degli ultimi giorni, nello stesso formato del push
// ("XAU LEVELS · 🔴 XAUUSD SELL" / "TP2 ✅ +100 pips"), anche quelli persi o scartati sul telefono. I messaggi cancellati dal trader non ci sono piu'.
export async function getInbox(rooms: RoomId[], opts: { limit?: number; afterId?: number; days?: number; locale?: Locale } = {}): Promise<InboxItem[]> {
  const db = createAdminClient();
  if (!db || !rooms.length) return [];
  const loc = opts.locale ?? "it";
  const since = new Date(Date.now() - (opts.days ?? 14) * 86400000).toISOString();
  let q = db.from("room_messages").select("id, kind, room, text, posted_at, parsed").eq("is_test", false).in("room", rooms).in("kind", ["lead", "signal", "update"]).gte("posted_at", since);
  if (opts.afterId) q = q.gt("id", opts.afterId);
  const { data, error } = await q.order("id", { ascending: false }).limit(opts.limit ?? 20);
  if (error || !data) return [];
  const msgs = (data as MsgRow[]).filter((m) => m.room);
  // per gli aggiornamenti serve sapere di quale segnale parlano (strumento e direzione)
  const updIds = msgs.filter((m) => m.kind === "update").map((m) => m.id);
  const ctxByMsg = new Map<number, { ctx: PushCtx; late: boolean }>();
  if (updIds.length) {
    const ups = ((await db.from("room_updates").select("message_id, signal_id, late").in("message_id", updIds)).data ?? []) as { message_id: number; signal_id: number | null; late: boolean }[];
    const sigIds = [...new Set(ups.map((u) => u.signal_id).filter((x): x is number => x !== null))];
    const sigs = sigIds.length ? ((await db.from("room_signals").select("id, symbol, side, take_profits").in("id", sigIds)).data ?? []) as { id: number; symbol: string | null; side: string | null; take_profits: number[] | null }[] : [];
    const sigById = new Map(sigs.map((x) => [x.id, x]));
    for (const u of ups) {
      const sg = u.signal_id !== null ? sigById.get(u.signal_id) : undefined;
      ctxByMsg.set(u.message_id, { late: u.late, ctx: sg ? { symbol: sg.symbol, side: sg.side, tpCount: sg.take_profits?.length ?? null } : null });
    }
  }
  const out: InboxItem[] = [];
  for (const m of msgs) {
    const c = m.kind === "update" ? ctxByMsg.get(m.id) : undefined;
    if (c?.late) continue;
    const room = ROOM_NAMES[m.room as RoomId].replace("ANDREA PLUDA ", "");
    const content = pushContent({ kind: m.kind, parsed: m.parsed }, room, c?.ctx ?? null, loc);
    if (!content) continue;
    out.push({ id: m.id, kind: m.kind as InboxItem["kind"], room: m.room as RoomId, title: content.body, heading: content.title, at: m.posted_at });
  }
  return out;
}

export type AdminOverview = {
  configured: boolean;
  users: number | null;
  messagesToday: number;
  messagesTotal: number;
  openSignals: number;
  lastByRoom: Record<RoomId, string | null>;
  vpsLastSeen: string | null; // ultimo battito del copier sul VPS (null = mai o tabella mancante)
  vpsAlive: boolean; // battito negli ultimi 10 minuti
  recent: { id: number; at: string; source: string; kind: string; room: RoomId | null; text: string; test: boolean }[];
};

// Quadro per il pannello del fondatore: cosa sta arrivando dal VPS, sala per sala.
export async function getAdminOverview(): Promise<AdminOverview> {
  const empty: AdminOverview = { configured: false, users: null, messagesToday: 0, messagesTotal: 0, openSignals: 0, lastByRoom: { forex: null, smc: null, levels: null, asia: null, crypto: null, indices: null }, vpsLastSeen: null, vpsAlive: false, recent: [] };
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
  const hb = await db.from("vps_heartbeat").select("at").eq("id", 1).maybeSingle();
  const lastByRoom = { forex: null, smc: null, levels: null, asia: null, crypto: null, indices: null } as Record<RoomId, string | null>;
  ROOM_IDS.forEach((r, i) => { lastByRoom[r] = (lasts[i].data as { posted_at: string } | null)?.posted_at ?? null; });
  return {
    configured: true,
    users: users.error ? null : users.count ?? 0,
    messagesToday: today.count ?? 0,
    messagesTotal: total.count ?? 0,
    openSignals: open.count ?? 0,
    lastByRoom,
    vpsLastSeen: (hb.data as { at: string } | null)?.at ?? null,
    vpsAlive: !!(hb.data as { at: string } | null)?.at && Date.now() - Date.parse((hb.data as { at: string }).at) <= 10 * 60 * 1000,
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

import { NextRequest, NextResponse, after } from "next/server";
import { hasValidKey } from "@/lib/apiKeys";
import { createAdminClient } from "@/lib/supabase/public";
import { parseMessage, type ParsedMessage } from "@/lib/rooms/parseSignal";
import { roomFor } from "@/lib/rooms/config";
import { notifyRoom, recallRoom } from "@/lib/rooms/push";
import { derivePips } from "@/lib/rooms/pips";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Riceve da uno script sul VPS ogni messaggio che ha copiato nel canale VIP (testo gia' ripulito), lo legge e lo
// archivia: segnale, avviso primario, aggiornamento o commento. Solo il server legge queste tabelle.
//   POST  Authorization: Bearer <ROOMS_INGEST_API_KEY>
//   { "source": "Easy Long Term VIP", "destMessageId": 123, "sourceMessageId": 456, "replyToDestMessageId": 120,
//     "date": 1763030000 | "2026-11-13T10:00:00Z", "text": "...", "edited": false, "test": false }
//   ?dry=1  legge il testo e risponde senza salvare nulla.
// Idempotente su destMessageId: rimandare lo stesso messaggio lo aggiorna, non lo duplica.
const MAX_TEXT = 4000;
const LEAD_WINDOW_MS = 30 * 60 * 1000;
const FALLBACK_WINDOW_MS = 48 * 3600 * 1000;

type Body = { source?: unknown; destMessageId?: unknown; sourceMessageId?: unknown; replyToDestMessageId?: unknown; date?: unknown; text?: unknown; edited?: unknown; test?: unknown; deleted?: unknown; heartbeat?: unknown };

const int = (v: unknown): number | null => (typeof v === "number" && Number.isSafeInteger(v) ? v : typeof v === "string" && /^\d{1,18}$/.test(v) ? Number(v) : null);

function toDate(v: unknown): Date | null {
  const d = typeof v === "number" ? new Date(v < 1e12 ? v * 1000 : v) : typeof v === "string" ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

function statusAfter(p: ParsedMessage, reached: number): { status: string; tpReached: number } {
  const u = p.update!;
  const tpReached = Math.max(reached, ...u.tpIndexes, 0);
  if (u.type === "stop_hit") return { status: "stopped", tpReached };
  if (u.type === "cancel") return { status: "cancelled", tpReached };
  if (u.type === "final_target") return { status: "target", tpReached };
  if (u.type === "close") return { status: "closed", tpReached };
  if (u.type === "breakeven") return { status: "breakeven", tpReached };
  if (u.type === "be_hit") return { status: "closed", tpReached }; // stop a pareggio colpito: il trade e' chiuso a zero
  if (u.type === "tp_hit") return { status: "tp", tpReached };
  return { status: "open", tpReached };
}

export async function POST(req: NextRequest) {
  if (!hasValidKey(req, ["ROOMS_INGEST_API_KEY"])) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const b = (await req.json().catch(() => null)) as Body | null;
  if (!b || typeof b !== "object") return NextResponse.json({ error: "corpo JSON non valido" }, { status: 400 });
  // Battito del VPS: ogni pochi minuti il copier dice "sono vivo". Il pannello del fondatore mostra da quanto non si sente.
  if (b.heartbeat === true) {
    const hb = createAdminClient();
    if (!hb) return NextResponse.json({ error: "database not configured" }, { status: 503 });
    const r = await hb.from("vps_heartbeat").upsert({ id: 1, at: new Date().toISOString() }, { onConflict: "id" });
    return NextResponse.json({ ok: true, heartbeat: !r.error });
  }
  // Messaggio rimosso dal canale sorgente dal trader: sparisce anche dal sito e la notifica gia' arrivata viene ritirata.
  if (b.deleted === true) {
    const del = createAdminClient();
    if (!del) return NextResponse.json({ error: "database not configured" }, { status: 503 });
    const dsource = typeof b.source === "string" ? b.source.trim().slice(0, 200) : "";
    const dsrc = int(b.sourceMessageId);
    const ddest = int(b.destMessageId);
    let q = del.from("room_messages").select("id, room, kind, text, parsed, posted_at, is_test");
    if (dsrc !== null && dsource) q = q.eq("source_title", dsource).eq("source_message_id", dsrc);
    else if (ddest !== null) q = q.eq("dest_message_id", ddest);
    else return NextResponse.json({ error: "serve source + sourceMessageId oppure destMessageId" }, { status: 400 });
    const found = await q.limit(5);
    const rows = (found.data ?? []) as { id: number; room: "forex" | "smc" | "levels" | null; kind: string; text: string; parsed: ParsedMessage; posted_at: string; is_test: boolean }[];
    if (!rows.length) return NextResponse.json({ ok: true, found: false });
    for (const r of rows) {
      if (r.room && !r.is_test && ["lead", "signal", "update"].includes(r.kind) && Date.now() - new Date(r.posted_at).getTime() < 6 * 3600 * 1000) {
        const payload = { messageId: r.id, room: r.room, kind: r.kind, text: r.text, parsed: r.parsed };
        after(() => recallRoom(payload));
      }
    }
    await del.from("room_messages").delete().in("id", rows.map((r) => r.id));
    return NextResponse.json({ ok: true, found: true, removed: rows.length });
  }
  const text = typeof b.text === "string" ? b.text.trim() : "";
  const source = typeof b.source === "string" ? b.source.trim().slice(0, 200) : "";
  const destId = int(b.destMessageId);
  const when = toDate(b.date);
  if (!text || text.length > MAX_TEXT) return NextResponse.json({ error: "text mancante o troppo lungo" }, { status: 400 });
  if (!source) return NextResponse.json({ error: "source mancante" }, { status: 400 });
  if (destId === null) return NextResponse.json({ error: "destMessageId mancante" }, { status: 400 });
  if (!when) return NextResponse.json({ error: "date non valida" }, { status: 400 });
  const replyTo = int(b.replyToDestMessageId);
  const sourceMsgId = int(b.sourceMessageId);
  const isTest = b.test === true;

  const parsed = parseMessage(text);
  let room = roomFor(source, parsed.symbol);
  // Una risposta a un messaggio che non e' andato in nessuna sala (es. un segnale su un indice) non appartiene a nessuna sala nemmeno lei.
  if (room && replyTo !== null) {
    const base = createAdminClient();
    const t = base ? await base.from("room_messages").select("room").eq("dest_message_id", replyTo).maybeSingle() : null;
    if (t?.data && t.data.room === null) room = null;
  }
  if (req.nextUrl.searchParams.get("dry") === "1") return NextResponse.json({ dry: true, kind: parsed.kind, room, parsed });

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  const prev = await admin.from("room_messages").select("id").eq("dest_message_id", destId).maybeSingle();
  const isNew = !prev.data;
  const msg = await admin
    .from("room_messages")
    .upsert(
      { dest_message_id: destId, source_title: source, source_message_id: sourceMsgId, reply_to_dest_id: replyTo, posted_at: when.toISOString(), text, kind: parsed.kind, room, parsed, is_test: isTest, edited_at: b.edited === true ? new Date().toISOString() : null },
      { onConflict: "dest_message_id" }
    )
    .select("id")
    .single();
  if (msg.error) {
    console.error("rooms ingest: message upsert failed:", msg.error.message);
    return NextResponse.json({ error: "database error" }, { status: 503 });
  }
  const messageId = msg.data.id as number;
  const out: Record<string, unknown> = { ok: true, kind: parsed.kind, room };
  let pushCtx: { symbol: string | null; side: string | null; tpCount: number | null } | null = null;

  if (parsed.kind === "signal" && room && parsed.side) {
    const existing = await admin.from("room_signals").select("id").eq("message_id", messageId).maybeSingle();
    // avviso primario che ha preceduto il segnale (stesso canale, stessa direzione, nei 30 minuti prima)
    const since = new Date(when.getTime() - LEAD_WINDOW_MS).toISOString();
    const lead = await admin
      .from("room_messages").select("id").eq("kind", "lead").eq("source_title", source).eq("parsed->>side", parsed.side)
      .gte("posted_at", since).lte("posted_at", when.toISOString()).order("posted_at", { ascending: false }).limit(1).maybeSingle();
    const row = {
      message_id: messageId, lead_message_id: lead.data?.id ?? null, room, symbol: parsed.symbol, side: parsed.side, order_type: parsed.orderType,
      entry_low: parsed.entryLow, entry_high: parsed.entryHigh, stop_loss: parsed.stopLoss, take_profits: parsed.takeProfits, tags: parsed.tags,
      declared_rr: parsed.declaredRR, consistent: parsed.consistent, opened_at: when.toISOString(), is_test: isTest,
    };
    // Il trader a volte posta lo stesso segnale piu' volte (cancella e rimanda): stesso strumento, direzione, entrata e stop nell'ora prima = un solo segnale, una sola notifica.
    const dup = !existing.data && parsed.entryLow !== null && parsed.stopLoss !== null
      ? await admin.from("room_signals").select("id").eq("room", room).eq("symbol", parsed.symbol).eq("side", parsed.side).eq("entry_low", parsed.entryLow).eq("stop_loss", parsed.stopLoss)
          .eq("is_test", isTest).gte("opened_at", new Date(when.getTime() - 3600 * 1000).toISOString()).lte("opened_at", when.toISOString()).limit(1).maybeSingle()
      : null;
    if (dup?.data) {
      out.duplicate = true;
      out.signalId = dup.data.id;
      out.push = "non inviata: segnale gia' ricevuto";
      return NextResponse.json(out);
    }
    const sig = existing.data
      ? await admin.from("room_signals").update(row).eq("id", existing.data.id).select("id").single()
      : await admin.from("room_signals").insert(row).select("id").single();
    if (sig.error) {
      console.error("rooms ingest: signal save failed:", sig.error.message);
      return NextResponse.json({ error: "database error" }, { status: 503 });
    }
    out.signalId = sig.data.id;
    out.linkedLead = !!lead.data;
  }

  if (parsed.kind === "update" && parsed.update) {
    const u = parsed.update;
    let signal: { id: number; tp_reached: number; symbol?: string | null; side?: string | null; take_profits?: number[] | null; entry_low?: number | null; entry_high?: number | null; stop_loss?: number | null } | null = null;
    let viaReply = false;
    if (replyTo !== null) {
      const target = await admin.from("room_messages").select("id").eq("dest_message_id", replyTo).maybeSingle();
      if (target.data) {
        const s = await admin.from("room_signals").select("id, tp_reached, symbol, side, take_profits, entry_low, entry_high, stop_loss").eq("message_id", target.data.id).maybeSingle();
        if (s.data) { signal = s.data; viaReply = true; }
      }
    }
    if (!signal) {
      // senza risposta (o risposta a un messaggio che non e' un segnale): l'ultimo segnale aperto dello stesso canale, e dello stesso strumento se lo dice
      const since = new Date(when.getTime() - FALLBACK_WINDOW_MS).toISOString();
      let q = admin.from("room_signals").select("id, tp_reached, symbol, side, take_profits, room_messages!room_signals_message_id_fkey!inner(source_title)").in("status", ["open", "tp", "breakeven"]).gte("opened_at", since).lte("opened_at", when.toISOString()).eq("room_messages.source_title", source);
      if (parsed.symbol) q = q.eq("symbol", parsed.symbol);
      const s = await q.order("opened_at", { ascending: false }).limit(1).maybeSingle();
      if (s.data) signal = { id: s.data.id as number, tp_reached: s.data.tp_reached as number, symbol: s.data.symbol as string | null, side: s.data.side as string | null, take_profits: s.data.take_profits as number[] | null };
    }
    // Il trader non sempre scrive i pips ("TP1 hit"): se l'aggiornamento risponde a un segnale li calcoliamo dai prezzi del segnale.
    // (Solo per le risposte: un aggiornamento attaccato per approssimazione potrebbe riguardare un altro trade.)
    const hasStated = u.pips !== null || u.prices.some((p) => p.pips !== null);
    if (viaReply && signal && !hasStated) {
      const d = derivePips({ symbol: signal.symbol ?? null, entryLow: signal.entry_low ?? null, entryHigh: signal.entry_high ?? null, stopLoss: signal.stop_loss ?? null, takeProfits: signal.take_profits ?? null }, { type: u.type, tpIndexes: u.tpIndexes, r: u.r });
      if (d !== null) {
        u.pips = d;
        await admin.from("room_messages").update({ parsed }).eq("id", messageId); // il registro e le notifiche leggono i pips da qui
      }
    }
    const row = { message_id: messageId, signal_id: signal?.id ?? null, update_type: u.type, tp_indexes: u.tpIndexes, pips: u.pips, prices: u.prices, partial: u.partial, manual: u.manual, at_entry: u.atEntry, also_breakeven: u.alsoBreakeven, late: u.late, is_test: isTest };
    let upd = await admin.from("room_updates").upsert(row, { onConflict: "message_id" });
    // se il database non conosce ancora il tipo "be_hit" (vincolo vecchio) lo salviamo come chiusura all'entrata: il sito la mostra uguale
    if (upd.error && u.type === "be_hit") upd = await admin.from("room_updates").upsert({ ...row, update_type: "close", at_entry: true }, { onConflict: "message_id" });
    if (upd.error && u.type === "cancel") upd = await admin.from("room_updates").upsert({ ...row, update_type: "close" }, { onConflict: "message_id" }); // vincolo vecchio: salvato come chiusura
    if (upd.error) {
      console.error("rooms ingest: update save failed:", upd.error.message);
      return NextResponse.json({ error: "database error" }, { status: 503 });
    }
    if (signal && !u.late) {
      const st = statusAfter(parsed, signal.tp_reached);
      const done = await admin.from("room_signals").update({ status: st.status, tp_reached: st.tpReached, last_update_at: when.toISOString() }).eq("id", signal.id);
      if (done.error && st.status === "cancelled") await admin.from("room_signals").update({ status: "closed", last_update_at: when.toISOString() }).eq("id", signal.id); // vincolo vecchio
    }
    out.signalId = signal?.id ?? null;
    out.linked = !!signal;
    if (signal) pushCtx = { symbol: signal.symbol ?? null, side: signal.side ?? null, tpCount: signal.take_profits?.length ?? null };
  }

  // Notifica push: solo per un messaggio nuovo (non per modifiche o rinvii), non di prova, recente (la scaletta di recupero del copier
  // rimanda anche messaggi vecchi: quelli non devono far suonare i telefoni) e che non sia un aggiornamento tardivo.
  const fresh = Date.now() - when.getTime() < 10 * 60 * 1000;
  const wanted = ["lead", "signal", "update"].includes(parsed.kind);
  const reason = !room ? "nessuna sala" : !wanted ? "non e' un avviso, segnale o aggiornamento" : parsed.update?.late ? "aggiornamento tardivo" : !isNew ? "messaggio gia' ricevuto" : isTest ? "messaggio di prova" : !fresh ? "messaggio vecchio (oltre 10 minuti)" : null;
  const payload = room && wanted ? { messageId, room, kind: parsed.kind, text, parsed, ctx: pushCtx } : null;
  if (payload && !reason) {
    after(() => notifyRoom(payload));
    out.push = "scheduled";
  } else if (payload && isTest && req.nextUrl.searchParams.get("push") === "1") {
    // prova del collegamento push con la chiave delle sale: il messaggio di prova resta nascosto, la notifica parte davvero e l'esito torna qui
    out.push = await notifyRoom(payload);
  } else {
    out.push = `non inviata: ${reason ?? "nessuna sala"}`;
  }
  return NextResponse.json(out);
}

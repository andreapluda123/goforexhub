import { NextRequest, NextResponse } from "next/server";
import { hasValidKey } from "@/lib/apiKeys";
import { createAdminClient } from "@/lib/supabase/public";
import { sendTelegramMessage } from "@/lib/telegram";
import { parseSetup, setupMessage } from "@/lib/eaSignals";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_PER_DAY = Number(process.env.SIGNALS_MAX_PER_DAY ?? 1); // un solo setup gratuito al giorno (assaggio): il primo che compare

// Riceve un setup dall'EA (MetaTrader dell'utente), lo salva e lo pubblica su Telegram. Solo XAUUSD.
//   POST  Authorization: Bearer <SIGNALS_EA_API_KEY>
//   { "ref": "id posizione", "symbol": "XAUUSD", "side": "buy"|"sell", "entry": 4150.2, "sl": 4139.3, "tp": 4182.9 }
//   ?dry=1  valida e restituisce il messaggio senza salvare né inviare nulla.
// Idempotente su "ref" (un EA che rimanda lo stesso setup non crea doppioni). Si salva PRIMA di inviare: meglio
// perdere un messaggio che mandarlo due volte. Tetto giornaliero SIGNALS_MAX_PER_DAY (default 1: solo il primo setup del giorno).
export async function POST(req: NextRequest) {
  if (!hasValidKey(req, ["SIGNALS_EA_API_KEY"])) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = parseSetup(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const s = parsed.v;
  const text = setupMessage(s);
  if (req.nextUrl.searchParams.get("dry") === "1") return NextResponse.json({ dry: true, message: text });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.SIGNALS_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });
  if (process.env.SIGNALS_ENABLED === "0") return NextResponse.json({ sent: false, disabled: true });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  const existing = await admin.from("ea_signals").select("id, published").eq("ref", s.ref).maybeSingle();
  if (existing.error) return NextResponse.json({ error: "database error" }, { status: 503 });
  let id = existing.data?.id as string | undefined;
  if (existing.data?.published) return NextResponse.json({ sent: false, duplicate: true });

  if (!id) {
    const start = new Date(); start.setUTCHours(0, 0, 0, 0);
    const today = await admin.from("ea_signals").select("id", { count: "exact", head: true }).eq("published", true).gte("opened_at", start.toISOString());
    if (today.error) return NextResponse.json({ error: "database error" }, { status: 503 });
    if ((today.count ?? 0) >= MAX_PER_DAY) return NextResponse.json({ sent: false, skipped: "daily_cap" });
    const ins = await admin.from("ea_signals").insert({ ref: s.ref, symbol: "XAUUSD", side: s.side, entry: s.entry, sl: s.sl, tp: s.tp }).select("id").single();
    if (ins.error) return NextResponse.json({ error: "database error" }, { status: 503 });
    id = ins.data.id;
  }

  try {
    await sendTelegramMessage(token, chatId, text);
  } catch (e) {
    console.error("signals ingest: telegram failed:", e);
    return NextResponse.json({ sent: false, error: "telegram failed" }, { status: 502 }); // l'EA puo' riprovare: il ref e' gia' salvato
  }
  await admin.from("ea_signals").update({ published: true }).eq("id", id);
  return NextResponse.json({ sent: true });
}

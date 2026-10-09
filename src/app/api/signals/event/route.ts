import { NextRequest, NextResponse } from "next/server";
import { hasValidKey } from "@/lib/apiKeys";
import { createAdminClient } from "@/lib/supabase/public";
import { sendTelegramMessage } from "@/lib/telegram";
import { parseEvent, outcomeOf } from "@/lib/eaSignals";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Esito di un setup gia' pubblicato: l'EA lo comunica quando la posizione si chiude.
//   POST  Authorization: Bearer <SIGNALS_EA_API_KEY>
//   { "ref": "id posizione", "event": "tp" | "sl" | "closed", "price": 4170.5 }   (price solo per "closed")
// Salva l'esito (R e pips) e manda su Telegram "TP preso + x pips" / "Stop loss preso - x pips". Idempotente.
export async function POST(req: NextRequest) {
  if (!hasValidKey(req, ["SIGNALS_EA_API_KEY"])) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = parseEvent(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const e = parsed.v;

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.SIGNALS_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  const row = await admin.from("ea_signals").select("id, side, entry, sl, tp, status, published").eq("ref", e.ref).maybeSingle();
  if (row.error) return NextResponse.json({ error: "database error" }, { status: 503 });
  if (!row.data || !row.data.published) return NextResponse.json({ sent: false, unknown: true }); // setup non pubblicato: nessun messaggio di esito
  if (row.data.status !== "open") return NextResponse.json({ sent: false, duplicate: true });

  const o = outcomeOf({ ref: e.ref, side: row.data.side, entry: row.data.entry, sl: row.data.sl, tp: row.data.tp }, e);
  const upd = await admin.from("ea_signals").update({ status: e.event, closed_at: new Date().toISOString(), exit_price: o.exit, result_r: o.r, result_pips: o.pips }).eq("id", row.data.id).eq("status", "open");
  if (upd.error) return NextResponse.json({ error: "database error" }, { status: 503 });
  try {
    await sendTelegramMessage(token, chatId, o.text);
  } catch (err) {
    console.error("signals event: telegram failed:", err);
    return NextResponse.json({ sent: false, error: "telegram failed" }, { status: 502 });
  }
  return NextResponse.json({ sent: true, r: o.r, pips: o.pips });
}

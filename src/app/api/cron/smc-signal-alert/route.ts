import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { getXauH4, marketClosed } from "@/lib/smc/data";
import { sendTelegramMessage } from "@/lib/telegram";
import { buildSignalCard } from "@/lib/smc/telegramSignal";
import { setupKey, getSignalState, saveSignalState } from "@/lib/smc/signalState";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const STATE_ID = "XAUUSD_H4";

// Controllo frequente (chiamato ogni 30 min da un cron ESTERNO, non da Vercel Cron — vedi nota
// nella conversazione: il piano Hobby non supporta cron interne più che giornaliere).
// Manda un segnale compatto SOLO in due casi, per non ripetere lo stesso setup ogni 30 minuti:
//   1. Appare un setup nuovo/diverso dall'ultimo segnalato.
//   2. Il prezzo raggiunge la zona di un setup già segnalato (l'ordine limite scatterebbe ora).
// In tutti gli altri casi (stesso setup, entry già notificata, o nessun setup) non manda nulla.
//   Authorization: Bearer $CRON_SECRET (stesso schema delle altre cron)
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });

  if (marketClosed()) return NextResponse.json({ sent: false, closed: true });

  const candles = await getXauH4();
  if (!candles) return NextResponse.json({ error: "data unavailable" }, { status: 502 });
  const last = candles[candles.length - 1];
  if (Date.now() - last.t > 8 * 3600 * 1000) return NextResponse.json({ error: "stale data" }, { status: 502 });

  const result = analyze(candles);
  if ("error" in result || result.atr < 2) return NextResponse.json({ sent: false, noSetup: true });

  const key = setupKey(result);
  const state = await getSignalState(STATE_ID);
  const priceInZone = result.plan.type === "market";

  if (!state || state.setup_key !== key) {
    // Setup nuovo (o diverso dall'ultimo segnalato): notifica subito.
    await sendTelegramMessage(token, chatId, buildSignalCard(result, "🔔 Nuovo setup individuato"));
    await saveSignalState(STATE_ID, { setup_key: key, entry_notified: priceInZone });
    return NextResponse.json({ sent: true, reason: "new_setup" });
  }

  if (!state.entry_notified && priceInZone) {
    // Stesso setup di prima, ma il prezzo è appena entrato nella zona: l'ordine scatterebbe ora.
    await sendTelegramMessage(token, chatId, buildSignalCard(result, "🎯 Prezzo in zona — ordine attivo"));
    await saveSignalState(STATE_ID, { setup_key: key, entry_notified: true });
    return NextResponse.json({ sent: true, reason: "entry_reached" });
  }

  return NextResponse.json({ sent: false, reason: "already_notified" });
}

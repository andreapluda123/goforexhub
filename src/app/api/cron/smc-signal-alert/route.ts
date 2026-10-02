import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { getXauH1, getXauH4, marketClosed } from "@/lib/smc/data";
import { sendTelegramMessage } from "@/lib/telegram";
import { buildSignalCard, buildOutcomeMessage, levelsFromResult } from "@/lib/smc/telegramSignal";
import { setupKey, orderTypeOf, getSignalState, saveSignalState, type SignalState } from "@/lib/smc/signalState";
import { advanceTrade } from "@/lib/smc/tradeTracker";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const STATE_ID = "XAUUSD_H4";
const HOUR = 3600 * 1000;

// "2026-09-30 18:00 UTC" -> ms
function parseValidUntil(s: string): number | null {
  const t = Date.parse(s.replace(" UTC", "Z").replace(" ", "T"));
  return Number.isFinite(t) ? t : null;
}

// Controllo frequente (chiamato ogni 30 min da un cron ESTERNO, non da Vercel Cron: il piano
// Hobby non supporta cron interne più che giornaliere). Due fasi:
//   1. Se c'è un trade segnalato ancora aperto, lo segue con le candele H1 e comunica: entry
//      eseguito, TP1 preso (+pips), TP2 preso (+pips), stop loss preso (-pips) o ordine scaduto.
//   2. Se non c'è nessun trade aperto, cerca un setup nuovo (H4) e manda la card del segnale.
// Lo stesso setup non viene mai rimandato (la chiave resta nello stato anche a trade chiuso).
//   Authorization: Bearer $CRON_SECRET (stesso schema delle altre cron)
//   ?dry=1  fa tutto (legge lo stato, analizza, prepara i messaggi) ma NON invia nulla a Telegram e
//           NON tocca lo stato reale: scrive solo una riga di prova (id XAUUSD_H4_TEST) per
//           verificare che la tabella accetti le scritture.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });

  if (marketClosed()) return NextResponse.json({ sent: false, closed: true });

  const dry = req.nextUrl.searchParams.get("dry") === "1";

  try {
    const now = Date.now();
    const state = await getSignalState(STATE_ID);

    // ---- Fase 1: trade aperto ----
    if (state && state.phase !== "closed") {
      const h1 = await getXauH1();
      if (!h1) return NextResponse.json({ error: "data unavailable" }, { status: 502 });
      // Migrazione una tantum: i segnali salvati prima che la chiave portasse il tipo d'ordine
      // (limit|market) e ancora in attesa erano per forza ordini limite.
      const legacy = !/^(limit|market)\|/.test(state.setup_key);
      const current: SignalState = legacy ? { ...state, setup_key: `${state.phase === "pending" ? "limit" : "market"}|${state.setup_key}` } : state;
      const { state: next, events } = advanceTrade(current, h1, now);
      if (dry) return NextResponse.json({ dry: true, tracking: next.phase, orderType: orderTypeOf(next.setup_key), state: next, events, messages: events.map((e) => buildOutcomeMessage(e, next, orderTypeOf(next.setup_key))) });
      if (legacy && !events.length) await saveSignalState(STATE_ID, next);
      if (events.length) {
        // Stato salvato PRIMA dell'invio: se il salvataggio fallisce non parte nulla (niente doppioni).
        await saveSignalState(STATE_ID, next);
        for (const e of events) await sendTelegramMessage(token, chatId, buildOutcomeMessage(e, next, orderTypeOf(next.setup_key)));
      }
      return NextResponse.json({ sent: events.length > 0, tracking: next.phase, events });
    }

    // ---- Fase 2: nessun trade aperto, cerca un setup nuovo ----
    const candles = await getXauH4();
    if (!candles) return NextResponse.json({ error: "data unavailable" }, { status: 502 });
    const last = candles[candles.length - 1];
    if (now - last.t > 8 * HOUR) return NextResponse.json({ error: "stale data" }, { status: 502 });

    const result = analyze(candles);
    if ("error" in result || result.atr < 2) return NextResponse.json({ sent: false, noSetup: true });

    const key = setupKey(result);
    if (state && state.setup_key === key) return NextResponse.json({ sent: false, reason: "already_notified" });

    const levels = levelsFromResult(result);
    const active = result.plan.type === "market"; // prezzo già nella zona: entry eseguito subito
    const fresh: SignalState = {
      setup_key: key,
      ...levels,
      phase: active ? "active" : "pending",
      tp1_hit: false,
      // Candela H1 corrente: si salta (non si sa cosa è successo prima dell'ingresso), il controllo parte dalla successiva.
      activated_at: active ? now - (now % HOUR) : null,
      sent_at: now,
      valid_until: parseValidUntil(result.plan.validUntil),
    };
    const card = buildSignalCard(levels, result.plan.type, active ? "🎯 Setup attivo — ingresso a mercato" : "🔔 Nuovo setup individuato");
    if (dry) {
      await saveSignalState(`${STATE_ID}_TEST`, { ...fresh, phase: "closed" });
      return NextResponse.json({ dry: true, wouldSend: card, phase: fresh.phase, state: fresh });
    }
    // Stato salvato PRIMA dell'invio: meglio perdere un segnale che rimandarlo ogni 30 minuti.
    await saveSignalState(STATE_ID, fresh);
    await sendTelegramMessage(token, chatId, card);
    return NextResponse.json({ sent: true, reason: "new_setup", phase: fresh.phase });
  } catch (e) {
    console.error("smc-signal-alert failed:", e);
    return NextResponse.json({ sent: false, error: e instanceof Error ? e.message : "error" }, { status: 503 });
  }
}

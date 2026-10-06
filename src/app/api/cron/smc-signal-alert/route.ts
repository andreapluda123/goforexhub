import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { getCandles } from "@/lib/smc/data";
import { ALL_SYMBOLS, SYMBOLS, isClosed, parseSymbol, scheduledSymbols, type SmcSymbol } from "@/lib/smc/symbols";
import { sendTelegramMessage } from "@/lib/telegram";
import { buildSignalCard, buildOutcomeMessage, levelsFromResult } from "@/lib/smc/telegramSignal";
import { setupKey, orderTypeOf, getSignalState, saveSignalState, type SignalState } from "@/lib/smc/signalState";
import { advanceTrade } from "@/lib/smc/tradeTracker";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Un trade alla volta PER STRUMENTO. L'id dello stato resta "XAUUSD_H4" per l'oro (compatibile con i segnali già salvati).
const stateId = (sym: SmcSymbol) => `${sym.id}_H4`;
const HOUR = 3600 * 1000;

// Si inviano solo setup con almeno 4 conferme su 6: sotto soglia non si scrive nulla
// e il setup viene rivalutato al controllo successivo (se le conferme salgono, parte).
const MIN_SCORE = 4;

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
// Strumenti: vedi SCHEDULE in symbols.ts (lun-ven oro, nel weekend Bitcoin). Un trade già aperto viene
// seguito fino alla chiusura anche se lo strumento esce dalla programmazione (es. BTC aperto di domenica sera).
//   Authorization: Bearer $CRON_SECRET (stesso schema delle altre cron)
//   ?symbol=XAUUSD|BTCUSD|GBPUSD  limita il controllo a uno strumento (test)
//   ?dry=1  fa tutto (legge lo stato, analizza, prepara i messaggi) ma NON invia nulla a Telegram e
//           NON tocca lo stato reale: scrive solo una riga di prova (id <SIMBOLO>_H4_TEST) per
//           verificare che la tabella accetti le scritture.
async function processSymbol(sym: SmcSymbol, scheduled: boolean, o: { dry: boolean; token: string; chatId: string; now: number }): Promise<Record<string, unknown>> {
  const { dry, token, chatId, now } = o;
  const id = stateId(sym);
  const res = (r: Record<string, unknown>) => ({ symbol: sym.id, ...r });
  if (isClosed(sym)) return res({ sent: false, closed: true });

  const state = await getSignalState(id);

  // ---- Fase 1: trade aperto ----
  if (state && state.phase !== "closed") {
    const h1 = await getCandles(sym.id, "1h");
    if (!h1) return res({ error: "data unavailable" });
    // Migrazione una tantum: i segnali salvati prima che la chiave portasse il tipo d'ordine
    // (limit|market) e ancora in attesa erano per forza ordini limite.
    const legacy = !/^(limit|market)\|/.test(state.setup_key);
    const current: SignalState = legacy ? { ...state, setup_key: `${state.phase === "pending" ? "limit" : "market"}|${state.setup_key}` } : state;
    const { state: next, events } = advanceTrade(current, h1, now);
    const type = orderTypeOf(next.setup_key);
    if (dry) return res({ dry: true, tracking: next.phase, orderType: type, state: next, events, messages: events.map((e) => buildOutcomeMessage(e, next, type, sym)) });
    if (legacy && !events.length) await saveSignalState(id, next);
    if (events.length) {
      // Stato salvato PRIMA dell'invio: se il salvataggio fallisce non parte nulla (niente doppioni).
      await saveSignalState(id, next);
      for (const e of events) await sendTelegramMessage(token, chatId, buildOutcomeMessage(e, next, type, sym));
    }
    return res({ sent: events.length > 0, tracking: next.phase, events });
  }

  // Strumento non in programmazione e nessun trade da seguire: niente da fare (e nessuna chiamata dati).
  if (!scheduled) return res({ sent: false, skipped: "not scheduled" });

  // ---- Fase 2: nessun trade aperto, cerca un setup nuovo ----
  const candles = await getCandles(sym.id, "4h");
  if (!candles) return res({ error: "data unavailable" });
  const last = candles[candles.length - 1];
  if (now - last.t > 8 * HOUR) return res({ error: "stale data" });

  const result = analyze(candles);
  if ("error" in result || result.atr < sym.minAtr) return res({ sent: false, noSetup: true });

  if (result.score < MIN_SCORE) return res({ sent: false, noSetup: true, reason: "low_quality", score: result.score, min: MIN_SCORE });

  const key = setupKey(result, sym.keyDecimals);
  if (state && state.setup_key === key) return res({ sent: false, reason: "already_notified" });

  const levels = levelsFromResult(result, sym);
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
  const card = buildSignalCard(levels, result.plan.type, sym);
  if (dry) {
    await saveSignalState(`${id}_TEST`, { ...fresh, phase: "closed" });
    return res({ dry: true, score: result.score, wouldSend: card, phase: fresh.phase, state: fresh });
  }
  // Stato salvato PRIMA dell'invio: meglio perdere un segnale che rimandarlo ogni 30 minuti.
  await saveSignalState(id, fresh);
  await sendTelegramMessage(token, chatId, card);
  return res({ sent: true, reason: "new_setup", phase: fresh.phase });
}

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });

  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const now = Date.now();

  // Invio dei segnali su Telegram DISATTIVATO (decisione del 2026-10-06): le cron sono state tolte da vercel.json e
  // questo interruttore impedisce l'invio anche chiamando l'endpoint a mano. Il test "dry" resta disponibile.
  // Per riattivare: rimettere le cron e impostare SMC_SIGNALS_ENABLED=1.
  if (!dry && process.env.SMC_SIGNALS_ENABLED !== "1") return NextResponse.json({ sent: false, disabled: true });

  const symParam = req.nextUrl.searchParams.get("symbol");
  const only = symParam ? parseSymbol(symParam) : null;
  if (symParam && !only) return NextResponse.json({ error: `symbol must be one of ${ALL_SYMBOLS.join(", ")}` }, { status: 400 });

  const scheduled = new Set(only ? [only.id] : scheduledSymbols(new Date(now)).map((s) => s.id));
  const targets = only ? [only] : ALL_SYMBOLS.map((id) => SYMBOLS[id]);

  const results: Record<string, unknown>[] = [];
  for (const sym of targets) {
    try {
      results.push(await processSymbol(sym, scheduled.has(sym.id), { dry, token, chatId, now }));
    } catch (e) {
      console.error(`smc-signal-alert ${sym.id} failed:`, e);
      results.push({ symbol: sym.id, sent: false, error: e instanceof Error ? e.message : "error" });
    }
  }
  const failed = results.some((r) => r.error);
  return NextResponse.json({ sent: results.some((r) => r.sent === true), results }, { status: failed ? 503 : 200 });
}

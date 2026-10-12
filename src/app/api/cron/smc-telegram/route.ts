import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { describe } from "@/lib/smc/describe";
import { getCandles, type Interval } from "@/lib/smc/data";
import { SCHEDULE, SYMBOLS, isClosed, parseSymbol, scheduledSymbols, type SmcSymbol } from "@/lib/smc/symbols";
import type { Timeframe } from "@/lib/smc/engine";
import { renderSmcChartPng } from "@/lib/smc/chartImage";
import { sendTelegramPhoto } from "@/lib/telegram";
import { buildFallbackCaption, escapeHtml } from "@/lib/smc/telegramReport";
import { volumeProfile } from "@/lib/smc/volumeProfile";
import { confluenceBlock } from "@/lib/smc/confluence";
import { generateNarrative, type AnalysisKind } from "@/lib/smc/telegramNarrative";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DISCLAIMER = "\n\n📌 Contenuto educativo generato con l'ausilio di regole automatiche, non è consulenza finanziaria.";

// Tre analisi, stessa pipeline (motore SMC -> testo naturale via Gemini -> grafico -> UN solo messaggio):
//   daily   ogni giorno, candele H4
//   weekly  il lunedi', candele giornaliere (D1)
//   monthly il primo giorno lavorativo del mese, candele settimanali (W1)
// Se non c'è un'analisi (mercato chiuso, nessun setup, dati non disponibili, volatilità anomala)
// NON pubblica nulla nel canale.
//   Authorization: Bearer $CRON_SECRET (stesso schema del cron degli articoli)
//   ?kind=daily|weekly|monthly   (default daily)
//   ?symbol=XAUUSD|BTCUSD|GBPUSD  forza uno strumento. Di default: la daily segue la programmazione di
//             symbols.ts (lun-ven oro, nel weekend Bitcoin); weekly e monthly usano gli strumenti dei giorni feriali.
//   ?dry=1    calcola tutto (compreso il rendering del grafico e il testo via Gemini) ma non invia nulla
//   ?png=1    restituisce solo il PNG del grafico, per controllo visivo in sviluppo
//   ?force=1  solo insieme a dry/png: salta i controlli di calendario e di mercato chiuso, per provare
//             weekly/monthly in un giorno qualsiasi
const KINDS: Record<AnalysisKind, { interval: Interval; tf: Timeframe; maxAgeMs: number }> = {
  daily: { interval: "4h", tf: "H4", maxAgeMs: 8 * 3600 * 1000 },
  weekly: { interval: "1day", tf: "D1", maxAgeMs: 4 * 86400 * 1000 },
  monthly: { interval: "1week", tf: "W1", maxAgeMs: 14 * 86400 * 1000 },
};

// Primo giorno lavorativo (lun-ven, UTC) del mese: il 1 se è lun-ven, altrimenti il primo lunedi' (2 o 3).
function isFirstBusinessDay(now: Date): boolean {
  const d = now.getUTCDate();
  const dow = now.getUTCDay();
  return (d === 1 && dow >= 1 && dow <= 5) || ((d === 2 || d === 3) && dow === 1);
}

// Analisi di UN simbolo: restituisce l'esito da mettere nella risposta. Se non c'è nulla da pubblicare
// (mercato chiuso, nessun setup, dati non aggiornati, volatilità anomala) non invia niente.
async function runOne(sym: SmcSymbol, kind: AnalysisKind, o: { dry: boolean; png: boolean; force: boolean; token: string; chatId: string }): Promise<{ result: Record<string, unknown>; png?: Buffer }> {
  const cfg = KINDS[kind];
  const out = (r: Record<string, unknown>) => ({ result: { symbol: sym.id, ...r } });

  if (!o.force && isClosed(sym)) return out({ sent: false, closed: true });

  const candles = await getCandles(sym.id, cfg.interval);
  if (!candles) return out({ error: "data unavailable" });
  const last = candles[candles.length - 1];
  if (Date.now() - last.t > cfg.maxAgeMs) return out({ error: "stale data" }); // dati non aggiornati

  const result = analyze(candles, cfg.tf);
  // Nessuna idea fresca, dati insufficienti o volatilità anomala (festività, dati piatti): niente analisi, niente post.
  if ("error" in result) return out({ sent: false, noSetup: result.error === "no fresh setup" });
  if (result.atr < sym.minAtr) return out({ sent: false, closed: true });

  // Profilo di volume (POC): dato esterno, se non c'e' l'analisi esce lo stesso, senza quella confluenza.
  result.volumeProfile = await volumeProfile(sym, kind, candles, result.atr).catch(() => null);

  const d = describe(result, "it", cfg.tf, sym);
  const block = escapeHtml(confluenceBlock(result, sym));
  // Il caption di Telegram ha un tetto di 1024 caratteri: il testo naturale usa quello che resta dopo blocco e disclaimer.
  const budget = Math.max(300, 1024 - block.length - DISCLAIMER.length - 4 - 60);

  let narrative: string;
  let usedFallback = false;
  try {
    narrative = escapeHtml(await generateNarrative(result, d, kind, sym, budget));
  } catch {
    // Gemini non disponibile (quota, timeout, chiave assente): meglio un post tecnico che nessun post.
    narrative = buildFallbackCaption(d);
    usedFallback = true;
  }
  const caption = `${narrative}\n\n${block}${DISCLAIMER}`;

  // Solo per controllo visivo del grafico durante lo sviluppo: mai usato dalla cron reale.
  if (o.png) return { result: { symbol: sym.id }, png: await renderSmcChartPng(result, cfg.tf, sym) };

  if (o.dry) return out({ sent: false, dry: true, kind, caption, usedFallback, result });

  const img = await renderSmcChartPng(result, cfg.tf, sym);
  await sendTelegramPhoto(o.token, o.chatId, img, caption);
  return out({ sent: true, kind, usedFallback, generatedAt: new Date().toISOString() });
}

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });

  const sp = req.nextUrl.searchParams;
  const kindParam = sp.get("kind") ?? "daily";
  if (!(kindParam in KINDS)) return NextResponse.json({ error: "kind must be daily, weekly or monthly" }, { status: 400 });
  const kind = kindParam as AnalysisKind;
  const dry = sp.get("dry") === "1";
  const png = sp.get("png") === "1";
  const force = sp.get("force") === "1" && (dry || png);
  const now = new Date();

  if (!force) {
    if (kind === "weekly" && now.getUTCDay() !== 1) return NextResponse.json({ sent: false, skipped: "weekly runs on Mondays" });
    if (kind === "monthly" && !isFirstBusinessDay(now)) return NextResponse.json({ sent: false, skipped: "monthly runs on the first business day" });
  }

  let symbols: SmcSymbol[];
  const symParam = sp.get("symbol");
  if (symParam) {
    const one = parseSymbol(symParam);
    if (!one) return NextResponse.json({ error: `symbol must be one of ${Object.keys(SYMBOLS).join(", ")}` }, { status: 400 });
    symbols = [one];
  } else {
    symbols = kind === "daily" ? scheduledSymbols(now) : SCHEDULE.weekdays.map((id) => SYMBOLS[id]);
  }

  const results: Record<string, unknown>[] = [];
  for (const sym of symbols) {
    try {
      const r = await runOne(sym, kind, { dry, png, force, token, chatId });
      if (r.png) {
        // Stesso quirk di tipi Buffer/BodyInit visto in telegram.ts: a runtime funziona senza problemi.
        return new NextResponse(r.png as unknown as BodyInit, { headers: { "Content-Type": "image/png" } });
      }
      results.push(r.result);
    } catch (e) {
      console.error(`smc-telegram ${sym.id} failed:`, e);
      results.push({ symbol: sym.id, sent: false, error: e instanceof Error ? e.message : "error" });
    }
  }
  return NextResponse.json(results.length === 1 ? results[0] : { results });
}

import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { describe } from "@/lib/smc/describe";
import { getXauH4, getXauD1, getXauW1, marketClosed } from "@/lib/smc/data";
import type { Timeframe } from "@/lib/smc/engine";
import { renderSmcChartPng } from "@/lib/smc/chartImage";
import { sendTelegramPhoto } from "@/lib/telegram";
import { buildFallbackCaption, escapeHtml } from "@/lib/smc/telegramReport";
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
//   ?dry=1    calcola tutto (compreso il rendering del grafico e il testo via Gemini) ma non invia nulla
//   ?png=1    restituisce solo il PNG del grafico, per controllo visivo in sviluppo
//   ?force=1  solo insieme a dry/png: salta i controlli di calendario e di mercato chiuso, per provare
//             weekly/monthly in un giorno qualsiasi
const KINDS: Record<AnalysisKind, { fetch: typeof getXauH4; tf: Timeframe; maxAgeMs: number }> = {
  daily: { fetch: getXauH4, tf: "H4", maxAgeMs: 8 * 3600 * 1000 },
  weekly: { fetch: getXauD1, tf: "D1", maxAgeMs: 4 * 86400 * 1000 },
  monthly: { fetch: getXauW1, tf: "W1", maxAgeMs: 14 * 86400 * 1000 },
};

// Primo giorno lavorativo (lun-ven, UTC) del mese: il 1 se è lun-ven, altrimenti il primo lunedi' (2 o 3).
function isFirstBusinessDay(now: Date): boolean {
  const d = now.getUTCDate();
  const dow = now.getUTCDay();
  return (d === 1 && dow >= 1 && dow <= 5) || ((d === 2 || d === 3) && dow === 1);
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
  const cfg = KINDS[kind];
  const dry = sp.get("dry") === "1";
  const png = sp.get("png") === "1";
  const force = sp.get("force") === "1" && (dry || png);
  const now = new Date();

  if (!force) {
    if (kind === "weekly" && now.getUTCDay() !== 1) return NextResponse.json({ sent: false, skipped: "weekly runs on Mondays" });
    if (kind === "monthly" && !isFirstBusinessDay(now)) return NextResponse.json({ sent: false, skipped: "monthly runs on the first business day" });
    if (marketClosed()) return NextResponse.json({ sent: false, closed: true });
  }

  const candles = await cfg.fetch();
  if (!candles) return NextResponse.json({ error: "data unavailable" }, { status: 502 });
  const last = candles[candles.length - 1];
  if (Date.now() - last.t > cfg.maxAgeMs) return NextResponse.json({ error: "stale data" }, { status: 502 }); // dati non aggiornati

  const result = analyze(candles, cfg.tf);
  // Nessuna idea fresca, dati insufficienti o volatilità anomala (festività, dati piatti): niente analisi, niente post.
  if ("error" in result) return NextResponse.json({ sent: false, noSetup: result.error === "no fresh setup" });
  if (result.atr < 2) return NextResponse.json({ sent: false, closed: true });

  const d = describe(result, "it", cfg.tf);

  let narrative: string;
  let usedFallback = false;
  try {
    narrative = escapeHtml(await generateNarrative(result, d, kind));
  } catch {
    // Gemini non disponibile (quota, timeout, chiave assente): meglio un post tecnico che nessun post.
    narrative = buildFallbackCaption(d);
    usedFallback = true;
  }
  const caption = narrative + DISCLAIMER;

  // Solo per controllo visivo del grafico durante lo sviluppo: mai usato dalla cron reale.
  if (png) {
    const img = await renderSmcChartPng(result, cfg.tf);
    // Stesso quirk di tipi Buffer/BodyInit visto in telegram.ts: a runtime funziona senza problemi.
    return new NextResponse(img as unknown as BodyInit, { headers: { "Content-Type": "image/png" } });
  }

  if (dry) return NextResponse.json({ sent: false, dry: true, kind, caption, usedFallback, result });

  const img = await renderSmcChartPng(result, cfg.tf);
  await sendTelegramPhoto(token, chatId, img, caption);

  return NextResponse.json({ sent: true, kind, usedFallback, generatedAt: new Date().toISOString() });
}

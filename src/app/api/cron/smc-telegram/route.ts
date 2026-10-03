import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { describe } from "@/lib/smc/describe";
import { getXauH4, marketClosed } from "@/lib/smc/data";
import { renderSmcChartPng } from "@/lib/smc/chartImage";
import { sendTelegramPhoto } from "@/lib/telegram";
import { buildFallbackCaption, escapeHtml } from "@/lib/smc/telegramReport";
import { generateNarrative } from "@/lib/smc/telegramNarrative";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DISCLAIMER = "\n\n📌 Contenuto educativo generato con l'ausilio di regole automatiche, non è consulenza finanziaria.";

// Cron giornaliera: analisi SMC XAUUSD H4 con grafico, postata nella community Telegram in UN
// solo messaggio (foto + testo naturale come caption). Se non c'è un'analisi (mercato chiuso,
// nessun setup, dati non disponibili, volatilità anomala) NON pubblica nulla nel canale.
//   Authorization: Bearer $CRON_SECRET (stesso schema del cron degli articoli)
//   ?dry=1  calcola tutto (compreso il rendering del grafico e il testo via Gemini) ma non invia nulla
//   ?png=1  restituisce solo il PNG del grafico, per controllo visivo in sviluppo
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "telegram not configured" }, { status: 503 });

  const dry = req.nextUrl.searchParams.get("dry") === "1";

  if (marketClosed()) return NextResponse.json({ sent: false, closed: true });

  const candles = await getXauH4();
  if (!candles) return NextResponse.json({ error: "data unavailable" }, { status: 502 });
  const last = candles[candles.length - 1];
  if (Date.now() - last.t > 8 * 3600 * 1000) return NextResponse.json({ error: "stale data" }, { status: 502 }); // dati non aggiornati

  const result = analyze(candles);
  // Nessuna idea fresca, dati insufficienti o volatilità anomala (festività, dati piatti): niente analisi, niente post.
  if ("error" in result) return NextResponse.json({ sent: false, noSetup: result.error === "no fresh setup" });
  if (result.atr < 2) return NextResponse.json({ sent: false, closed: true });

  const d = describe(result, "it", "H4");

  let narrative: string;
  let usedFallback = false;
  try {
    narrative = escapeHtml(await generateNarrative(result, d));
  } catch {
    // Gemini non disponibile (quota, timeout, chiave assente): meglio un post tecnico che nessun post.
    narrative = buildFallbackCaption(d);
    usedFallback = true;
  }
  const caption = narrative + DISCLAIMER;

  // Solo per controllo visivo del grafico durante lo sviluppo: mai usato dalla cron reale.
  if (req.nextUrl.searchParams.get("png") === "1") {
    const png = await renderSmcChartPng(result);
    // Stesso quirk di tipi Buffer/BodyInit visto in telegram.ts: a runtime funziona senza problemi.
    return new NextResponse(png as unknown as BodyInit, { headers: { "Content-Type": "image/png" } });
  }

  if (dry) return NextResponse.json({ sent: false, dry: true, caption, usedFallback, result });

  const png = await renderSmcChartPng(result);
  await sendTelegramPhoto(token, chatId, png, caption);

  return NextResponse.json({ sent: true, usedFallback, generatedAt: new Date().toISOString() });
}

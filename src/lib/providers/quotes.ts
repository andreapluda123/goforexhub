import { Quote } from "@/types";
import { FALLBACK_QUOTES } from "@/data/fallback";

// TwelveData — piano free (800 richieste/giorno, 8/minuto).
// Registrazione gratuita: https://twelvedata.com/pricing
// Una richiesta costa 7 crediti (uno per coppia): aggiornata ogni 20 minuti pesa al massimo ~500 crediti al giorno,
// lasciando il resto della quota ai segnali SMC su Telegram (che si fermano se la quota finisce).
const PAIRS = ["EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "USD/CAD", "AUD/USD", "XAU/USD"];

interface TwelveDataQuote {
  symbol: string;
  close: string;
  percent_change: string;
  change: string;
}

export async function getLiveQuotes(): Promise<{ quotes: Quote[]; live: boolean }> {
  const apiKey = process.env.TWELVEDATA_API_KEY;

  if (!apiKey) {
    return { quotes: FALLBACK_QUOTES, live: false };
  }

  try {
    const symbols = PAIRS.join(",");
    const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(symbols)}&apikey=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 1200 } });

    if (!res.ok) throw new Error(`TwelveData error: ${res.status}`);

    const raw = await res.json();
    const list: TwelveDataQuote[] = Array.isArray(raw) ? raw : Object.values(raw);

    const quotes: Quote[] = list
      .filter((q) => q && q.symbol && q.close)
      .map((q) => ({
        symbol: q.symbol,
        price: parseFloat(q.close),
        changePct: parseFloat(q.percent_change ?? "0"),
        changeAbs: parseFloat(q.change ?? "0"),
        updatedAt: new Date().toISOString(),
      }));

    return { quotes: quotes.length ? quotes : FALLBACK_QUOTES, live: quotes.length > 0 };
  } catch (err) {
    console.error("getLiveQuotes fallback:", err);
    return { quotes: FALLBACK_QUOTES, live: false };
  }
}

import { Locale } from "@/i18n/config";

export type ProductKey = "confluence-trend-signals";
export const PRODUCT_KEYS: ProductKey[] = ["confluence-trend-signals"];

export const PRODUCT_SLUGS: Record<ProductKey, Record<Locale, string>> = {
  "confluence-trend-signals": { it: "confluence-trend-signals", en: "confluence-trend-signals" },
};

export function findProductKeyBySlug(slug: string): ProductKey | undefined {
  return PRODUCT_KEYS.find((key) => PRODUCT_SLUGS[key].it === slug || PRODUCT_SLUGS[key].en === slug);
}

type ProductCopy = {
  title: string;
  shortTitle: string;
  description: string;
  intro: string[];
  features: string[];
  faq: { q: string; a: string }[];
};

// Prezzo in centesimi, unica fonte di verità (usato sia nel checkout Stripe sia nella pagina prodotto).
export const PRODUCT_PRICE_CENTS: Record<ProductKey, number> = {
  "confluence-trend-signals": 5000,
};
export const PRODUCT_CURRENCY = "eur";

export const PRODUCTS: Record<ProductKey, Record<Locale, ProductCopy>> = {
  "confluence-trend-signals": {
    it: {
      title: "Confluence Trend Signals — indicatore TradingView",
      shortTitle: "Confluence Trend Signals",
      description:
        "Indicatore Pine Script per TradingView: un solo motore Supertrend con filtro di trend su timeframe superiore, filtro volume e livelli di entry/stop/take profit calcolati in automatico. Codice sorgente completo, tuo per sempre.",
      intro: [
        "Confluence Trend Signals segnala i cambi di trend con un unico motore Supertrend nativo di Pine (nessuna reimplementazione approssimativa), filtrato per allineamento con il trend su un timeframe superiore e per volume sopra media.",
        "Ogni segnale disegna in automatico entry, stop loss e tre take profit (1R, 2R, 3R), aggiornati candela per candela finché il trade resta aperto, con una dashboard che mostra trend, stato dei filtri e ATR in tempo reale.",
        "Al pagamento ricevi subito il codice sorgente completo (.pine): lo incolli nel tuo Pine Editor su TradingView e lo applichi a qualsiasi grafico o timeframe.",
      ],
      features: [
        "Un solo motore di segnale (Supertrend nativo), nessuna doppia logica che può contraddirsi",
        "Filtro opzionale di trend su timeframe superiore (EMA 200 configurabile)",
        "Filtro opzionale su volume sopra media",
        "Stop loss calcolato su ATR e swing recente, mai il più stretto tra i due",
        "Tre take profit automatici (1R / 2R / 3R, moltiplicatori configurabili)",
        "Dashboard di stato in tempo reale (trend, filtri, ATR)",
        "Nessun repaint: i segnali si leggono solo a chiusura candela",
        "Alert pronti per bullish e bearish",
      ],
      faq: [
        {
          q: "Come ricevo l'indicatore dopo il pagamento?",
          a: "Subito dopo il pagamento vedi il codice sorgente completo in questa pagina, con un pulsante per copiarlo o scaricarlo. Lo incolli nel Pine Editor di TradingView (Pine Editor > Nuovo script vuoto > incolla > Aggiungi al grafico).",
        },
        {
          q: "Funziona su tutti i mercati e timeframe?",
          a: "Sì, è un indicatore generico: funziona su forex, oro, indici, azioni e crypto, su qualsiasi timeframe. I parametri di default sono pensati per l'intraday, ma sono tutti configurabili.",
        },
        {
          q: "Serve TradingView a pagamento?",
          a: "No, funziona anche con un account TradingView gratuito: basta poterlo incollare nel Pine Editor.",
        },
        {
          q: "È un segnale garantito?",
          a: "No. È uno strumento di analisi tecnica basato su regole oggettive, non una promessa di profitto. Il trading comporta rischi.",
        },
      ],
    },
    en: {
      title: "Confluence Trend Signals — TradingView indicator",
      shortTitle: "Confluence Trend Signals",
      description:
        "Pine Script indicator for TradingView: a single Supertrend engine with higher-timeframe trend filter, volume filter, and automatic entry/stop/take-profit levels. Full source code, yours forever.",
      intro: [
        "Confluence Trend Signals flags trend changes with a single native Pine Supertrend engine (no approximate reimplementation), filtered by alignment with a higher-timeframe trend and above-average volume.",
        "Every signal draws entry, stop loss and three take profits (1R, 2R, 3R) automatically, updated bar by bar while the trade stays open, plus a real-time dashboard showing trend, filter status and ATR.",
        "As soon as you pay you get the full source code (.pine): paste it into your Pine Editor on TradingView and apply it to any chart or timeframe.",
      ],
      features: [
        "Single signal engine (native Supertrend), no dual logic that can contradict itself",
        "Optional higher-timeframe trend filter (configurable EMA 200)",
        "Optional above-average volume filter",
        "Stop loss based on ATR and recent swing, always the wider of the two",
        "Three automatic take profits (1R / 2R / 3R, configurable multipliers)",
        "Real-time status dashboard (trend, filters, ATR)",
        "No repaint: signals only read on bar close",
        "Ready-made bullish and bearish alerts",
      ],
      faq: [
        {
          q: "How do I get the indicator after paying?",
          a: "Right after payment you see the full source code on this page, with a button to copy or download it. Paste it into TradingView's Pine Editor (Pine Editor > New blank script > paste > Add to chart).",
        },
        {
          q: "Does it work on every market and timeframe?",
          a: "Yes, it's a generic indicator: it works on forex, gold, indices, stocks and crypto, on any timeframe. Default parameters are tuned for intraday but fully configurable.",
        },
        {
          q: "Do I need a paid TradingView plan?",
          a: "No, it works with a free TradingView account too — you just need to be able to paste it into the Pine Editor.",
        },
        {
          q: "Is it a guaranteed signal?",
          a: "No. It's a technical-analysis tool based on objective rules, not a promise of profit. Trading involves risk.",
        },
      ],
    },
  },
};

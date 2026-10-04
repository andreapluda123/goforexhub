import { Locale } from "@/i18n/config";

// Contenuti della landing page dell'indicatore (stile "pagina di vendita"): hero con scheda del trade,
// come funziona, cosa ottieni, prezzo, FAQ. Nessun dato di performance: gli esempi sono illustrativi e
// dichiarati tali in pagina (niente risultati, recensioni o scarsità inventati).

export type DemoSignal = {
  side: "SELL" | "BUY";
  market: string;
  tf: string;
  decimals: number;
  entry: number;
  sl: number;
  tps: [number, number, number];
};

// Livelli di esempio costruiti a 1R / 2R / 3R, esattamente come li disegna l'indicatore.
export const DEMO_SIGNALS: DemoSignal[] = [
  { side: "SELL", market: "XAUUSD", tf: "15m", decimals: 2, entry: 4150, sl: 4170, tps: [4130, 4110, 4090] },
  { side: "BUY", market: "XAUUSD", tf: "5m", decimals: 2, entry: 4120, sl: 4108, tps: [4132, 4144, 4156] },
  { side: "BUY", market: "EURUSD", tf: "15m", decimals: 4, entry: 1.085, sl: 1.0825, tps: [1.0875, 1.09, 1.0925] },
];

type Landing = {
  badge: string;
  heroTitle: string;
  heroSub: string;
  demoLabel: string;
  demoNote: string;
  stats: { v: string; l: string }[];
  statsNote: string;
  levels: { sl: string; entry: string; tp: string; rr: string };
  howTitle: string;
  steps: { t: string; d: string }[];
  getTitle: string;
  get: { t: string; d: string }[];
  priceTitle: string;
  priceLine: string;
  priceBullets: string[];
  stickyCta: string;
  faqTitle: string;
  risk: string;
};

export const LANDING: Record<Locale, Landing> = {
  it: {
    badge: "INDICATORE TRADINGVIEW",
    heroTitle: "Segnali BUY/SELL con entry, stop e 3 take profit già sul grafico",
    heroSub: "Rileva i cambi di trend e disegna in automatico entry, stop loss e tre take profit (1R, 2R, 3R) su ogni segnale. Codice sorgente completo, tuo per sempre.",
    demoLabel: "Esempio dei livelli che l'indicatore disegna",
    demoNote: "Esempio illustrativo a scopo dimostrativo, non un risultato reale né una previsione.",
    stats: [
      { v: "3", l: "TAKE PROFIT AUTOMATICI" },
      { v: "3 : 1", l: "RENDIMENTO/RISCHIO MAX" },
      { v: "0", l: "REPAINT, SOLO A CHIUSURA CANDELA" },
    ],
    statsNote: "Caratteristiche tecniche dell'indicatore. Non sono risultati di trading: i risultati passati non garantiscono quelli futuri.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Rischio : Rendimento" },
    howTitle: "Come funziona",
    steps: [
      { t: "Compare il segnale", d: "Un'etichetta BUY o SELL appare quando il motore Supertrend cambia direzione e i filtri sono allineati. Puoi avere l'alert." },
      { t: "Copia i livelli", d: "Entry, Stop Loss e Take Profit 1-2-3 sono già disegnati sul grafico. Ti basta compilare l'ordine." },
      { t: "Gestiscilo con disciplina", d: "I target sono a 1R, 2R e 3R: puoi chiudere a scaglioni su ciascuno oppure uscire sul segnale opposto." },
    ],
    getTitle: "Cosa ottieni",
    get: [
      { t: "Alert BUY / SELL", d: "Alert pronti per segnali rialzisti e ribassisti, letti solo a chiusura candela: niente repaint." },
      { t: "Entry, SL e 3 TP", d: "Ogni segnale ha un piano completo sul grafico, aggiornato candela per candela finché il trade è aperto." },
      { t: "Filtri anti-rumore", d: "Filtro di trend su timeframe superiore (EMA 200) e filtro volume sopra media, entrambi opzionali." },
      { t: "Tutti i mercati", d: "Oro, forex, indici, azioni e crypto, su qualsiasi timeframe. I default sono pensati per l'intraday." },
      { t: "Dashboard in tempo reale", d: "Trend, stato dei filtri e ATR sempre visibili sul grafico." },
      { t: "Codice sorgente completo", d: "Ricevi il .pine subito dopo il pagamento: lo incolli nel Pine Editor. Funziona anche col piano TradingView gratuito." },
    ],
    priceTitle: "Un pagamento, tuo per sempre",
    priceLine: "pagamento unico · accesso a vita · consegna immediata",
    priceBullets: ["Codice sorgente completo (.pine)", "Guida di installazione passo passo", "Nessun abbonamento"],
    stickyCta: "Compra ora",
    faqTitle: "Domande frequenti",
    risk: "Il trading comporta il rischio di perdere il capitale investito. Questo indicatore è uno strumento di analisi tecnica, non una promessa di profitto né consulenza finanziaria.",
  },
  en: {
    badge: "TRADINGVIEW INDICATOR",
    heroTitle: "BUY/SELL signals with entry, stop and 3 take profits already on your chart",
    heroSub: "It detects trend changes and automatically draws entry, stop loss and three take profits (1R, 2R, 3R) on every signal. Full source code, yours forever.",
    demoLabel: "Example of the levels the indicator draws",
    demoNote: "Illustrative example for demonstration only, not a real result nor a forecast.",
    stats: [
      { v: "3", l: "AUTOMATIC TAKE PROFITS" },
      { v: "3 : 1", l: "MAX REWARD : RISK" },
      { v: "0", l: "REPAINT, BAR-CLOSE ONLY" },
    ],
    statsNote: "Technical features of the indicator. These are not trading results: past performance does not guarantee future results.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Reward : Risk" },
    howTitle: "How it works",
    steps: [
      { t: "The signal prints", d: "A BUY or SELL label appears when the Supertrend engine flips direction and the filters agree. You can get an alert." },
      { t: "Copy the levels", d: "Entry, Stop Loss and Take Profit 1-2-3 are already drawn on the chart. Just fill in the order." },
      { t: "Manage it with discipline", d: "Targets sit at 1R, 2R and 3R: take partials at each one or exit on the opposite signal." },
    ],
    getTitle: "What you get",
    get: [
      { t: "BUY / SELL alerts", d: "Ready-made bullish and bearish alerts, read on bar close only: no repainting." },
      { t: "Entry, SL and 3 TPs", d: "Every signal comes with a full trade plan on the chart, updated bar by bar while the trade is open." },
      { t: "Noise filters", d: "Higher-timeframe trend filter (EMA 200) and above-average volume filter, both optional." },
      { t: "All markets", d: "Gold, forex, indices, stocks and crypto on any timeframe. Defaults are tuned for intraday." },
      { t: "Real-time dashboard", d: "Trend, filter status and ATR always visible on the chart." },
      { t: "Full source code", d: "You get the .pine right after payment: paste it into the Pine Editor. Works on the free TradingView plan too." },
    ],
    priceTitle: "One payment, yours forever",
    priceLine: "one-time payment · lifetime access · instant delivery",
    priceBullets: ["Full source code (.pine)", "Step-by-step install guide", "No subscription"],
    stickyCta: "Buy now",
    faqTitle: "Frequently asked questions",
    risk: "Trading involves the risk of losing your capital. This indicator is a technical-analysis tool, not a promise of profit nor financial advice.",
  },
};

import { Locale } from "@/i18n/config";

// Contenuti della landing page dell'indicatore (stile "pagina di vendita"): hero con scheda del trade,
// come funziona, cosa ottieni, prezzo, FAQ. Nessun dato di performance: gli esempi sono illustrativi e
// dichiarati tali in pagina (niente risultati, recensioni o scarsità inventati).

export type DemoSignal = {
  side: "SELL" | "BUY";
  market: string;
  tf: string;
  mode: string; // modalita' take profit mostrata nella scheda
  decimals: number;
  entry: number;
  sl: number;
  tps: number[]; // 1 solo take profit, oppure 3
};

// Livelli di esempio costruiti come l'indicatore li disegna con le impostazioni predefinite: stop di 9,2 in prezzo (92 pips sull'oro)
// e take profit singolo a 3 volte lo stop (27,6); il terzo esempio usa la modalita' "3 TP symmetric" (1x, 2x, 3x lo stop).
// Sono illustrativi, non risultati.
export const DEMO_SIGNALS: DemoSignal[] = [
  { side: "BUY", market: "XAUUSD", tf: "30m", mode: "1 TP", decimals: 2, entry: 4120, sl: 4110.8, tps: [4147.6] },
  { side: "SELL", market: "XAUUSD", tf: "30m", mode: "1 TP", decimals: 2, entry: 4150, sl: 4159.2, tps: [4122.4] },
  { side: "BUY", market: "XAUUSD", tf: "30m", mode: "3 TP", decimals: 2, entry: 4085, sl: 4075.8, tps: [4094.2, 4103.4, 4112.6] },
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
    badge: "INDICATORE TRADINGVIEW PER L'ORO",
    heroTitle: "Segnali BUY e SELL sull'oro, con il box del trade già disegnato sul grafico",
    heroSub: "Segue la media adattiva VIDYA e segnala BUY o SELL quando il prezzo la incrocia a candela chiusa. Disegna il trade come lo strumento Long/Short Position di TradingView: zona di rischio, zona di profitto, entry, stop loss e take profit. Codice sorgente completo, tuo per sempre.",
    demoLabel: "Esempio dei livelli che l'indicatore disegna",
    demoNote: "Esempio illustrativo (stop da 9,2 in prezzo, cioè 92 pips sull'oro; take profit a 3 volte lo stop, oppure 1x, 2x e 3x nella modalità a tre TP): non è un risultato reale né una previsione.",
    stats: [
      { v: "4", l: "MODALITÀ DI TAKE PROFIT" },
      { v: "9,2", l: "STOP DI RIFERIMENTO (PREZZO, 92 PIPS SULL'ORO)" },
      { v: "1 : 3", l: "RISCHIO / RENDIMENTO PREDEFINITO" },
    ],
    statsNote: "Valori predefiniti dell'indicatore, tutti modificabili. Non sono risultati di trading: i risultati passati non garantiscono quelli futuri.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Rischio : Rendimento" },
    howTitle: "Come funziona",
    steps: [
      { t: "La linea VIDYA", d: "VIDYA (Variable Index Dynamic Average) è una media mobile adattiva a periodo 20: scorre veloce quando il mercato ha direzione e rallenta quando è laterale." },
      { t: "Il prezzo la incrocia", d: "Quando una candela chiude sopra la linea venendo da sotto compare BUY, quando chiude sotto venendo da sopra compare SELL. Il segnale nasce solo a candela chiusa e puoi ricevere un avviso." },
      { t: "Leggi il box del trade", d: "Sul grafico trovi entry, stop loss e take profit, con una zona verde di profitto e una rossa di rischio. Il box resta finché il trade, simulato sul grafico, non arriva a stop o a target." },
    ],
    getTitle: "Cosa ottieni",
    get: [
      { t: "Position Box in stile TradingView", d: "Zona di profitto verde e zona di rischio rossa che si allungano finché il trade è aperto, con linee e prezzi di entry, SL e TP e una scheda riassuntiva." },
      { t: "Quattro modalità di take profit", d: "TP singolo (3 volte lo stop di default), tre TP simmetrici (1x, 2x, 3x), tre TP asimmetrici (2x, 3x, 5x) oppure TP singolo con trailing stop. Tutti i moltiplicatori sono modificabili." },
      { t: "Filtri", d: "Direzione (acquisti e/o vendite), giorni della settimana e fascia oraria, tutto attivabile dalle impostazioni." },
      { t: "Pannello di statistiche", d: "Operazioni, esiti completi, parziali e perdenti, percentuale di successo, aspettativa e risultato totale in R. Sono una simulazione sul grafico, non un backtest affidabile." },
      { t: "Avvisi pronti", d: "Condizioni BUY e SELL per gli avvisi di TradingView, con un messaggio in formato JSON (simbolo, timeframe, entry, SL, TP) utilizzabile con un webhook." },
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
    badge: "TRADINGVIEW INDICATOR FOR GOLD",
    heroTitle: "BUY and SELL signals on gold, with the trade box already drawn on your chart",
    heroSub: "It follows the VIDYA adaptive average and signals BUY or SELL when price crosses it on a closed candle. It draws the trade like TradingView's Long/Short Position tool: risk zone, profit zone, entry, stop loss and take profit. Full source code, yours forever.",
    demoLabel: "Example of the levels the indicator draws",
    demoNote: "Illustrative example (9.2 stop in price, i.e. 92 pips on gold; take profit at 3 times the stop, or 1x, 2x and 3x in the three-TP mode): not a real result nor a forecast.",
    stats: [
      { v: "4", l: "TAKE PROFIT MODES" },
      { v: "9.2", l: "REFERENCE STOP (PRICE, 92 PIPS ON GOLD)" },
      { v: "1 : 3", l: "DEFAULT RISK / REWARD" },
    ],
    statsNote: "Default values of the indicator, all adjustable. These are not trading results: past performance does not guarantee future results.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Risk : Reward" },
    howTitle: "How it works",
    steps: [
      { t: "The VIDYA line", d: "VIDYA (Variable Index Dynamic Average) is a 20-period adaptive moving average: it runs fast when the market is trending and slows down when it is sideways." },
      { t: "Price crosses it", d: "When a candle closes above the line coming from below, BUY appears; when it closes below coming from above, SELL appears. The signal is only created on a closed candle and you can get an alert." },
      { t: "Read the trade box", d: "On the chart you get entry, stop loss and take profit, with a green profit zone and a red risk zone. The box stays until the trade, simulated on the chart, reaches the stop or a target." },
    ],
    getTitle: "What you get",
    get: [
      { t: "TradingView-style Position Box", d: "Green profit zone and red risk zone that extend while the trade is open, with lines and prices for entry, SL and TP and a summary card." },
      { t: "Four take profit modes", d: "Single TP (3 times the stop by default), three symmetric TPs (1x, 2x, 3x), three asymmetric TPs (2x, 3x, 5x) or a single TP with a trailing stop. Every multiplier is adjustable." },
      { t: "Filters", d: "Direction (buys and/or sells), weekdays and trading hours, all switchable in the settings." },
      { t: "Statistics panel", d: "Trades, full, partial and losing outcomes, win rate, expectancy and total result in R. It is a simulation on the chart, not a reliable backtest." },
      { t: "Ready-made alerts", d: "BUY and SELL conditions for TradingView alerts, with a JSON message (symbol, timeframe, entry, SL, TP) you can use with a webhook." },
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

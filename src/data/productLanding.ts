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

// Livelli di esempio costruiti come l'indicatore li disegna con le impostazioni predefinite: stop di 150 pips (15 $ sull'oro)
// e take profit a 1/3, 2/3 e 3/3 del percorso verso il TP3 (qui TP3 a rapporto 3:1). Sono illustrativi, non risultati.
export const DEMO_SIGNALS: DemoSignal[] = [
  { side: "SELL", market: "XAUUSD", tf: "15m", decimals: 2, entry: 4150, sl: 4165, tps: [4135, 4120, 4105] },
  { side: "BUY", market: "XAUUSD", tf: "5m", decimals: 2, entry: 4120, sl: 4105, tps: [4135, 4150, 4165] },
  { side: "BUY", market: "XAUUSD", tf: "1h", decimals: 2, entry: 4085, sl: 4070, tps: [4100, 4115, 4130] },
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
    heroTitle: "Zone di domanda e offerta sull'oro, con entry, stop e 3 take profit sul grafico",
    heroSub: "Disegna le zone dopo i movimenti impulsivi sul timeframe che scegli, mostra BUY o SELL quando il prezzo le tocca e traccia il piano di trade con stop e tre take profit. Codice sorgente completo, tuo per sempre.",
    demoLabel: "Esempio dei livelli che l'indicatore disegna",
    demoNote: "Esempio illustrativo (stop da 150 pips, TP3 a rapporto 3:1, TP1 e TP2 a un terzo e due terzi): non è un risultato reale né una previsione.",
    stats: [
      { v: "3", l: "TAKE PROFIT SUL GRAFICO" },
      { v: "150", l: "PIPS DI STOP DI RIFERIMENTO" },
      { v: "4 + 4", l: "ZONE BUY / SELL VISIBILI (CONFIGURABILE)" },
    ],
    statsNote: "Valori predefiniti dell'indicatore, tutti modificabili. Non sono risultati di trading: i risultati passati non garantiscono quelli futuri.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Rischio : Rendimento" },
    howTitle: "Come funziona",
    steps: [
      { t: "Nasce la zona", d: "Una candela impulsiva sul timeframe sorgente (H4 di default, corpo di almeno 150 pips) crea una zona di domanda o offerta sulla candela contraria che la precede." },
      { t: "Il prezzo la tocca", d: "Al primo contatto con una zona valida compare l'etichetta BUY o SELL e puoi ricevere un avviso. La zona decade per età o quando il prezzo la invalida." },
      { t: "Leggi il piano", d: "Entry, Stop Loss e Take Profit 1-2-3 sono già sul grafico. Il TP3 è la zona opposta più vicina oppure un RR fisso; TP1 e TP2 stanno a un terzo e due terzi del percorso." },
    ],
    getTitle: "Cosa ottieni",
    get: [
      { t: "Mappa delle zone", d: "Zone di domanda e offerta sul timeframe sorgente, con età massima, numero massimo per lato e invalidazione a chiusura o a ombra." },
      { t: "Segnali e filtri", d: "Etichetta BUY / SELL e avvisi pronti, con filtro di direzione (entrambe, solo acquisti, solo vendite) e di sessione oraria. Filtro opzionale sul profilo di volume (HVN/POC)." },
      { t: "Entry, SL e 3 TP", d: "Piano di trade sul grafico: entry (chiusura, metà zona o bordo), stop fisso o oltre la zona, TP1 / TP2 / TP3. Il piano si chiude quando il prezzo colpisce il TP3 o lo stop." },
      { t: "Modalità take profit", d: "RR fisso, zona su zona o zona su zona con ripiego sull'RR, con RR minimo e margine in pips configurabili." },
      { t: "Grafico pulito", d: "Solo zone, etichetta e piano di trade. Il pannello di stato con zone fresche e mitigate è opzionale." },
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
    heroTitle: "Gold supply and demand zones, with entry, stop and 3 take profits on your chart",
    heroSub: "It draws zones after impulsive moves on the timeframe you choose, shows BUY or SELL when price touches them and plots the trade plan with stop and three take profits. Full source code, yours forever.",
    demoLabel: "Example of the levels the indicator draws",
    demoNote: "Illustrative example (150-pip stop, TP3 at a 3:1 ratio, TP1 and TP2 at one third and two thirds): not a real result nor a forecast.",
    stats: [
      { v: "3", l: "TAKE PROFITS ON THE CHART" },
      { v: "150", l: "PIPS REFERENCE STOP" },
      { v: "4 + 4", l: "BUY / SELL ZONES SHOWN (CONFIGURABLE)" },
    ],
    statsNote: "Default values of the indicator, all adjustable. These are not trading results: past performance does not guarantee future results.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Reward : Risk" },
    howTitle: "How it works",
    steps: [
      { t: "The zone forms", d: "An impulsive candle on the source timeframe (H4 by default, body of at least 150 pips) creates a demand or supply zone on the opposite candle before it." },
      { t: "Price touches it", d: "On the first touch of a valid zone the BUY or SELL label appears and you can get an alert. The zone expires by age or when price invalidates it." },
      { t: "Read the plan", d: "Entry, Stop Loss and Take Profit 1-2-3 are already on the chart. TP3 is the nearest opposite zone or a fixed RR; TP1 and TP2 sit at one third and two thirds of the way." },
    ],
    getTitle: "What you get",
    get: [
      { t: "Zone map", d: "Demand and supply zones on the source timeframe, with maximum age, maximum per side and invalidation on close or wick." },
      { t: "Signals and filters", d: "BUY / SELL label and ready-made alerts, with a direction filter (both, longs only, shorts only) and a trading-session filter. Optional volume-profile filter (HVN/POC)." },
      { t: "Entry, SL and 3 TPs", d: "Trade plan on the chart: entry (close, zone midpoint or edge), fixed or beyond-zone stop, TP1 / TP2 / TP3. The plan closes when price hits TP3 or the stop." },
      { t: "Take profit mode", d: "Fixed RR, zone-to-zone or zone-to-zone with RR fallback, with configurable minimum RR and pip buffer." },
      { t: "Clean chart", d: "Just zones, label and trade plan. The status dashboard with fresh and mitigated zones is optional." },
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

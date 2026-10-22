import { Locale } from "@/i18n/config";

// Contenuti della landing page dell'indicatore (stile "pagina di vendita"): hero, prima/dopo, grafico annotato,
// come funziona, modalita' di uscita, funzioni, avvisi, onesta', prezzo, FAQ. Nessun dato di performance: gli esempi sono illustrativi e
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

export type LandingIcon = "layers" | "sliders" | "target" | "chart" | "bell" | "palette";

type Landing = {
  badge: string;
  heroA: string;
  heroB: string;
  heroSub: string;
  heroBullets: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  chips: string[];
  chartCaption: string;
  chartLabels: { entry: string; sl: string; tp: string };

  painTitle: string;
  painSub: string;
  painBefore: string;
  painAfter: string;
  pains: { before: string; after: string }[];

  seeTitle: string;
  seeSub: string;
  see: { t: string; d: string }[];

  howTitle: string;
  howSub: string;
  steps: { t: string; d: string }[];

  modesTitle: string;
  modesSub: string;
  modes: { name: string; tag: string; tps: number[]; d: string }[];
  modesSlLabel: string;
  modesNote: string;

  featTitle: string;
  feats: { icon: LandingIcon; t: string; d: string }[];

  alertsTitle: string;
  alertsSub: string;
  alertsPoints: string[];
  alertsSampleLabel: string;

  demoTitle: string;
  demoSub: string;
  demoLabel: string;
  demoNote: string;
  levels: { sl: string; entry: string; tp: string; rr: string };

  honestTitle: string;
  honestSub: string;
  honest: { t: string; d: string }[];

  priceTitle: string;
  priceLine: string;
  priceBullets: string[];
  stickyCta: string;

  moreTitle: string;
  faqTitle: string;
  finalTitle: string;
  finalSub: string;
  risk: string;
};

export const LANDING: Record<Locale, Landing> = {
  it: {
    badge: "INDICATORE PER TRADINGVIEW · ORO (XAUUSD)",
    heroA: "Il segnale sull'oro,",
    heroB: "con il trade già disegnato sul grafico.",
    heroSub: "VIDYA XAU M30 v4 segue la media adattiva VIDYA e ti avvisa quando il prezzo la incrocia. A colpo d'occhio vedi entry, stop loss e take profit, con il box di profitto e quello di rischio in stile TradingView. Niente righelli, niente calcoli a mano.",
    heroBullets: [
      "Segnale solo a candela chiusa: non cambia e non sparisce",
      "4 modalità di take profit, da 1 a 3 target",
      "Codice sorgente completo, tuo per sempre",
    ],
    ctaPrimary: "Compra ora",
    ctaSecondary: "Guarda come funziona",
    chips: ["Pine Script v6", "Funziona col piano gratuito di TradingView", "Pagamento unico, nessun abbonamento", "Consegna immediata"],
    chartCaption: "Illustrazione dimostrativa con dati inventati: non è un grafico reale né un risultato.",
    chartLabels: { entry: "ENTRY", sl: "SL", tp: "TP 1:3" },

    painTitle: "Disegnare ogni trade a mano ti costa tempo e attenzione",
    painSub: "VIDYA XAU M30 v4 si occupa della parte meccanica. Le decisioni restano tue.",
    painBefore: "Senza",
    painAfter: "Con VIDYA XAU",
    pains: [
      { before: "Calcoli stop e target ogni volta, con la calcolatrice in mano.", after: "Stop loss e take profit sono già calcolati e disegnati, con il rapporto rischio/rendimento." },
      { before: "Resti incollato al grafico per non perdere l'incrocio.", after: "Imposti un avviso e la notifica arriva alla chiusura della candela." },
      { before: "Il segnale cambia mentre la candela è ancora aperta.", after: "Il segnale nasce solo a candela chiusa e poi resta fisso." },
    ],

    seeTitle: "Cosa fa, a colpo d'occhio",
    seeSub: "Cinque elementi sul grafico, tutti già al loro posto. I numeri corrispondono a quelli sul disegno.",
    see: [
      { t: "La linea VIDYA", d: "Una media mobile adattiva (periodo 20): scorre veloce quando il mercato ha direzione e rallenta quando è laterale." },
      { t: "La freccia BUY o SELL", d: "Compare quando una candela chiude dall'altra parte della linea: sopra venendo da sotto è BUY, sotto venendo da sopra è SELL." },
      { t: "Il box di profitto", d: "La zona verde che va dall'entry al take profit finale: vedi subito dove vuole arrivare il trade." },
      { t: "Il box di rischio", d: "La zona rossa che va dall'entry allo stop loss: vedi subito quanto rischi, prima di decidere." },
      { t: "Entry, SL e TP con i prezzi", d: "Linee etichettate a destra e una scheda riassuntiva con direzione, modalità e rapporto rischio/rendimento." },
    ],

    howTitle: "Dal segnale al trade, in tre passaggi",
    howSub: "Tutto avviene sul tuo grafico di TradingView, senza collegare nulla.",
    steps: [
      { t: "La linea si adatta al mercato", d: "VIDYA calcola il momentum delle ultime chiusure e regola da sola la sua velocità." },
      { t: "Il prezzo la incrocia", d: "Una candela chiude dall'altro lato della linea: compare il segnale e, se vuoi, parte l'avviso." },
      { t: "Leggi il box e decidi", d: "Entry, stop e target sono già sul grafico. Eseguire l'ordine o lasciar perdere spetta a te." },
    ],

    modesTitle: "Scegli come vuoi uscire dal trade",
    modesSub: "Il take profit è sempre un multiplo dello stop (1R). Cambi modalità dalle impostazioni, e ogni moltiplicatore è modificabile.",
    modes: [
      { name: "Un solo target", tag: "Predefinita", tps: [3], d: "Un take profit a 3 volte lo stop, rapporto 1:3." },
      { name: "Tre target simmetrici", tag: "3 TP", tps: [1, 2, 3], d: "Tre livelli equidistanti a 1x, 2x e 3x lo stop." },
      { name: "Tre target asimmetrici", tag: "3 TP", tps: [2, 3, 5], d: "Livelli più lontani (2x, 3x, 5x) per chi cerca movimenti ampi." },
      { name: "Target + trailing stop", tag: "Trailing", tps: [3], d: "Come il target singolo, ma da +1,5R compare uno stop mobile che segue il prezzo." },
    ],
    modesSlLabel: "Stop",
    modesNote: "Stop loss a distanza fissa in prezzo: 9,2 di default, cioè 92 pips sull'oro.",

    featTitle: "Tutto quello che c'è dentro",
    feats: [
      { icon: "layers", t: "Position Box in stile TradingView", d: "Box di profitto e di rischio che si allungano finché il trade è aperto, con linee e prezzi a destra." },
      { icon: "sliders", t: "Filtri su giorni, orari e direzione", d: "Solo acquisti, solo vendite, solo certi giorni o una fascia oraria: li attivi dalle impostazioni." },
      { icon: "target", t: "Un'operazione alla volta", d: "Finché un trade non arriva a stop o target non parte un nuovo segnale: il grafico resta pulito." },
      { icon: "chart", t: "Pannello di statistiche", d: "Operazioni, esiti, percentuale di successo e risultato in R: una simulazione sul grafico, non un backtest." },
      { icon: "bell", t: "Avvisi pronti, anche in JSON", d: "Condizioni BUY e SELL per le notifiche di TradingView e un messaggio con i livelli da usare con un webhook." },
      { icon: "palette", t: "Tutto personalizzabile", d: "Periodo della media, stop, moltiplicatori, colori e cosa mostrare: ogni elemento si accende o si spegne." },
    ],

    alertsTitle: "Ricevi l'avviso. Decidi tu.",
    alertsSub: "Non devi restare davanti al grafico: l'avviso di TradingView arriva alla chiusura della candela del segnale, anche sul telefono.",
    alertsPoints: [
      "Notifica sul telefono, sul computer o via email, con gli avvisi di TradingView",
      "Un messaggio JSON con simbolo, timeframe, entry, stop e take profit",
      "Pensato per XAUUSD a 30 minuti, adattabile ad altri mercati",
    ],
    alertsSampleLabel: "Esempio del messaggio JSON",

    demoTitle: "Un esempio con i numeri",
    demoSub: "Impostazioni predefinite sull'oro: stop da 9,2 (92 pips) e take profit a tre volte lo stop. Cambia scheda per vedere anche la vendita e la modalità a tre target.",
    demoLabel: "Esempio dei livelli che l'indicatore disegna",
    demoNote: "Esempio illustrativo (stop da 9,2 in prezzo, cioè 92 pips sull'oro; take profit a 3 volte lo stop, oppure 1x, 2x e 3x nella modalità a tre TP): non è un risultato reale né una previsione.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Rischio : Rendimento" },

    honestTitle: "Onesti per scelta",
    honestSub: "Preferiamo dirti cosa non fa, prima che lo scopra tu.",
    honest: [
      { t: "Nessuna promessa di risultati", d: "In questa pagina non trovi backtest, percentuali di successo né guadagni: nessun indicatore può garantirli." },
      { t: "Le statistiche sono una simulazione", d: "Il pannello simula i trade sul grafico senza spread né slippage: serve a capire la logica, non a prevedere i risultati." },
      { t: "Non apre ordini", d: "L'indicatore disegna segnali e livelli. L'esecuzione, la dimensione della posizione e ogni decisione sono tue." },
      { t: "Provalo prima senza rischiare", d: "Usalo su un conto demo o in replay e controlla che i livelli siano quelli che ti aspetti sul tuo broker." },
    ],

    priceTitle: "Un pagamento, tuo per sempre",
    priceLine: "pagamento unico · accesso a vita · consegna immediata",
    priceBullets: ["Codice sorgente completo (.pine), da incollare nel Pine Editor", "Guida di installazione passo passo", "Nessun abbonamento, nessun costo nascosto"],
    stickyCta: "Compra ora",

    moreTitle: "Descrizione completa",
    faqTitle: "Domande frequenti",
    finalTitle: "Porta il trade già disegnato sul tuo grafico",
    finalSub: "Incolli il codice, lo aggiungi al grafico dell'oro e in cinque minuti hai il segnale, il box e gli avvisi.",
    risk: "Il trading comporta il rischio di perdere il capitale investito. Questo indicatore è uno strumento di analisi tecnica, non una promessa di profitto né consulenza finanziaria. I risultati passati non garantiscono quelli futuri.",
  },
  en: {
    badge: "INDICATOR FOR TRADINGVIEW · GOLD (XAUUSD)",
    heroA: "The signal on gold,",
    heroB: "with the trade already drawn on your chart.",
    heroSub: "VIDYA XAU M30 v4 follows the VIDYA adaptive average and alerts you when price crosses it. At a glance you see entry, stop loss and take profit, with the profit box and the risk box in TradingView style. No rulers, no manual maths.",
    heroBullets: [
      "Signal only on a closed candle: it doesn't change or vanish",
      "4 take profit modes, from 1 to 3 targets",
      "Full source code, yours forever",
    ],
    ctaPrimary: "Buy now",
    ctaSecondary: "See how it works",
    chips: ["Pine Script v6", "Works on TradingView's free plan", "One-time payment, no subscription", "Instant delivery"],
    chartCaption: "Demonstration illustration with made-up data: not a real chart nor a result.",
    chartLabels: { entry: "ENTRY", sl: "SL", tp: "TP 1:3" },

    painTitle: "Drawing every trade by hand costs you time and attention",
    painSub: "VIDYA XAU M30 v4 takes care of the mechanical part. The decisions stay yours.",
    painBefore: "Without",
    painAfter: "With VIDYA XAU",
    pains: [
      { before: "You work out stop and target every time, calculator in hand.", after: "Stop loss and take profit are already calculated and drawn, with the risk/reward ratio." },
      { before: "You stay glued to the chart so you don't miss the cross.", after: "You set an alert and the notification arrives when the candle closes." },
      { before: "The signal changes while the candle is still open.", after: "The signal is only created on a closed candle and then stays fixed." },
    ],

    seeTitle: "What it does, at a glance",
    seeSub: "Five elements on the chart, all already in place. The numbers match the ones on the drawing.",
    see: [
      { t: "The VIDYA line", d: "An adaptive moving average (20 periods): it runs fast when the market is trending and slows down when it is sideways." },
      { t: "The BUY or SELL arrow", d: "It appears when a candle closes on the other side of the line: above coming from below is BUY, below coming from above is SELL." },
      { t: "The profit box", d: "The green zone from the entry to the final take profit: you instantly see where the trade wants to go." },
      { t: "The risk box", d: "The red zone from the entry to the stop loss: you instantly see how much you risk, before you decide." },
      { t: "Entry, SL and TP with prices", d: "Labelled lines on the right and a summary card with direction, mode and risk/reward ratio." },
    ],

    howTitle: "From signal to trade, in three steps",
    howSub: "It all happens on your TradingView chart, with nothing to connect.",
    steps: [
      { t: "The line adapts to the market", d: "VIDYA measures the momentum of recent closes and adjusts its own speed." },
      { t: "Price crosses it", d: "A candle closes on the other side of the line: the signal appears and, if you want, the alert fires." },
      { t: "Read the box and decide", d: "Entry, stop and target are already on the chart. Whether to place the order is up to you." },
    ],

    modesTitle: "Choose how you want to exit the trade",
    modesSub: "The take profit is always a multiple of the stop (1R). You change mode in the settings, and every multiplier is adjustable.",
    modes: [
      { name: "A single target", tag: "Default", tps: [3], d: "One take profit at 3 times the stop, a 1:3 ratio." },
      { name: "Three symmetric targets", tag: "3 TP", tps: [1, 2, 3], d: "Three evenly spaced levels at 1x, 2x and 3x the stop." },
      { name: "Three asymmetric targets", tag: "3 TP", tps: [2, 3, 5], d: "More distant levels (2x, 3x, 5x) for those looking for wide moves." },
      { name: "Target + trailing stop", tag: "Trailing", tps: [3], d: "Like the single target, but from +1.5R a trailing stop appears and follows price." },
    ],
    modesSlLabel: "Stop",
    modesNote: "Stop loss at a fixed distance in price: 9.2 by default, i.e. 92 pips on gold.",

    featTitle: "Everything that's inside",
    feats: [
      { icon: "layers", t: "TradingView-style Position Box", d: "Profit and risk boxes that extend while the trade is open, with lines and prices on the right." },
      { icon: "sliders", t: "Filters on days, hours and direction", d: "Buys only, sells only, only certain days or a time window: switch them on in the settings." },
      { icon: "target", t: "One trade at a time", d: "Until a trade reaches the stop or target no new signal starts: the chart stays clean." },
      { icon: "chart", t: "Statistics panel", d: "Trades, outcomes, win rate and result in R: a simulation on the chart, not a backtest." },
      { icon: "bell", t: "Ready-made alerts, JSON too", d: "BUY and SELL conditions for TradingView notifications and a message with the levels to use with a webhook." },
      { icon: "palette", t: "Fully customisable", d: "Average period, stop, multipliers, colours and what to show: every element switches on or off." },
    ],

    alertsTitle: "Get the alert. You decide.",
    alertsSub: "You don't need to stay in front of the chart: the TradingView alert arrives when the signal candle closes, on your phone too.",
    alertsPoints: [
      "Notification on your phone, computer or by email, with TradingView alerts",
      "A JSON message with symbol, timeframe, entry, stop and take profit",
      "Built for XAUUSD on 30 minutes, adaptable to other markets",
    ],
    alertsSampleLabel: "Example of the JSON message",

    demoTitle: "An example with numbers",
    demoSub: "Default settings on gold: a 9.2 stop (92 pips) and a take profit at three times the stop. Switch tab to also see the sell and the three-target mode.",
    demoLabel: "Example of the levels the indicator draws",
    demoNote: "Illustrative example (9.2 stop in price, i.e. 92 pips on gold; take profit at 3 times the stop, or 1x, 2x and 3x in the three-TP mode): not a real result nor a forecast.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Risk : Reward" },

    honestTitle: "Honest by choice",
    honestSub: "We'd rather tell you what it doesn't do before you find out yourself.",
    honest: [
      { t: "No promise of results", d: "On this page you won't find backtests, win rates or profits: no indicator can guarantee them." },
      { t: "The statistics are a simulation", d: "The panel simulates trades on the chart with no spread or slippage: it helps you understand the logic, not predict results." },
      { t: "It doesn't place orders", d: "The indicator draws signals and levels. Execution, position size and every decision are yours." },
      { t: "Try it without risk first", d: "Use it on a demo account or in replay and check the levels are what you expect on your broker." },
    ],

    priceTitle: "One payment, yours forever",
    priceLine: "one-time payment · lifetime access · instant delivery",
    priceBullets: ["Full source code (.pine), to paste into the Pine Editor", "Step-by-step install guide", "No subscription, no hidden costs"],
    stickyCta: "Buy now",

    moreTitle: "Full description",
    faqTitle: "Frequently asked questions",
    finalTitle: "Bring the already-drawn trade to your chart",
    finalSub: "Paste the code, add it to the gold chart and in five minutes you have the signal, the box and the alerts.",
    risk: "Trading involves the risk of losing your capital. This indicator is a technical-analysis tool, not a promise of profit nor financial advice. Past results do not guarantee future results.",
  },
};

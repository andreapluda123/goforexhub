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

// Livelli di esempio costruiti come l'indicatore li disegna: stop oltre lo sweep (rischio 1R) e tre take profit a multipli di R.
// Sono illustrativi, non risultati. Il primo e il secondo usano target sulla liquidita' (1,4R / 2,6R / 4,0R), il terzo i multipli fissi (1R / 2R / 3R).
export const DEMO_SIGNALS: DemoSignal[] = [
  { side: "BUY", market: "XAUUSD", tf: "15m", mode: "Liquidità", decimals: 2, entry: 3862.4, sl: 3854.2, tps: [3873.88, 3883.72, 3895.2] },
  { side: "SELL", market: "XAUUSD", tf: "15m", mode: "Liquidità", decimals: 2, entry: 3902.6, sl: 3911.2, tps: [3890.56, 3880.24, 3868.2] },
  { side: "BUY", market: "EURUSD", tf: "1h", mode: "R fissi", decimals: 4, entry: 1.085, sl: 1.083, tps: [1.087, 1.089, 1.091] },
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
    badge: "INDICATORE PER TRADINGVIEW · SMART MONEY CONCEPTS",
    heroA: "Sweep di liquidità, CHoCH e tre target,",
    heroB: "con il trade già disegnato sul grafico.",
    heroSub: "Infinity SMC Liquidity Model aspetta che il mercato prenda la liquidità, cerca il cambio di struttura e solo allora ti propone il trade: entry sul FVG, stop oltre lo sweep, tre take profit e i box di rischio e profitto in stile TradingView. Niente righelli, niente calcoli a mano.",
    heroBullets: [
      "Setup solo a candela chiusa, con punteggio di confluenza da 0 a 7",
      "Multitimeframe: dallo scalping a M1 allo swing sul settimanale",
      "Codice sorgente completo, tuo per sempre",
    ],
    ctaPrimary: "Compra ora",
    ctaSecondary: "Guarda come funziona",
    chips: ["Pine Script v6", "Funziona col piano gratuito di TradingView", "Pagamento unico, nessun abbonamento", "Consegna immediata"],
    chartCaption: "Illustrazione dimostrativa con dati inventati: non è un grafico reale né un risultato.",
    chartLabels: { entry: "ENTRY", sl: "SL", tp: "TP" },

    painTitle: "Cercare e disegnare ogni setup a mano costa tempo e attenzione",
    painSub: "Infinity SMC si occupa della parte meccanica. Le decisioni restano tue.",
    painBefore: "Senza",
    painAfter: "Con Infinity SMC",
    pains: [
      { before: "Segni a mano i massimi e i minimi dove c'è liquidità e speri di non perdere lo sweep.", after: "La liquidità è mappata da sola: sweep e CHoCH vengono segnati sul grafico quando avvengono." },
      { before: "Calcoli entry, stop e tre target ogni volta, con la calcolatrice in mano.", after: "Entry, stop loss e tre take profit sono già calcolati e disegnati, con la distanza in R." },
      { before: "Non sai se il setup è forte o è solo un'altra candela.", after: "Ogni setup ha un punteggio di confluenza da 0 a 7 e un grado da A+ a C, con i criteri spiegati." },
      { before: "Resti incollato al grafico per non perdere l'occasione.", after: "Imposti un avviso e la notifica arriva quando il setup nasce, e a ogni target o stop." },
    ],

    seeTitle: "Cosa fa, a colpo d'occhio",
    seeSub: "Cinque elementi sul grafico, tutti già al loro posto. I numeri corrispondono a quelli sul disegno.",
    see: [
      { t: "Livello di liquidità e sweep", d: "I massimi e i minimi non ancora presi: quando il prezzo ne buca uno e chiude dall'altra parte compare un triangolo e il setup entra in osservazione." },
      { t: "Il CHoCH con displacement", d: "Il prezzo rompe l'ultimo swing interno con una candela forte o lasciando un FVG: è la conferma del cambio di direzione." },
      { t: "Il box di profitto", d: "La zona verde che va dall'entry al TP3: vedi subito dove vuole arrivare il trade e i tre target." },
      { t: "Il box di rischio", d: "La zona rossa che va dall'entry allo stop, oltre lo sweep: vedi subito quanto rischi, prima di decidere." },
      { t: "Entry, SL e TP1-2-3 con i prezzi", d: "Linee etichettate a destra, ciascuna con il prezzo e la distanza in R, più l'intestazione con direzione e grado." },
    ],

    howTitle: "Dal mercato al trade, in tre passaggi",
    howSub: "Tutto avviene sul tuo grafico di TradingView, senza collegare nulla.",
    steps: [
      { t: "Il prezzo prende la liquidità", d: "Buca un massimo o un minimo e chiude dall'altra parte: l'indicatore segna lo sweep e comincia a osservare." },
      { t: "Cambia la struttura", d: "Il prezzo rompe l'ultimo swing interno con displacement: l'indicatore calcola entry, stop e tre target e disegna il trade." },
      { t: "Leggi il box e decidi", d: "Entry, stop, target, punteggio e grado sono già sul grafico. Eseguire l'ordine o lasciar perdere spetta a te." },
    ],

    modesTitle: "Scegli come vuoi mettere i target",
    modesSub: "I tre take profit si calcolano in multipli del rischio (R, la distanza tra entry e stop). Dopo TP1 lo stop va a breakeven, dopo TP2 sale su TP1.",
    modes: [
      { name: "Target sulla liquidità", tag: "Predefinita", tps: [1.4, 2.6, 4], d: "TP1 sulla prima liquidità utile, TP3 sul livello più lontano tra 2R e 6R, TP2 in mezzo. Valori di esempio." },
      { name: "Multipli di R", tag: "Fissi", tps: [1, 2, 3], d: "Tre target a 1R, 2R e 3R (modificabili), indipendenti dai livelli di liquidità." },
      { name: "Liquidità lontana", tag: "Ambiziosa", tps: [2, 4, 6], d: "Se il livello più lontano vale fino a 6R (il massimo di default) il TP3 si mette lì." },
      { name: "Con ripiego sui multipli", tag: "Opzione", tps: [1, 2, 3], d: "Se manca una liquidità utile, invece di scartare il setup usa i multipli fissi." },
    ],
    modesSlLabel: "Stop",
    modesNote: "Esempi illustrativi. Lo stop è sempre oltre lo sweep, con un buffer in ATR, e non è mai più stretto di 0,5 x ATR.",

    featTitle: "Tutto quello che c'è dentro",
    feats: [
      { icon: "layers", t: "Position Box in stile TradingView", d: "Box di rischio e di profitto con entry, SL, TP1, TP2 e TP3 a destra, e il disegno che si cancella quando il trade chiude." },
      { icon: "sliders", t: "Multitimeframe automatico", d: "Bias, premium/discount e livelli del timeframe superiore, scelto da solo in base al grafico, da M1 al settimanale." },
      { icon: "target", t: "Punteggio di confluenza", d: "Bias, premium/discount, displacement, FVG, volume profile, supporti e resistenze, killzone: un punto ciascuno, soglia a tua scelta." },
      { icon: "chart", t: "Volume profile e killzone", d: "POC, VAH e VAL come confluenza e target, finestre di Londra e New York come filtro facoltativo." },
      { icon: "bell", t: "Avvisi pronti, anche in JSON", d: "Nuovo setup LONG o SHORT, ordine attivato, target preso, stop; e messaggi in JSON per un webhook, per esempio un bot Telegram." },
      { icon: "palette", t: "Tutto personalizzabile", d: "Tipo di entry, buffer, target, colori, dimensione delle etichette e cosa mostrare: ogni elemento si accende o si spegne." },
    ],

    alertsTitle: "Ricevi l'avviso. Decidi tu.",
    alertsSub: "Non devi restare davanti al grafico: l'avviso di TradingView arriva quando il setup nasce e a ogni target o stop, anche sul telefono.",
    alertsPoints: [
      "Notifica sul telefono, sul computer o via email, con gli avvisi di TradingView",
      "Un messaggio JSON con evento, simbolo, timeframe, entry, stop, tre target, grado e risultato in R",
      "Per collegare un bot, per esempio Telegram, serve un piano TradingView che consenta i webhook",
    ],
    alertsSampleLabel: "Esempio del messaggio JSON",

    demoTitle: "Un esempio con i numeri",
    demoSub: "Un long e uno short sull'oro con i target sulla liquidità, e un esempio con i multipli fissi su EURUSD. Cambia scheda per vederli.",
    demoLabel: "Esempio dei livelli che l'indicatore disegna",
    demoNote: "Esempio illustrativo (stop oltre lo sweep; target sulla liquidità a 1,4R, 2,6R e 4,0R, oppure multipli fissi di 1R, 2R e 3R): non è un risultato reale né una previsione.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Rischio : Rendimento" },

    honestTitle: "Onesti per scelta",
    honestSub: "Preferiamo dirti cosa non fa, prima che lo scopra tu.",
    honest: [
      { t: "Nessuna promessa di risultati", d: "In questa pagina non trovi backtest, percentuali di successo né guadagni: nessun indicatore può garantirli. Il grado A+ non è una probabilità." },
      { t: "Le statistiche sono una simulazione", d: "Il pannello simula i trade sul grafico senza spread né slippage: serve a capire la logica, non a prevedere i risultati." },
      { t: "Non apre ordini", d: "L'indicatore disegna setup e livelli. L'esecuzione, la dimensione della posizione e ogni decisione sono tue." },
      { t: "Non sempre c'è un setup", d: "Se sweep, CHoCH e confluenza non ci sono, non compare niente: nei mercati laterali può passare molto tempo senza un setup." },
      { t: "Provalo prima senza rischiare", d: "Usalo su un conto demo o in replay e controlla che i livelli siano quelli che ti aspetti sul tuo broker." },
    ],

    priceTitle: "Un pagamento, tuo per sempre",
    priceLine: "pagamento unico · accesso a vita · consegna immediata",
    priceBullets: ["Codice sorgente completo (.pine), da incollare nel Pine Editor", "Guida di installazione e di utilizzo passo passo", "Nessun abbonamento, nessun costo nascosto"],
    stickyCta: "Compra ora",

    moreTitle: "Descrizione completa",
    faqTitle: "Domande frequenti",
    finalTitle: "Porta il setup già disegnato sul tuo grafico",
    finalSub: "Incolli il codice, lo aggiungi al grafico e in cinque minuti hai sweep, CHoCH, box del trade e avvisi.",
    risk: "Il trading comporta il rischio di perdere il capitale investito. Questo indicatore è uno strumento di analisi tecnica, non una promessa di profitto né consulenza finanziaria. I risultati passati non garantiscono quelli futuri.",
  },
  en: {
    badge: "INDICATOR FOR TRADINGVIEW · SMART MONEY CONCEPTS",
    heroA: "Liquidity sweep, CHoCH and three targets,",
    heroB: "with the trade already drawn on your chart.",
    heroSub: "Infinity SMC Liquidity Model waits for the market to take the liquidity, looks for the change of structure and only then offers you the trade: entry on the FVG, a stop beyond the sweep, three take profits and the risk and profit boxes in TradingView style. No rulers, no manual maths.",
    heroBullets: [
      "Setups only on a closed candle, with a confluence score from 0 to 7",
      "Multi-timeframe: from scalping on M1 to swing on the weekly",
      "Full source code, yours forever",
    ],
    ctaPrimary: "Buy now",
    ctaSecondary: "See how it works",
    chips: ["Pine Script v6", "Works on TradingView's free plan", "One-time payment, no subscription", "Instant delivery"],
    chartCaption: "Demonstration illustration with made-up data: not a real chart nor a result.",
    chartLabels: { entry: "ENTRY", sl: "SL", tp: "TP" },

    painTitle: "Hunting for and drawing every setup by hand costs you time and attention",
    painSub: "Infinity SMC takes care of the mechanical part. The decisions stay yours.",
    painBefore: "Without",
    painAfter: "With Infinity SMC",
    pains: [
      { before: "You mark by hand the highs and lows where the liquidity sits and hope you don't miss the sweep.", after: "The liquidity is mapped for you: sweeps and CHoCH are marked on the chart when they happen." },
      { before: "You work out entry, stop and three targets every time, calculator in hand.", after: "Entry, stop loss and three take profits are already calculated and drawn, with the distance in R." },
      { before: "You don't know whether the setup is strong or just another candle.", after: "Every setup has a confluence score from 0 to 7 and a grade from A+ to C, with the criteria explained." },
      { before: "You stay glued to the chart so you don't miss the chance.", after: "You set an alert and the notification arrives when the setup is created, and on every target or stop." },
    ],

    seeTitle: "What it does, at a glance",
    seeSub: "Five elements on the chart, all already in place. The numbers match the ones on the drawing.",
    see: [
      { t: "Liquidity level and sweep", d: "The highs and lows not yet taken: when price pushes through one and closes back on the other side a triangle appears and the setup goes under observation." },
      { t: "The CHoCH with displacement", d: "Price breaks the last internal swing with a strong candle or by leaving an FVG: it's the confirmation of the change of direction." },
      { t: "The profit box", d: "The green zone from entry to TP3: you instantly see where the trade wants to go and the three targets." },
      { t: "The risk box", d: "The red zone from entry to the stop, beyond the sweep: you instantly see how much you risk, before you decide." },
      { t: "Entry, SL and TP1-2-3 with prices", d: "Labelled lines on the right, each with its price and distance in R, plus the header with direction and grade." },
    ],

    howTitle: "From market to trade, in three steps",
    howSub: "It all happens on your TradingView chart, with nothing to connect.",
    steps: [
      { t: "Price takes the liquidity", d: "It pushes through a high or a low and closes on the other side: the indicator marks the sweep and starts watching." },
      { t: "The structure changes", d: "Price breaks the last internal swing with displacement: the indicator calculates entry, stop and three targets and draws the trade." },
      { t: "Read the box and decide", d: "Entry, stop, targets, score and grade are already on the chart. Whether to place the order is up to you." },
    ],

    modesTitle: "Choose how you want to set the targets",
    modesSub: "The three take profits are calculated in multiples of risk (R, the distance between entry and stop). After TP1 the stop moves to breakeven, after TP2 it moves up to TP1.",
    modes: [
      { name: "Targets on liquidity", tag: "Default", tps: [1.4, 2.6, 4], d: "TP1 on the first useful liquidity, TP3 on the furthest level between 2R and 6R, TP2 in between. Example values." },
      { name: "R multiples", tag: "Fixed", tps: [1, 2, 3], d: "Three targets at 1R, 2R and 3R (adjustable), independent of the liquidity levels." },
      { name: "Distant liquidity", tag: "Ambitious", tps: [2, 4, 6], d: "If the furthest level is worth up to 6R (the default maximum) TP3 goes there." },
      { name: "With fallback to multiples", tag: "Option", tps: [1, 2, 3], d: "If there's no useful liquidity, instead of discarding the setup it uses the fixed multiples." },
    ],
    modesSlLabel: "Stop",
    modesNote: "Illustrative examples. The stop is always beyond the sweep, with an ATR buffer, and never tighter than 0.5 x ATR.",

    featTitle: "Everything that's inside",
    feats: [
      { icon: "layers", t: "TradingView-style Position Box", d: "Risk and profit boxes with entry, SL, TP1, TP2 and TP3 on the right, and the drawing deletes itself when the trade closes." },
      { icon: "sliders", t: "Automatic multi-timeframe", d: "Higher-timeframe bias, premium/discount and levels, picked by itself from the chart, from M1 to weekly." },
      { icon: "target", t: "Confluence score", d: "Bias, premium/discount, displacement, FVG, volume profile, support and resistance, killzone: one point each, threshold up to you." },
      { icon: "chart", t: "Volume profile and killzone", d: "POC, VAH and VAL as confluence and targets, London and New York windows as an optional filter." },
      { icon: "bell", t: "Ready-made alerts, JSON too", d: "New LONG or SHORT setup, order filled, target hit, stop; and JSON messages for a webhook, for example a Telegram bot." },
      { icon: "palette", t: "Fully customisable", d: "Entry type, buffer, targets, colours, label size and what to show: every element switches on or off." },
    ],

    alertsTitle: "Get the alert. You decide.",
    alertsSub: "You don't need to stay in front of the chart: the TradingView alert arrives when the setup is created and on every target or stop, on your phone too.",
    alertsPoints: [
      "Notification on your phone, computer or by email, with TradingView alerts",
      "A JSON message with event, symbol, timeframe, entry, stop, three targets, grade and result in R",
      "To connect a bot, for example Telegram, you need a TradingView plan that allows webhooks",
    ],
    alertsSampleLabel: "Example of the JSON message",

    demoTitle: "An example with numbers",
    demoSub: "A long and a short on gold with targets on liquidity, and an example with fixed multiples on EURUSD. Switch tab to see them.",
    demoLabel: "Example of the levels the indicator draws",
    demoNote: "Illustrative example (stop beyond the sweep; targets on liquidity at 1.4R, 2.6R and 4.0R, or fixed multiples of 1R, 2R and 3R): not a real result nor a forecast.",
    levels: { sl: "Stop Loss", entry: "Entry", tp: "Take Profit", rr: "Risk : Reward" },

    honestTitle: "Honest by choice",
    honestSub: "We'd rather tell you what it doesn't do before you find out yourself.",
    honest: [
      { t: "No promise of results", d: "On this page you won't find backtests, win rates or profits: no indicator can guarantee them. An A+ grade is not a probability." },
      { t: "The statistics are a simulation", d: "The panel simulates trades on the chart with no spread or slippage: it helps you understand the logic, not predict results." },
      { t: "It doesn't place orders", d: "The indicator draws setups and levels. Execution, position size and every decision are yours." },
      { t: "There isn't always a setup", d: "If sweep, CHoCH and confluence aren't there, nothing appears: in sideways markets a long time can pass without a setup." },
      { t: "Try it without risk first", d: "Use it on a demo account or in replay and check the levels are what you expect on your broker." },
    ],

    priceTitle: "One payment, yours forever",
    priceLine: "one-time payment · lifetime access · instant delivery",
    priceBullets: ["Full source code (.pine), to paste into the Pine Editor", "Step-by-step install and usage guide", "No subscription, no hidden costs"],
    stickyCta: "Buy now",

    moreTitle: "Full description",
    faqTitle: "Frequently asked questions",
    finalTitle: "Bring the already-drawn setup to your chart",
    finalSub: "Paste the code, add it to the chart and in five minutes you have sweeps, CHoCH, the trade box and alerts.",
    risk: "Trading involves the risk of losing your capital. This indicator is a technical-analysis tool, not a promise of profit nor financial advice. Past results do not guarantee future results.",
  },
};

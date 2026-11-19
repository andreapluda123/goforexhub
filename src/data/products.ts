import { Locale } from "@/i18n/config";

export type ProductKey = "zone-trader-xau";
export const PRODUCT_KEYS: ProductKey[] = ["zone-trader-xau"];

export const PRODUCT_SLUGS: Record<ProductKey, Record<Locale, string>> = {
  "zone-trader-xau": { it: "zone-trader-xau", en: "zone-trader-xau" },
};

// Il prodotto e' dal 2026-11-19 "Infinity SMC Liquidity Model · 3 TP" (prima: "VIDYA XAU M30 v4"); la chiave e l'indirizzo "zone-trader-xau"
// restano gli stessi (link, acquisti gia' registrati). Chi ha comprato prima di quella data continua a ricevere VIDYA (vedi lib/products/sources.ts).
// Il vecchio indicatore (Confluence Trend Signals) reindirizza qui (vedi next.config.ts).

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

// Testo del consenso richiesto PRIMA dell'acquisto per escludere legalmente il diritto di recesso
// di 14 giorni sui contenuti digitali (art. 59, comma 1, lett. o) Codice del Consumo): il cliente deve
// acconsentire espressamente all'esecuzione immediata e dichiarare di essere consapevole di perdere così
// il recesso. Un semplice testo "non rimborsabile" in pagina non basta: serve un consenso attivo (checkbox).
export const REFUND_CONSENT: Record<Locale, { checkbox: string; note: string }> = {
  it: {
    checkbox:
      "Richiedo espressamente l'esecuzione immediata del servizio e sono consapevole che, trattandosi di contenuto digitale, perderò così il diritto di recesso di 14 giorni (art. 59, comma 1, lett. o del Codice del Consumo).",
    note:
      "Il prodotto è un contenuto digitale a consegna immediata: una volta ricevuto il codice, non è previsto il diritto di recesso di 14 giorni, in base all'art. 59 del Codice del Consumo, perché acconsenti espressamente all'esecuzione immediata (vedi la casella sopra). Resta comunque valida la garanzia legale di conformità per eventuali difetti reali del prodotto rispetto a quanto descritto.",
  },
  en: {
    checkbox:
      "I expressly request immediate performance of the service and I understand that, since this is digital content, I will thereby lose the 14-day right of withdrawal (Italian Consumer Code, Art. 59(1)(o)).",
    note:
      "This product is digital content delivered immediately: once you receive the code, the 14-day right of withdrawal under the Italian Consumer Code (Art. 59) does not apply, because you expressly consent to immediate performance (see the checkbox above). The statutory legal warranty for genuine defects against the description still applies.",
  },
};

// Prezzo in centesimi, unica fonte di verità (usato sia nel checkout Stripe sia nella pagina prodotto).
export const PRODUCT_PRICE_CENTS: Record<ProductKey, number> = {
  "zone-trader-xau": 5000,
};
export const PRODUCT_CURRENCY = "eur";

export const PRODUCTS: Record<ProductKey, Record<Locale, ProductCopy>> = {
  "zone-trader-xau": {
    it: {
      title: "Infinity SMC Liquidity Model · 3 TP — indicatore TradingView per Smart Money Concepts con position box",
      shortTitle: "Infinity SMC 3TP",
      description:
        "Indicatore Pine Script v6 per TradingView che cerca il setup sweep di liquidità, CHoCH con displacement e ritorno su FVG, Order Block o OTE. Disegna il trade come lo strumento Long/Short Position: box di rischio e di profitto, entry, stop oltre lo sweep e tre take profit sulla liquidità. Multitimeframe, da M1 a settimanale. Codice sorgente completo.",
      intro: [
        "Infinity SMC Liquidity Model · 3 TP non è un incrocio di medie: ragiona sulla liquidità, come nei Smart Money Concepts. Segna i massimi e i minimi non ancora presi, aspetta che il prezzo ne bucchi uno e chiuda dall'altra parte (sweep), poi cerca il cambio di struttura (CHoCH) con una candela forte o un FVG. Solo allora propone il trade, con un ordine limit sul 50% del FVG, sull'Order Block o sull'OTE.",
        "Il trade viene disegnato come lo strumento Long/Short Position di TradingView: un box rosso di rischio e uno verde di profitto, con entry, stop loss e tre take profit, ciascuno con prezzo e distanza in R. Lo stop è oltre lo sweep; i target sono sulla liquidità opposta (rapporto rischio/rendimento dinamico) oppure a multipli fissi di R. Dopo TP1 lo stop va a breakeven, dopo TP2 sale su TP1, e quando il trade finisce il disegno si cancella da solo.",
        "Ogni setup riceve un punteggio di confluenza da 0 a 7 (bias del timeframe superiore, premium/discount, displacement, FVG, volume profile, supporti e resistenze, killzone) e un grado da A+ a C. In modalità Auto il contesto si adatta al grafico, quindi lo stesso indicatore va bene dallo scalping a M1 allo swing sul giornaliero o sul settimanale. Al pagamento ricevi subito il codice sorgente completo (.pine): lo incolli nel Pine Editor di TradingView e lo applichi al grafico. Non apre ordini: è uno strumento di analisi, le decisioni restano tue.",
      ],
      features: [
        "Modello in tre tempi: sweep di liquidità, CHoCH con displacement, ritorno su FVG 50%, Order Block o OTE (o entry a mercato)",
        "Liquidità mappata sugli swing non ancora presi e sul massimo/minimo del giorno, della settimana o del mese precedente",
        "Position Box in stile TradingView: box rosso di rischio e verde di profitto, con entry, SL, TP1, TP2 e TP3, prezzi e distanze in R",
        "Stop oltre lo sweep con buffer in ATR; tre target sulla liquidità opposta (RR dinamico, da 2R a 6R sul TP3) oppure a multipli fissi di R",
        "Gestione del trade: stop a breakeven dopo TP1, stop su TP1 dopo TP2, ordine limit annullato se scade o se il prezzo parte senza entry",
        "Il disegno si cancella quando il trade chiude (TP3, stop, stop protetto o ordine annullato), oppure resta, oppure lascia solo l'esito in R",
        "Multitimeframe automatico: bias, premium/discount e livelli del timeframe superiore, da M1 a settimanale; nessun segnale ridisegnato",
        "Punteggio di confluenza da 0 a 7 e grado A+, A, B, C; soglia minima modificabile",
        "Volume profile con POC, VAH e VAL come confluenza e come possibili target, e killzone di Londra e New York",
        "Pannello con bias, zona, stato del setup e statistiche di una simulazione sul grafico",
        "Avvisi pronti (nuovo setup LONG e SHORT, ordine attivato, target preso, stop) e messaggi in JSON per un webhook, per esempio per un bot Telegram",
      ],
      faq: [
        {
          q: "Come ricevo l'indicatore dopo il pagamento?",
          a: "Subito dopo il pagamento vedi il codice sorgente completo in questa pagina, con una guida all'installazione, un pulsante per copiarlo e uno per scaricarlo, e lo ricevi anche via email se è attiva. Lo incolli nel Pine Editor di TradingView (Pine Editor > Nuovo script vuoto > incolla > Aggiungi al grafico).",
        },
        {
          q: "Su quali mercati e timeframe funziona?",
          a: "Su qualsiasi mercato disponibile su TradingView e dal grafico a 1 minuto al settimanale. In modalità Auto il timeframe di contesto si adatta (M1 usa M15, M5 usa H1, M15-H1 usano H4, H2-H4 usano D, D usa W, W usa M). Gli stop e i target sono in ATR e in multipli di R, quindi non dipendono dal prezzo del mercato. Provalo comunque sul simbolo e sul feed dati che userai davvero.",
        },
        {
          q: "Serve TradingView a pagamento?",
          a: "No, funziona anche con un account TradingView gratuito: basta poterlo incollare nel Pine Editor. Il piano gratuito limita il numero di indicatori per grafico e lo storico disponibile.",
        },
        {
          q: "I segnali possono cambiare o sparire?",
          a: "No: il setup nasce solo a candela chiusa e si usano solo swing confermati e dati del timeframe superiore a candela chiusa. Dopo la nascita i livelli restano quelli, e cambiano solo come stop protetto dopo i target. Quando il trade finisce il disegno si cancella (puoi scegliere di lasciarlo).",
        },
        {
          q: "Che cosa significano i tre take profit?",
          a: "Sono tre target sulla liquidità opposta. TP1 sulla prima liquidità utile (almeno 1R), TP3 sul draw on liquidity più lontano tra 2R e 6R, TP2 in mezzo. In alternativa puoi usare multipli fissi di R (1R, 2R e 3R di default). Dopo TP1 lo stop va a breakeven e dopo TP2 sale su TP1.",
        },
        {
          q: "Le statistiche del pannello sono un backtest?",
          a: "No. Sono una simulazione eseguita sul grafico con lo storico che TradingView carica: non tiene conto di spread, commissioni e slippage, dipende dal numero di candele disponibili e dal tuo piano TradingView. Non sono una prova che l'indicatore sia redditizio e non vanno lette come un risultato.",
        },
        {
          q: "Posso collegare gli avvisi a un bot o a un webhook?",
          a: "Sì: attivando i messaggi in JSON, ogni evento (nuovo setup, ordine attivato, TP1, TP2, TP3, stop, annullamento) arriva con simbolo, timeframe, direzione, entry, stop, take profit, grado e risultato in R. Serve un piano TradingView che consenta i webhook. L'indicatore non apre ordini: l'esecuzione resta a te.",
        },
        {
          q: "È un segnale garantito?",
          a: "No. È uno strumento che disegna setup e livelli secondo regole oggettive, non una promessa di profitto né consulenza finanziaria. Il grado e il punteggio non sono una probabilità di successo. I risultati passati non garantiscono quelli futuri e il trading comporta il rischio di perdere il capitale.",
        },
        {
          q: "Posso chiedere un rimborso?",
          a: "No: essendo un contenuto digitale a consegna immediata, acconsentendo all'acquisto rinunci espressamente al diritto di recesso di 14 giorni (art. 59, comma 1, lett. o del Codice del Consumo). Resta valida la garanzia legale di conformità se il prodotto risultasse effettivamente difettoso rispetto a quanto descritto in questa pagina.",
        },
      ],
    },
    en: {
      title: "Infinity SMC Liquidity Model · 3 TP — TradingView indicator for Smart Money Concepts with position box",
      shortTitle: "Infinity SMC 3TP",
      description:
        "Pine Script v6 indicator for TradingView that looks for the liquidity sweep, CHoCH with displacement and return to an FVG, Order Block or OTE setup. It draws the trade like the Long/Short Position tool: risk and profit boxes, entry, a stop beyond the sweep and three take profits on liquidity. Multi-timeframe, from M1 to weekly. Full source code.",
      intro: [
        "Infinity SMC Liquidity Model · 3 TP isn't a moving-average crossover: it reasons about liquidity, as in Smart Money Concepts. It marks the highs and lows that haven't been taken yet, waits for price to push through one and close back on the other side (a sweep), then looks for the change of structure (CHoCH) with a strong candle or an FVG. Only then does it offer the trade, with a limit order at 50% of the FVG, at the Order Block or at the OTE.",
        "The trade is drawn like TradingView's Long/Short Position tool: a red risk box and a green profit box, with entry, stop loss and three take profits, each with its price and distance in R. The stop is beyond the sweep; the targets sit on the opposite liquidity (dynamic risk/reward) or at fixed R multiples. After TP1 the stop moves to breakeven, after TP2 it moves up to TP1, and when the trade ends the drawing deletes itself.",
        "Each setup gets a confluence score from 0 to 7 (higher-timeframe bias, premium/discount, displacement, FVG, volume profile, support and resistance, killzone) and a grade from A+ to C. In Auto mode the context adapts to the chart, so the same indicator suits scalping on M1 as well as swing trading on the daily or weekly. As soon as you pay you get the full source code (.pine): paste it into TradingView's Pine Editor and apply it to your chart. It doesn't place orders: it's an analysis tool, the decisions stay yours.",
      ],
      features: [
        "Three-step model: liquidity sweep, CHoCH with displacement, return to FVG 50%, Order Block or OTE (or a market entry)",
        "Liquidity mapped on swings not yet taken and on the previous day's, week's or month's high/low",
        "TradingView-style Position Box: red risk box and green profit box, with entry, SL, TP1, TP2 and TP3, prices and distances in R",
        "Stop beyond the sweep with an ATR buffer; three targets on the opposite liquidity (dynamic RR, 2R to 6R on TP3) or at fixed R multiples",
        "Trade management: stop to breakeven after TP1, stop to TP1 after TP2, limit order cancelled if it expires or price takes off without entry",
        "The drawing is deleted when the trade closes (TP3, stop, protected stop or cancelled order), or stays, or leaves only the result in R",
        "Automatic multi-timeframe: higher-timeframe bias, premium/discount and levels, from M1 to weekly; no repainted signals",
        "Confluence score from 0 to 7 and grade A+, A, B, C; minimum threshold adjustable",
        "Volume profile with POC, VAH and VAL as confluence and as possible targets, and London and New York killzones",
        "Panel with bias, zone, setup state and statistics from a simulation on the chart",
        "Ready-made alerts (new LONG and SHORT setup, order filled, target hit, stop) and JSON messages for a webhook, for example for a Telegram bot",
      ],
      faq: [
        {
          q: "How do I get the indicator after paying?",
          a: "Right after payment you see the full source code on this page, with an install guide, a button to copy it and one to download it, and you also get it by email when enabled. Paste it into TradingView's Pine Editor (Pine Editor > New blank script > paste > Add to chart).",
        },
        {
          q: "Which markets and timeframes does it work on?",
          a: "Any market available on TradingView and from the 1-minute chart to the weekly. In Auto mode the context timeframe adapts (M1 uses M15, M5 uses H1, M15-H1 use H4, H2-H4 use D, D uses W, W uses M). Stops and targets are in ATR and R multiples, so they don't depend on the market's price level. Still, try it on the symbol and data feed you'll actually use.",
        },
        {
          q: "Do I need a paid TradingView plan?",
          a: "No, it also works with a free TradingView account: you only need to be able to paste it into the Pine Editor. The free plan limits the number of indicators per chart and the available history.",
        },
        {
          q: "Can signals change or disappear?",
          a: "No: the setup is only created on a closed candle and only confirmed swings and higher-timeframe data from the closed candle are used. Once created, the levels stay the same, and only change as a protected stop after the targets. When the trade ends the drawing is deleted (you can choose to keep it).",
        },
        {
          q: "What do the three take profits mean?",
          a: "They're three targets on the opposite liquidity. TP1 on the first useful liquidity (at least 1R), TP3 on the furthest draw on liquidity between 2R and 6R, TP2 in between. Alternatively you can use fixed R multiples (1R, 2R and 3R by default). After TP1 the stop moves to breakeven and after TP2 it moves up to TP1.",
        },
        {
          q: "Are the panel statistics a backtest?",
          a: "No. They are a simulation run on the chart with the history TradingView loads: it ignores spread, commissions and slippage, depends on the number of candles available and on your TradingView plan. They are not proof that the indicator is profitable and shouldn't be read as a result.",
        },
        {
          q: "Can I connect the alerts to a bot or webhook?",
          a: "Yes: when you switch on JSON messages, every event (new setup, order filled, TP1, TP2, TP3, stop, cancellation) arrives with symbol, timeframe, side, entry, stop, take profits, grade and result in R. You need a TradingView plan that allows webhooks. The indicator doesn't place orders: execution is up to you.",
        },
        {
          q: "Is it a guaranteed signal?",
          a: "No. It's a tool that draws setups and levels according to objective rules, not a promise of profit nor financial advice. The grade and score are not a probability of success. Past results don't guarantee future ones and trading carries the risk of losing your capital.",
        },
        {
          q: "Can I ask for a refund?",
          a: "No: since this is digital content delivered immediately, by consenting at purchase you expressly waive the 14-day right of withdrawal (Italian Consumer Code, Art. 59(1)(o)). The statutory legal warranty still applies if the product turns out to be genuinely defective compared to what's described on this page.",
        },
      ],
    },
  },
};

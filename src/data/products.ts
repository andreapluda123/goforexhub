import { Locale } from "@/i18n/config";

export type ProductKey = "zone-trader-xau";
export const PRODUCT_KEYS: ProductKey[] = ["zone-trader-xau"];

export const PRODUCT_SLUGS: Record<ProductKey, Record<Locale, string>> = {
  "zone-trader-xau": { it: "zone-trader-xau", en: "zone-trader-xau" },
};

// Il prodotto e' ora "VIDYA XAU M30 v4"; la chiave e l'indirizzo "zone-trader-xau" restano gli stessi (link, acquisti gia' registrati).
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
      title: "VIDYA XAU M30 v4 — indicatore TradingView per l'oro con Position Box",
      shortTitle: "VIDYA XAU M30 v4",
      description:
        "Indicatore Pine Script v6 per TradingView che segnala BUY e SELL quando il prezzo incrocia la media adattiva VIDYA sull'oro (XAUUSD, pensato per il grafico a 30 minuti) e disegna il trade come lo strumento Long/Short Position: box di rischio e profitto, entry, stop loss e take profit. Codice sorgente completo.",
      intro: [
        "VIDYA (Variable Index Dynamic Average) è una media mobile adattiva: calcolata sul momentum delle chiusure (periodo 20 di default), scorre veloce quando il mercato ha direzione e rallenta quando è laterale. Quando una candela chiude sopra la linea venendo da sotto compare un segnale BUY, quando chiude sotto venendo da sopra compare un segnale SELL. Il segnale nasce solo a candela chiusa, quindi non cambia dopo aver ricaricato il grafico.",
        "Insieme al segnale l'indicatore disegna il trade come lo strumento Long/Short Position di TradingView: una zona verde di profitto e una rossa di rischio che si allungano finché il trade è aperto, con le linee e i prezzi di entry, stop loss e take profit e una scheda riassuntiva. Lo stop loss è a distanza fissa in prezzo (9,2 di default, cioè 92 pips sull'oro) e ci sono quattro modalità di take profit: singolo (3 volte lo stop di default), tre TP simmetrici, tre TP asimmetrici, oppure singolo con trailing stop.",
        "Puoi limitare i segnali a una direzione (solo acquisti o solo vendite), ai giorni della settimana e a una fascia oraria, e ricevere avvisi di TradingView con un messaggio in formato JSON. Un pannello mostra le statistiche di una simulazione sul grafico. Al pagamento ricevi subito il codice sorgente completo (.pine): lo incolli nel Pine Editor di TradingView e lo applichi al grafico. I valori predefiniti sono pensati per XAUUSD a 30 minuti; per altri mercati si adatta la distanza dello stop dalle impostazioni.",
      ],
      features: [
        "Media adattiva VIDYA (periodo e traslazione configurabili) tracciata sul grafico",
        "Segnale BUY / SELL all'incrocio tra la chiusura e la linea VIDYA, solo a candela chiusa",
        "Position Box in stile TradingView: zona di profitto verde e zona di rischio rossa, con linee e prezzi di entry, SL e TP e una scheda riassuntiva",
        "Stop loss a distanza fissa in prezzo (9,2 di default, 92 pips sull'oro)",
        "Quattro modalità di take profit: singolo (3 volte lo stop), 3 TP simmetrici (1x, 2x, 3x), 3 TP asimmetrici (2x, 3x, 5x), singolo con trailing stop; moltiplicatori modificabili",
        "Filtri: direzione (acquisti e/o vendite), giorni della settimana e fascia oraria",
        "Una sola operazione alla volta: finché il trade non arriva a stop o a target non parte un nuovo segnale",
        "Pannello di statistiche con operazioni, esiti completi / parziali / perdenti, percentuale di successo, aspettativa e risultato totale in R (simulazione sul grafico)",
        "Avvisi BUY e SELL pronti, con messaggio JSON (simbolo, timeframe, modalità, entry, SL, TP) utilizzabile con un webhook",
        "Colori e visualizzazioni (box, linee, etichette, scheda, pannello) attivabili e personalizzabili",
      ],
      faq: [
        {
          q: "Come ricevo l'indicatore dopo il pagamento?",
          a: "Subito dopo il pagamento vedi il codice sorgente completo in questa pagina, con un pulsante per copiarlo o scaricarlo, e lo ricevi anche via email se è attiva. Lo incolli nel Pine Editor di TradingView (Pine Editor > Nuovo script vuoto > incolla > Aggiungi al grafico).",
        },
        {
          q: "Su quale mercato e timeframe funziona?",
          a: "È pensato per XAUUSD sul grafico a 30 minuti, con lo stop a 9,2 in prezzo (92 pips sull'oro). Puoi usarlo su altri timeframe o strumenti, ma lo stop è una distanza fissa in prezzo: su un mercato con prezzi e volatilità diversi devi adattarla dalle impostazioni.",
        },
        {
          q: "Serve TradingView a pagamento?",
          a: "No, funziona anche con un account TradingView gratuito: basta poterlo incollare nel Pine Editor.",
        },
        {
          q: "I segnali possono cambiare mentre la candela è aperta?",
          a: "No: il segnale nasce solo a candela chiusa, quando la chiusura incrocia la linea VIDYA, e poi non cambia. Quando crei l'avviso scegli la frequenza \"Una volta per chiusura barra\".",
        },
        {
          q: "Che cosa sono le quattro modalità di take profit?",
          a: "\"Single TP\": un solo take profit a 3 volte lo stop (1:3). \"3 TP symmetric\": tre take profit a 1, 2 e 3 volte lo stop. \"3 TP asymmetric\": tre take profit a 2, 3 e 5 volte lo stop. \"Single TP + trailing\": un take profit singolo con uno stop mobile che si attiva a 1,5 volte lo stop e segue il prezzo a distanza pari allo stop. I moltiplicatori si possono cambiare.",
        },
        {
          q: "Le statistiche del pannello sono un backtest?",
          a: "No. Sono una simulazione eseguita sul grafico con lo storico che TradingView carica: non tiene conto di spread, commissioni e slippage, dipende dal numero di candele disponibili e dal tuo piano TradingView. Non sono una prova che l'indicatore sia redditizio e non vanno lette come un risultato.",
        },
        {
          q: "Posso collegare gli avvisi a un bot o a un webhook?",
          a: "Gli avvisi dell'indicatore inviano un messaggio in formato JSON con simbolo, timeframe, modalità, direzione, entry, stop loss e take profit, che puoi usare con un webhook di TradingView (serve un piano TradingView che li consenta). L'indicatore non apre ordini: l'esecuzione resta a te.",
        },
        {
          q: "È un segnale garantito?",
          a: "No. È uno strumento che disegna segnali e livelli secondo regole oggettive, non una promessa di profitto né consulenza finanziaria. I risultati passati non garantiscono quelli futuri e il trading comporta il rischio di perdere il capitale.",
        },
        {
          q: "Posso chiedere un rimborso?",
          a: "No: essendo un contenuto digitale a consegna immediata, acconsentendo all'acquisto rinunci espressamente al diritto di recesso di 14 giorni (art. 59, comma 1, lett. o del Codice del Consumo). Resta valida la garanzia legale di conformità se il prodotto risultasse effettivamente difettoso rispetto a quanto descritto in questa pagina.",
        },
      ],
    },
    en: {
      title: "VIDYA XAU M30 v4 — TradingView indicator for gold with Position Box",
      shortTitle: "VIDYA XAU M30 v4",
      description:
        "Pine Script v6 indicator for TradingView that signals BUY and SELL when price crosses the VIDYA adaptive average on gold (XAUUSD, built for the 30-minute chart) and draws the trade like the Long/Short Position tool: risk and profit boxes, entry, stop loss and take profit. Full source code.",
      intro: [
        "VIDYA (Variable Index Dynamic Average) is an adaptive moving average: calculated from the momentum of closes (20 periods by default), it runs fast when the market is trending and slows down when it is sideways. When a candle closes above the line coming from below a BUY signal appears; when it closes below coming from above a SELL signal appears. The signal is only created on a closed candle, so it doesn't change after you reload the chart.",
        "Along with the signal the indicator draws the trade like TradingView's Long/Short Position tool: a green profit zone and a red risk zone that extend while the trade is open, with lines and prices for entry, stop loss and take profit and a summary card. The stop loss is a fixed distance in price (9.2 by default, i.e. 92 pips on gold) and there are four take profit modes: single (3 times the stop by default), three symmetric TPs, three asymmetric TPs, or single with a trailing stop.",
        "You can limit signals to one direction (longs only or shorts only), to weekdays and to a time window, and get TradingView alerts with a JSON message. A panel shows the statistics of a simulation on the chart. As soon as you pay you get the full source code (.pine): paste it into TradingView's Pine Editor and apply it to your chart. Defaults are built for XAUUSD on 30 minutes; for other markets adjust the stop distance in the settings.",
      ],
      features: [
        "VIDYA adaptive average (period and shift configurable) plotted on the chart",
        "BUY / SELL signal when the close crosses the VIDYA line, on a closed candle only",
        "TradingView-style Position Box: green profit zone and red risk zone, with lines and prices for entry, SL and TP and a summary card",
        "Stop loss at a fixed distance in price (9.2 by default, 92 pips on gold)",
        "Four take profit modes: single (3 times the stop), 3 symmetric TPs (1x, 2x, 3x), 3 asymmetric TPs (2x, 3x, 5x), single with trailing stop; multipliers adjustable",
        "Filters: direction (buys and/or sells), weekdays and trading hours",
        "One trade at a time: until the trade reaches the stop or a target no new signal starts",
        "Statistics panel with trades, full / partial / losing outcomes, win rate, expectancy and total result in R (simulation on the chart)",
        "Ready-made BUY and SELL alerts, with a JSON message (symbol, timeframe, mode, entry, SL, TP) usable with a webhook",
        "Colours and visuals (boxes, lines, labels, card, panel) switchable and customisable",
      ],
      faq: [
        {
          q: "How do I get the indicator after paying?",
          a: "Right after payment you see the full source code on this page, with a button to copy or download it, and you also get it by email when enabled. Paste it into TradingView's Pine Editor (Pine Editor > New blank script > paste > Add to chart).",
        },
        {
          q: "Which market and timeframe does it work on?",
          a: "It is built for XAUUSD on the 30-minute chart, with the stop at 9.2 in price (92 pips on gold). You can use it on other timeframes or instruments, but the stop is a fixed distance in price: on a market with different prices and volatility you need to adapt it in the settings.",
        },
        {
          q: "Do I need a paid TradingView plan?",
          a: "No, it works with a free TradingView account too — you just need to be able to paste it into the Pine Editor.",
        },
        {
          q: "Can signals change while the candle is open?",
          a: "No: the signal is only created on a closed candle, when the close crosses the VIDYA line, and then it doesn't change. When you create the alert choose the \"Once per bar close\" frequency.",
        },
        {
          q: "What are the four take profit modes?",
          a: "\"Single TP\": one take profit at 3 times the stop (1:3). \"3 TP symmetric\": three take profits at 1, 2 and 3 times the stop. \"3 TP asymmetric\": three take profits at 2, 3 and 5 times the stop. \"Single TP + trailing\": a single take profit with a trailing stop that activates at 1.5 times the stop and follows price at a distance equal to the stop. Multipliers can be changed.",
        },
        {
          q: "Are the panel statistics a backtest?",
          a: "No. They are a simulation run on the chart with the history TradingView loads: it ignores spread, commissions and slippage, and depends on how many candles are available and on your TradingView plan. They are not proof that the indicator is profitable and should not be read as a result.",
        },
        {
          q: "Can I connect the alerts to a bot or a webhook?",
          a: "The indicator's alerts send a JSON message with symbol, timeframe, mode, direction, entry, stop loss and take profit, which you can use with a TradingView webhook (you need a TradingView plan that allows them). The indicator does not place orders: execution is up to you.",
        },
        {
          q: "Is it a guaranteed signal?",
          a: "No. It's a tool that draws signals and levels from objective rules, not a promise of profit nor financial advice. Past results do not guarantee future results and trading involves the risk of losing your capital.",
        },
        {
          q: "Can I get a refund?",
          a: "No: since this is digital content delivered immediately, by consenting at purchase you expressly waive the 14-day right of withdrawal (Italian Consumer Code, Art. 59(1)(o)). The statutory legal warranty still applies if the product turns out to be genuinely defective compared to what's described on this page.",
        },
      ],
    },
  },
};

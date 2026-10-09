import { Locale } from "@/i18n/config";

export type ProductKey = "zone-trader-xau";
export const PRODUCT_KEYS: ProductKey[] = ["zone-trader-xau"];

export const PRODUCT_SLUGS: Record<ProductKey, Record<Locale, string>> = {
  "zone-trader-xau": { it: "zone-trader-xau", en: "zone-trader-xau" },
};

// Il vecchio indicatore (Confluence Trend Signals) e' stato sostituito: il suo indirizzo reindirizza al nuovo (vedi next.config.ts).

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
      title: "Zone Trader XAU — indicatore TradingView per zone sull'oro",
      shortTitle: "Zone Trader XAU",
      description:
        "Indicatore Pine Script v6 per TradingView che disegna le zone di domanda e offerta dopo i movimenti impulsivi dell'oro (XAUUSD), segnala il primo ritorno sulla zona e traccia entry, stop loss e tre take profit. Codice sorgente completo.",
      intro: [
        "Zone Trader XAU cerca le candele impulsive (di default con corpo di almeno 150 pips, cioè 15 $ sull'oro) e disegna sul grafico la zona di domanda o di offerta formata dall'ultima candela contraria che le precede. Le zone restano valide per un numero di candele configurabile e vengono rimosse quando il prezzo le invalida.",
        "Al primo ritorno del prezzo su una zona valida compare un triangolo e puoi ricevere un avviso. L'indicatore traccia anche il piano di trade: entry, stop loss (fisso in pips oppure oltre la zona) e tre take profit. Il bersaglio finale (TP3) può essere la zona opposta più vicina oppure un rapporto rischio/rendimento fisso (3 di default); TP1 e TP2 stanno a un terzo e a due terzi del percorso verso il TP3.",
        "Al pagamento ricevi subito il codice sorgente completo (.pine): lo incolli nel Pine Editor di TradingView e lo applichi al grafico. I valori predefiniti sono pensati per XAUUSD (1 pip = 0,10 $); per altri mercati si adattano dalle impostazioni.",
      ],
      features: [
        "Zone di domanda e offerta dopo candele impulsive (soglia in pips configurabile)",
        "Base della zona scelta tra le ultime candele contrarie prima dell'impulso",
        "Età massima, numero massimo di zone per lato e invalidazione a chiusura o a ombra, con margine opzionale",
        "Segnale di primo ritorno sulla zona (triangolo) e avvisi pronti per BUY e SELL",
        "Piano di trade sul grafico: entry (chiusura, metà zona o bordo), stop fisso o oltre la zona, TP1 / TP2 / TP3",
        "Modalità take profit: RR fisso, zona su zona, oppure zona su zona con ripiego sull'RR (predefinita)",
        "Bersaglio sulla zona opposta più vicina, con RR minimo e margine in pips configurabili",
        "Il piano si chiude quando il prezzo colpisce il TP3 o lo stop (le linee spariscono); se il TP3 era una zona opposta, quella zona diventa mitigata (grigia)",
        "Pannello di stato con zone fresche e mitigate e i parametri in uso",
      ],
      faq: [
        {
          q: "Come ricevo l'indicatore dopo il pagamento?",
          a: "Subito dopo il pagamento vedi il codice sorgente completo in questa pagina, con un pulsante per copiarlo o scaricarlo, e lo ricevi anche via email se è attiva. Lo incolli nel Pine Editor di TradingView (Pine Editor > Nuovo script vuoto > incolla > Aggiungi al grafico).",
        },
        {
          q: "Su quale mercato e timeframe funziona?",
          a: "I valori predefiniti sono tarati sull'oro (XAUUSD, 1 pip = 0,10 $) e sono pensati per grafici intraday. Su altri mercati o timeframe devi adattare la dimensione del pip e la soglia dell'impulso dalle impostazioni, altrimenti le zone non si formano o sono troppo numerose.",
        },
        {
          q: "Serve TradingView a pagamento?",
          a: "No, funziona anche con un account TradingView gratuito: basta poterlo incollare nel Pine Editor.",
        },
        {
          q: "I segnali possono cambiare mentre la candela è aperta?",
          a: "Sì: il ritorno sulla zona e l'invalidazione sono valutati anche sulla candela in formazione, quindi possono comparire o sparire finché la candela non chiude. Per avvisi più stabili, quando crei l'avviso scegli la frequenza \"Solo alla chiusura della barra\" e verifica sempre il grafico a candela chiusa.",
        },
        {
          q: "È un segnale garantito?",
          a: "No. È uno strumento che disegna zone e livelli secondo regole oggettive, non una promessa di profitto né consulenza finanziaria. I risultati passati non garantiscono quelli futuri e il trading comporta il rischio di perdere il capitale.",
        },
        {
          q: "Posso chiedere un rimborso?",
          a: "No: essendo un contenuto digitale a consegna immediata, acconsentendo all'acquisto rinunci espressamente al diritto di recesso di 14 giorni (art. 59, comma 1, lett. o del Codice del Consumo). Resta valida la garanzia legale di conformità se il prodotto risultasse effettivamente difettoso rispetto a quanto descritto in questa pagina.",
        },
      ],
    },
    en: {
      title: "Zone Trader XAU — TradingView indicator for gold zones",
      shortTitle: "Zone Trader XAU",
      description:
        "Pine Script v6 indicator for TradingView that draws supply and demand zones after impulsive gold (XAUUSD) moves, flags the first return to the zone and plots entry, stop loss and three take profits. Full source code.",
      intro: [
        "Zone Trader XAU looks for impulsive candles (by default with a body of at least 150 pips, i.e. $15 on gold) and draws on the chart the demand or supply zone formed by the last opposite candle before them. Zones stay valid for a configurable number of bars and are removed when price invalidates them.",
        "On the first return of price to a valid zone a triangle appears and you can get an alert. The indicator also plots the trade plan: entry, stop loss (fixed in pips or beyond the zone) and three take profits. The final target (TP3) can be the nearest opposite zone or a fixed risk/reward ratio (3 by default); TP1 and TP2 sit at one third and two thirds of the way to TP3.",
        "As soon as you pay you get the full source code (.pine): paste it into TradingView's Pine Editor and apply it to your chart. Defaults are tuned for XAUUSD (1 pip = $0.10); for other markets adjust them in the settings.",
      ],
      features: [
        "Demand and supply zones after impulsive candles (threshold in pips, configurable)",
        "Zone base picked from the last opposite candles before the impulse",
        "Maximum age, maximum zones per side and invalidation on close or wick, with an optional buffer",
        "First-return signal on the zone (triangle) and ready-made BUY and SELL alerts",
        "Trade plan on the chart: entry (close, zone midpoint or edge), fixed stop or beyond the zone, TP1 / TP2 / TP3",
        "Take profit mode: fixed RR, zone-to-zone, or zone-to-zone with RR fallback (default)",
        "Target on the nearest opposite zone, with configurable minimum RR and pip buffer",
        "The plan closes when price hits TP3 or the stop (the lines disappear); if TP3 was an opposite zone, that zone becomes mitigated (grey)",
        "Status dashboard with fresh and mitigated zones and the parameters in use",
      ],
      faq: [
        {
          q: "How do I get the indicator after paying?",
          a: "Right after payment you see the full source code on this page, with a button to copy or download it, and you also get it by email when enabled. Paste it into TradingView's Pine Editor (Pine Editor > New blank script > paste > Add to chart).",
        },
        {
          q: "Which market and timeframe does it work on?",
          a: "The defaults are tuned for gold (XAUUSD, 1 pip = $0.10) and for intraday charts. On other markets or timeframes you need to adapt the pip size and the impulse threshold in the settings, otherwise zones won't form or will be too many.",
        },
        {
          q: "Do I need a paid TradingView plan?",
          a: "No, it works with a free TradingView account too — you just need to be able to paste it into the Pine Editor.",
        },
        {
          q: "Can signals change while the candle is open?",
          a: "Yes: the return to a zone and the invalidation are also evaluated on the forming candle, so they can appear or disappear until the candle closes. For steadier alerts, when you create the alert choose the \"Once per bar close\" frequency and always confirm on the closed candle.",
        },
        {
          q: "Is it a guaranteed signal?",
          a: "No. It's a tool that draws zones and levels from objective rules, not a promise of profit nor financial advice. Past results do not guarantee future results and trading involves the risk of losing your capital.",
        },
        {
          q: "Can I get a refund?",
          a: "No: since this is digital content delivered immediately, by consenting at purchase you expressly waive the 14-day right of withdrawal (Italian Consumer Code, Art. 59(1)(o)). The statutory legal warranty still applies if the product turns out to be genuinely defective compared to what's described on this page.",
        },
      ],
    },
  },
};

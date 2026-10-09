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
        "Indicatore Pine Script v6 per TradingView che disegna sull'oro (XAUUSD) le zone di domanda e offerta nate da candele impulsive, mostra un'etichetta BUY o SELL quando il prezzo le tocca e traccia entry, stop loss e tre take profit. Codice sorgente completo.",
      intro: [
        "Zone Trader XAU cerca le candele impulsive su un timeframe sorgente a scelta (H4 di default; di default con corpo di almeno 150 pips, cioè 15 $ sull'oro) e disegna la zona di domanda o di offerta formata dall'ultima candela contraria che le precede. Le zone si calcolano sul timeframe sorgente anche se guardi un grafico più piccolo, restano valide per un numero di candele configurabile e vengono rimosse quando il prezzo le invalida.",
        "Quando il prezzo tocca una zona valida compare un'etichetta BUY o SELL e puoi ricevere un avviso. Insieme all'etichetta l'indicatore traccia il piano di trade: entry, stop loss (fisso in pips oppure oltre la zona) e tre take profit. Il bersaglio finale (TP3) può essere la zona opposta più vicina oppure un rapporto rischio/rendimento fisso (3 di default); TP1 e TP2 stanno a un terzo e a due terzi del percorso verso il TP3.",
        "Puoi limitare i segnali alla sola direzione che ti interessa (solo acquisti o solo vendite) e a una fascia oraria. Un filtro opzionale sul profilo di volume tiene solo le zone vicine a un nodo ad alto volume e lo segna sul grafico. Al pagamento ricevi subito il codice sorgente completo (.pine): lo incolli nel Pine Editor di TradingView e lo applichi al grafico. I valori predefiniti sono pensati per XAUUSD (1 pip = 0,10 $); per altri mercati si adattano dalle impostazioni.",
      ],
      features: [
        "Zone di domanda e offerta calcolate su un timeframe sorgente a scelta (H4 di default)",
        "Soglia dell'impulso in pips configurabile; base della zona scelta tra le ultime candele contrarie",
        "Età massima, numero massimo di zone per lato e invalidazione a chiusura o a ombra, con margine opzionale",
        "Etichetta BUY / SELL al primo contatto con la zona (un segnale per zona, opzionale) e avvisi pronti",
        "Filtro di direzione (entrambe, solo acquisti, solo vendite) e filtro di sessione oraria",
        "Filtro opzionale Volume profile: tiene solo le zone vicine a un nodo ad alto volume (HVN/POC) e lo segna sul grafico (\"SUPPORT + POC\" / \"RESISTANCE + POC\")",
        "Piano di trade sul grafico: entry (chiusura, metà zona o bordo), stop fisso o oltre la zona, TP1 / TP2 / TP3",
        "Modalità take profit: RR fisso, zona su zona, oppure zona su zona con ripiego sull'RR (predefinita)",
        "Il piano si chiude quando il prezzo colpisce il TP3 o lo stop; se il TP3 era una zona opposta, quella zona diventa mitigata (grigia)",
        "Pannello di stato opzionale (disattivato di default)",
      ],
      faq: [
        {
          q: "Come ricevo l'indicatore dopo il pagamento?",
          a: "Subito dopo il pagamento vedi il codice sorgente completo in questa pagina, con un pulsante per copiarlo o scaricarlo, e lo ricevi anche via email se è attiva. Lo incolli nel Pine Editor di TradingView (Pine Editor > Nuovo script vuoto > incolla > Aggiungi al grafico).",
        },
        {
          q: "Su quale mercato e timeframe funziona?",
          a: "I valori predefiniti sono tarati sull'oro (XAUUSD, 1 pip = 0,10 $): le zone si calcolano su H4 (modificabile) e puoi guardare il grafico che preferisci, di solito uno più piccolo per i segnali. Su altri mercati devi adattare la dimensione del pip e la soglia dell'impulso dalle impostazioni, altrimenti le zone non si formano o sono troppo numerose.",
        },
        {
          q: "Serve TradingView a pagamento?",
          a: "No, funziona anche con un account TradingView gratuito: basta poterlo incollare nel Pine Editor.",
        },
        {
          q: "I segnali possono cambiare mentre la candela è aperta?",
          a: "Sì: il contatto con la zona e il piano di trade sono valutati anche sulla candela in formazione, quindi un segnale può comparire, cambiare o non coincidere con ciò che si vede ricaricando il grafico finché la candela non chiude. Per avvisi più stabili, quando crei l'avviso scegli la frequenza \"Solo alla chiusura della barra\" e verifica sempre il grafico a candela chiusa.",
        },
        {
          q: "Come funziona il filtro Volume profile?",
          a: "È spento di default. Se lo attivi, sulle ultime candele del timeframe sorgente (120 di default) costruisce un profilo di volume approssimato e tiene solo le zone che si trovano entro una distanza configurabile (50 pips di default) da un nodo ad alto volume. Usa il volume del tuo feed dati: sull'oro CFD di solito è volume a tick, non volume reale scambiato, quindi è un'approssimazione. Non è un filtro collaudato: valuta tu se ti serve.",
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
        "Pine Script v6 indicator for TradingView that draws demand and supply zones born from impulsive gold (XAUUSD) candles, shows a BUY or SELL label when price touches them and plots entry, stop loss and three take profits. Full source code.",
      intro: [
        "Zone Trader XAU looks for impulsive candles on a source timeframe of your choice (H4 by default; by default with a body of at least 150 pips, i.e. $15 on gold) and draws the demand or supply zone formed by the last opposite candle before them. Zones are calculated on the source timeframe even if you watch a smaller chart, stay valid for a configurable number of bars and are removed when price invalidates them.",
        "When price touches a valid zone a BUY or SELL label appears and you can get an alert. Along with the label the indicator plots the trade plan: entry, stop loss (fixed in pips or beyond the zone) and three take profits. The final target (TP3) can be the nearest opposite zone or a fixed risk/reward ratio (3 by default); TP1 and TP2 sit at one third and two thirds of the way to TP3.",
        "You can limit signals to the direction you care about (longs only or shorts only) and to a time window. An optional volume-profile filter keeps only zones close to a high-volume node and marks it on the chart. As soon as you pay you get the full source code (.pine): paste it into TradingView's Pine Editor and apply it to your chart. Defaults are tuned for XAUUSD (1 pip = $0.10); for other markets adjust them in the settings.",
      ],
      features: [
        "Demand and supply zones calculated on a source timeframe of your choice (H4 by default)",
        "Impulse threshold in pips, configurable; zone base picked from the last opposite candles",
        "Maximum age, maximum zones per side and invalidation on close or wick, with an optional buffer",
        "BUY / SELL label on the first touch of the zone (one signal per zone, optional) and ready-made alerts",
        "Direction filter (both, longs only, shorts only) and trading-session filter",
        "Optional Volume profile filter: keeps only zones close to a high-volume node (HVN/POC) and marks it on the chart (\"SUPPORT + POC\" / \"RESISTANCE + POC\")",
        "Trade plan on the chart: entry (close, zone midpoint or edge), fixed or beyond-zone stop, TP1 / TP2 / TP3",
        "Take profit mode: fixed RR, zone-to-zone, or zone-to-zone with RR fallback (default)",
        "The plan closes when price hits TP3 or the stop; if TP3 was an opposite zone, that zone becomes mitigated (grey)",
        "Optional status dashboard (off by default)",
      ],
      faq: [
        {
          q: "How do I get the indicator after paying?",
          a: "Right after payment you see the full source code on this page, with a button to copy or download it, and you also get it by email when enabled. Paste it into TradingView's Pine Editor (Pine Editor > New blank script > paste > Add to chart).",
        },
        {
          q: "Which market and timeframe does it work on?",
          a: "The defaults are tuned for gold (XAUUSD, 1 pip = $0.10): zones are calculated on H4 (adjustable) and you can watch any chart you like, usually a smaller one for the signals. On other markets you need to adapt the pip size and the impulse threshold in the settings, otherwise zones won't form or will be too many.",
        },
        {
          q: "Do I need a paid TradingView plan?",
          a: "No, it works with a free TradingView account too — you just need to be able to paste it into the Pine Editor.",
        },
        {
          q: "Can signals change while the candle is open?",
          a: "Yes: the touch of a zone and the trade plan are also evaluated on the forming candle, so a signal can appear, change or differ from what you see after reloading the chart until the candle closes. For steadier alerts, when you create the alert choose the \"Once per bar close\" frequency and always confirm on the closed candle.",
        },
        {
          q: "How does the Volume profile filter work?",
          a: "It is off by default. If you turn it on, over the latest candles of the source timeframe (120 by default) it builds an approximate volume profile and keeps only zones within a configurable distance (50 pips by default) of a high-volume node. It uses your data feed's volume: on CFD gold that is usually tick volume, not real traded volume, so it is an approximation. It is not a tested filter: decide for yourself whether you need it.",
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

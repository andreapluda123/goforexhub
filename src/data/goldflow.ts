import { Locale } from "@/i18n/config";

// Pagina dello strumento GoldFlow (mappa della liquidità in tempo reale). Lo strumento vero e proprio
// è in public/goldflow (interfaccia + motore nel browser, collegato ai feed pubblici di Binance Futures).

export const GOLDFLOW_SLUG = "gold-flow";

type Section = { h: string; p?: string[]; ul?: string[] };

type GoldFlowCopy = {
  title: string;
  shortTitle: string;
  description: string;
  intro: string[];
  frameTitle: string;
  openFull: string;
  loadNote: string;
  disclaimer: string;
  sections: Section[];
  faq: { q: string; a: string }[];
  hubDescription: string;
};

export const GOLDFLOW: Record<Locale, GoldFlowCopy> = {
  it: {
    title: "GoldFlow: mappa della liquidità su oro e Bitcoin",
    shortTitle: "GoldFlow",
    description:
      "Strumento gratuito in tempo reale: book degli ordini, muri di liquidità, grandi scambi, VWAP, POC, area di valore e lettura del flusso su XAUUSD, Bitcoin e argento. Zone di supporto e resistenza dal volume vero.",
    hubDescription:
      "Mappa della liquidità in tempo reale su oro, Bitcoin e argento: muri nel book, grandi scambi, VWAP, POC e zone S/R dal volume vero. Gratis.",
    intro: [
      "GoldFlow mostra cosa succede davvero nel mercato in questo momento: dove si accumulano gli ordini in attesa, chi sta comprando o vendendo a mercato, e quali prezzi hanno concentrato più volume oggi e ieri.",
      "Lo strumento si collega in tempo reale ai dati pubblici di Binance Futures (oro, Bitcoin, argento) direttamente dal tuo browser: non serve installare nulla né registrarsi.",
    ],
    frameTitle: "GoldFlow, mappa della liquidità in tempo reale",
    openFull: "Apri a schermo intero",
    loadNote:
      "I dati arrivano in diretta mentre la pagina è aperta. La heatmap del book e il footprint si costruiscono dal momento in cui apri la pagina; i profili di volume di oggi e di ieri vengono caricati subito.",
    disclaimer:
      "Strumento educativo e informativo, non è consulenza finanziaria né un segnale di trading. Il trading comporta il rischio di perdere il capitale.",
    sections: [
      {
        h: "Come leggerlo",
        ul: [
          "Muri di liquidità: fasce di prezzo con molti più ordini in attesa delle altre. Possono fermare il prezzo o sparire all'improvviso (ritirati) senza essere colpiti.",
          "Assorbimenti (triangoli gialli): un minuto con aggressione estrema in una direzione senza che il prezzo la segua. Indicano che qualcuno sta assorbendo quel flusso.",
          "Grandi scambi (bolle): singoli scambi molto grossi, in verde se a mercato in acquisto, in rosso se in vendita.",
          "VWAP con bande a 1, 2 e 3 deviazioni: il prezzo medio ponderato per i volumi di giornata e quanto il prezzo si è allontanato.",
          "POC, VAH e VAL: il prezzo più scambiato e i bordi dell'area che contiene il 70% dei volumi. Sono livelli che il mercato tende a rivisitare.",
          "Zone S/R: unione pesata di tutti i segnali sopra (volume, muri, VWAP, assorbimenti) con un punteggio da 0 a 100.",
          "Lettura del flusso: una scheda che segnala quando le condizioni volumetriche si allineano (rimbalzo su POC o HVN con delta in acquisto, rottura con picco di volume, assorbimento a supporto, rifiuto su resistenza, divergenza prezzo/delta), con livello e motivo.",
        ],
      },
      {
        h: "La Lettura del flusso non è un segnale",
        p: [
          "Abbiamo collaudato queste regole su circa 300 giorni di dati dell'oro a 1 minuto (3.372 letture, spread incluso): il 34% è andato a un obiettivo di 2 volte il rischio, il risultato medio è stato leggermente negativo e il confronto con la direzione opposta non ha mostrato un vantaggio. Per questo la scheda indica solo le condizioni e il livello, senza entry, stop o target.",
          "Usala come una lettura di contesto da incrociare con la tua analisi e con la gestione del rischio, non come un'indicazione di acquisto o vendita.",
        ],
      },
      {
        h: "Cosa mostra la Sintesi",
        p: [
          "La Sintesi riassume sei letture indipendenti: posizione rispetto all'area di valore di ieri, distanza dal VWAP, delta dei volumi a mercato negli ultimi 15 minuti, grandi scambi, squilibrio del book vicino al prezzo e assorbimenti. Ognuna vale +1, -1 o 0, e il verdetto è Rialzista o Ribassista solo quando almeno tre letture in più puntano dalla stessa parte.",
          "È una fotografia del momento, non un segnale collaudato né una previsione.",
        ],
      },
      {
        h: "Da dove arrivano i dati",
        p: [
          "I dati sono quelli dei contratti perpetui di Binance Futures (XAUUSDT, BTCUSDT, XAGUSDT), non quelli del tuo broker CFD. Il prezzo del broker può differire di qualche punto dal future: usa le zone come riferimento di area, non come livello esatto, e controlla sempre il prezzo sul tuo broker.",
        ],
      },
    ],
    faq: [
      {
        q: "È gratuito?",
        a: "Sì, completamente gratuito e senza registrazione. Tutto il calcolo avviene nel tuo browser.",
      },
      {
        q: "Perché non vedo dati?",
        a: "Lo strumento si collega direttamente ai feed pubblici di Binance. In alcuni paesi o su alcune reti (aziendali, VPN) l'accesso può essere bloccato: prova da un'altra rete.",
      },
      {
        q: "Funziona sul prezzo del mio broker?",
        a: "I dati sono del future di Binance e non del CFD del tuo broker. Per l'oro lo scarto tra i due è in genere di pochi punti: usa le zone come aree di riferimento.",
      },
      {
        q: "Dà segnali di acquisto o vendita?",
        a: "No, non dà segnali operativi. Mostra liquidità, volumi e flusso degli ordini, e una Lettura del flusso che indica quando le condizioni volumetriche sono allineate. Nel collaudo su circa 300 giorni di dati dell'oro non ha mostrato un vantaggio rispetto a una direzione casuale, quindi è una lettura del contesto e non una raccomandazione. Le decisioni di trading restano tue.",
      },
      {
        q: "Perché la heatmap parte vuota?",
        a: "Il book degli ordini non ha uno storico pubblico: la heatmap e il footprint esatto si costruiscono da quando apri la pagina. I profili di volume di oggi e di ieri vengono invece caricati subito.",
      },
    ],
  },
  en: {
    title: "GoldFlow: real-time liquidity map for gold and Bitcoin",
    shortTitle: "GoldFlow",
    description:
      "Free real-time tool: order book, liquidity walls, big trades, VWAP, POC and value area on XAUUSD, Bitcoin and silver. Support and resistance zones calculated from real volume.",
    hubDescription:
      "Real-time liquidity map for gold, Bitcoin and silver: order-book walls, big trades, VWAP, POC and S/R zones from real volume. Free.",
    intro: [
      "GoldFlow shows what is actually happening in the market right now: where resting orders pile up, who is buying or selling at market, and which prices attracted the most volume today and yesterday.",
      "The tool connects in real time to the public Binance Futures data (gold, Bitcoin, silver) straight from your browser: nothing to install and no sign-up.",
    ],
    frameTitle: "GoldFlow, real-time liquidity map",
    openFull: "Open full screen",
    loadNote:
      "Data streams live while the page is open. The order-book heatmap and footprint build from the moment you open the page; today's and yesterday's volume profiles load immediately.",
    disclaimer:
      "Educational and informational tool, not financial advice nor a trading signal. Trading involves the risk of losing your capital.",
    sections: [
      {
        h: "How to read it",
        ul: [
          "Liquidity walls: price bands with far more resting orders than the others. They can stop price or vanish suddenly (pulled) without being hit.",
          "Absorptions (yellow triangles): a minute of extreme aggression in one direction without price following. It means someone is absorbing that flow.",
          "Big trades (bubbles): single very large trades, green if a market buy, red if a market sell.",
          "VWAP with 1, 2 and 3 standard-deviation bands: the volume-weighted average price of the day and how far price has stretched from it.",
          "POC, VAH and VAL: the most traded price and the edges of the area holding 70% of the volume. The market tends to revisit these levels.",
          "S/R zones: a weighted blend of all the signals above (volume, walls, VWAP, absorptions) with a 0 to 100 score.",
          "Flow reading: a card that flags when volume conditions line up (bounce on POC or HVN with buying delta, break with a volume spike, absorption at support, rejection at resistance, price/delta divergence), with the level and the reason.",
        ],
      },
      {
        h: "The Flow reading is not a signal",
        p: [
          "We tested these rules on about 300 days of 1-minute gold data (3,372 readings, spread included): 34% reached a target of 2 times the risk, the average result was slightly negative, and the comparison with the opposite direction showed no edge. That is why the card only shows the conditions and the level, with no entry, stop or target.",
          "Use it as a context reading to cross-check with your own analysis and risk management, not as a buy or sell indication.",
        ],
      },
      {
        h: "What the Summary shows",
        p: [
          "The Summary combines six independent readings: position versus yesterday's value area, distance from VWAP, 15-minute market-order delta, big trades, order-book imbalance near price, and absorptions. Each counts +1, -1 or 0, and the verdict is Bullish or Bearish only when at least three more readings point the same way.",
          "It is a snapshot of the moment, not a tested signal nor a forecast.",
        ],
      },
      {
        h: "Where the data comes from",
        p: [
          "The data comes from Binance Futures perpetual contracts (XAUUSDT, BTCUSDT, XAGUSDT), not from your CFD broker. The broker price can differ by a few points from the future: use the zones as reference areas, not exact levels, and always check the price on your broker.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it free?",
        a: "Yes, completely free and no sign-up. All calculations run in your browser.",
      },
      {
        q: "Why don't I see any data?",
        a: "The tool connects directly to the public Binance feeds. In some countries or on some networks (corporate, VPN) access can be blocked: try another network.",
      },
      {
        q: "Does it work on my broker's price?",
        a: "The data is from Binance's future, not your broker's CFD. For gold the gap between the two is usually a few points: use the zones as reference areas.",
      },
      {
        q: "Does it give buy or sell signals?",
        a: "No, it gives no operating signals. It shows liquidity, volume and order flow, plus a Flow reading that flags when volume conditions line up. In a test on about 300 days of gold data it showed no edge over a random direction, so it is a context reading and not a recommendation. Trading decisions stay yours.",
      },
      {
        q: "Why does the heatmap start empty?",
        a: "The order book has no public history: the heatmap and the exact footprint build from the moment you open the page. Today's and yesterday's volume profiles load immediately.",
      },
    ],
  },
};

import { lessonKeys } from "@/data/course";
import type { Locale } from "@/i18n/config";
import type { RoomId } from "@/lib/rooms/config";

type Bi = Record<Locale, string>;

// Descrizione delle sale. I nomi dei canali sorgente non compaiono mai qui.
export const ROOM_META: Record<RoomId, { slug: RoomId; tagline: Bi; description: Bi; instruments: string; style: Bi; active: boolean }> = {
  forex: {
    slug: "forex",
    tagline: { it: "Le principali coppie di valute", en: "The major currency pairs" },
    description: {
      it: "Segnali sulle coppie di valute con entrata, stop e take profit, avvisi di apertura e aggiornamenti fino alla chiusura. Operazioni più lente, adatte a chi non può stare davanti al grafico.",
      en: "Signals on the major currency pairs, with entry, stop and take profits, an alert when we're about to enter, and updates until the close. Slower trades, built for people who can't sit at the chart all day.",
    },
    instruments: "GBPCHF · NZDCHF · EURUSD …",
    style: { it: "Swing, da ore a giorni", en: "Swing, hours to days" },
    active: true,
  },
  smc: {
    slug: "smc",
    tagline: { it: "L'oro letto con lo Smart Money", en: "Gold, read through Smart Money" },
    description: {
      it: "Segnali sull'oro (XAUUSD) con un approccio Smart Money: entrata, stop e take profit, avvisi di apertura e aggiornamenti fino alla chiusura. Richiede di poter agire in tempi rapidi.",
      en: "Gold (XAUUSD) signals built on a Smart Money approach: entry, stop and take profits, an opening alert and updates until the close. You'll need to be able to act quickly.",
    },
    instruments: "XAUUSD",
    style: { it: "Intraday", en: "Intraday" },
    active: true,
  },
  levels: {
    slug: "levels",
    tagline: { it: "L'oro sui livelli di prezzo", en: "Gold, traded off key price levels" },
    description: {
      it: "Segnali sull'oro (XAUUSD) con ordini limit su una zona di entrata, stop e più take profit, avvisi di apertura e aggiornamenti fino alla chiusura.",
      en: "Gold (XAUUSD) signals with limit orders on an entry zone, a stop and several take profits, plus an opening alert and updates until the close.",
    },
    instruments: "XAUUSD",
    style: { it: "Intraday e swing breve", en: "Intraday and short swings" },
    active: true,
  },
  asia: {
    slug: "asia",
    tagline: { it: "L'oro durante la sessione asiatica", en: "Gold during the Asian session" },
    description: {
      it: "Segnali sull'oro (XAUUSD) aperti durante la sessione asiatica: entrata, stop e più take profit, con aggiornamenti fino alla chiusura.",
      en: "Gold (XAUUSD) signals opened during the Asian session: entry, stop and several take profits, with updates until the close.",
    },
    instruments: "XAUUSD",
    style: { it: "Intraday, sessione asiatica", en: "Intraday, Asian session" },
    active: true,
  },
  crypto: {
    slug: "crypto",
    tagline: { it: "Bitcoin e le principali crypto", en: "Bitcoin and the major cryptos" },
    description: {
      it: "Segnali sulle principali criptovalute con entrata, stop e take profit, e aggiornamenti fino alla chiusura.",
      en: "Signals on the major cryptocurrencies with entry, stop and take profits, and updates until the close.",
    },
    instruments: "BTCUSD · ETHUSD · BNBUSD …",
    style: { it: "Swing, da ore a giorni", en: "Swing, hours to days" },
    active: true,
  },
  indices: {
    slug: "indices",
    tagline: { it: "I principali indici di borsa", en: "The major stock indices" },
    description: {
      it: "Segnali sugli indici (DAX, Nasdaq, Dow Jones…) con entrata, stop e take profit, e aggiornamenti fino alla chiusura.",
      en: "Signals on the stock indices (DAX, Nasdaq, Dow Jones…) with entry, stop and take profits, and updates until the close.",
    },
    instruments: "GER40 · NAS100 · US30 …",
    style: { it: "Intraday", en: "Intraday" },
    active: true,
  },
};

// Forma di un segnale mostrato in una scheda (i dati arrivano dal database: nessun esempio inventato).
export type DemoStatus = "open" | "tp" | "breakeven" | "closed" | "target" | "stopped" | "cancelled";
export type DemoSignal = {
  id: number;
  room: RoomId;
  symbol: string;
  side: "buy" | "sell";
  orderType: Bi;
  entry: string;
  stop: string;
  tps: string[];
  status: DemoStatus;
  tpReached: number;
  rr: string;
  when: Bi;
  lead?: boolean;
  openedAt: string;          // ISO: serve a raggruppare per giorno e alle statistiche
  time: string;              // "10:10" (ora di Roma)
  pips: number | null;       // risultato dichiarato dai trader finora (ultimo aggiornamento con pips); non verificato
  updates: { text: Bi; label: Bi; pips: number | null; when: Bi; kind: "tp" | "breakeven" | "target" | "stop" }[];
};

export const STATUS_LABEL: Record<DemoStatus, Bi> = {
  open: { it: "Aperto", en: "Open" },
  tp: { it: "In corso · target preso", en: "Open · TP hit" },
  breakeven: { it: "Stop a pareggio", en: "At breakeven" },
  target: { it: "Chiuso · target", en: "Closed · targets hit" },
  closed: { it: "Chiuso", en: "Closed" },
  stopped: { it: "Chiuso · stop", en: "Closed · stopped out" },
  cancelled: { it: "Annullato", en: "Cancelled" },
};

// Percorso dell'accademia (anteprima del design). `level` = livello di accesso richiesto.
export type AcademySection = {
  n: string;
  title: Bi;
  text: Bi;
  lessons: number;
  videos: number;
  level: 0 | 1 | 2 | 3;
  status: "ready" | "building";
  course?: "beginner" | "risk" | "ict" | "signals" | "gold" | "premium";
};

export const ACADEMY_SECTIONS: AcademySection[] = [
  {
    n: "I", title: { it: "Le basi del forex", en: "Forex basics" },
    text: { it: "Valute, pip, lotti e leva, broker, ordini, grafici. Tutto quello che serve prima di rischiare un euro.", en: "Currencies, pips, lots, leverage, brokers, orders and charts: everything you need to know before you risk a cent." },
    lessons: 18, videos: 0, level: 0, status: "ready", course: "beginner",
  },
  {
    n: "II", title: { it: "Rischio e psicologia", en: "Risk and psychology" },
    text: { it: "Il modulo che decide se sopravvivi: quanto rischiare, come tagliare le perdite, come non farti battere da te stesso. ", en: "The module that decides whether you last: how much to risk, how to cut a loss, and how to stop being your own worst enemy." },
    lessons: lessonKeys("risk").length, videos: 0, level: 0, status: "ready", course: "risk",
  },
  {
    n: "III", title: { it: "Struttura di mercato e liquidità", en: "Market structure and liquidity" },
    text: { it: "Leggere dove il prezzo va e perché: struttura, BOS e CHoCH, multi-timeframe, liquidità.", en: "Read where price is going, and why: structure, BOS and CHoCH, multi-timeframe analysis and liquidity." },
    lessons: 5, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "IV", title: { it: "Zone e modello operativo", en: "Zones and a trading model" },
    text: { it: "Order block, fair value gap, killzone, Power of 3 e un modello con regole sì/no.", en: "Order blocks, fair value gaps, killzones, Power of 3, and a model built on clear yes/no rules." },
    lessons: 8, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "V", title: { it: "Gestione, statistiche e algoritmi", en: "Management, stats and algos" },
    text: { it: "Gestire il trade, backtest onesti, statistiche del trader, limiti di ICT/SMC e trading algoritmico.", en: "Managing a trade, honest backtesting, your own trading stats, the limits of ICT/SMC, and algorithmic trading." },
    lessons: 10, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "VI", title: { it: "Come seguire i segnali", en: "How to follow signals" },
    text: { it: "Leggere un segnale, calcolare il lotto giusto, entrare, gestire gli aggiornamenti, tenere un diario. Il manuale d'uso delle sale.", en: "How to read a signal, size your position, enter, handle updates and keep a journal. The rooms' user manual." },
    lessons: lessonKeys("signals").length, videos: 0, level: 1, status: "ready", course: "signals",
  },
  {
    n: "VII", title: { it: "L'oro in profondità", en: "Gold in depth" },
    text: { it: "Come si muove XAUUSD: sessioni, notizie che lo spostano, volatilità, errori tipici, scalping sull'oro.", en: "How XAUUSD really moves: sessions, the news that shifts it, volatility, the usual mistakes and gold scalping." },
    lessons: lessonKeys("gold").length, videos: 0, level: 2, status: "ready", course: "gold",
  },
  {
    n: "VIII", title: { it: "Zona premium", en: "Premium zone" },
    text: { it: "Il metodo per rivedere un trade, playbook per scenario, esercizi sul grafico e il piano trimestrale. Le revisioni di operazioni reali si aggiungono man mano che i trade si chiudono.", en: "A method for reviewing a trade, scenario playbooks, chart exercises and the quarterly plan. Reviews of real trades are added as trades close." },
    lessons: lessonKeys("premium").length, videos: 0, level: 3, status: "ready", course: "premium",
  },
];

// Strumenti (esistenti e previsti).
export const TOOLS_PREVIEW: { key: string; title: Bi; text: Bi; status: "ready" | "soon" }[] = [
  { key: "calc", title: { it: "Calcolatore del lotto", en: "Position size calculator" }, text: { it: "Quanto rischiare, in lotti, per ogni operazione.", en: "Work out how many lots to trade for the amount you're willing to risk." }, status: "ready" },
  { key: "calendar", title: { it: "Calendario economico", en: "Economic calendar" }, text: { it: "Le notizie che muovono il mercato, nel tuo fuso orario.", en: "The news that moves markets, in your own time zone." }, status: "ready" },
  { key: "smc", title: { it: "Analisi SMC dei grafici", en: "SMC chart analysis" }, text: { it: "Struttura, zone e livelli sul tuo strumento.", en: "Structure, zones and key levels on your instrument." }, status: "ready" },
  { key: "killzone", title: { it: "Orologio delle sessioni", en: "Session clock" }, text: { it: "Quando aprono Londra e New York, a colpo d'occhio.", en: "See at a glance when London and New York open." }, status: "soon" },
  { key: "game", title: { it: "Buy or Sell?", en: "Buy or Sell?" }, text: { it: "Un grafico, una scelta, tre secondi: allena l'occhio.", en: "One chart, one decision, three seconds. Train your eye." }, status: "soon" },
  { key: "indicator", title: { it: "Indicatore per TradingView", en: "TradingView indicator" }, text: { it: "Infinity SMC: sweep di liquidità, CHoCH e tre target, con il trade disegnato sul grafico.", en: "Infinity SMC: liquidity sweep, CHoCH and three targets, with the trade drawn on the chart." }, status: "ready" },
];

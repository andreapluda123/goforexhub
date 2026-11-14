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
      en: "Currency pair signals with entry, stop and take profits, opening alerts and updates until the close. Slower trades, suited to people who can't watch the chart all day.",
    },
    instruments: "GBPCHF · NZDCHF · EURUSD …",
    style: { it: "Swing, da ore a giorni", en: "Swing, hours to days" },
    active: true,
  },
  smc: {
    slug: "smc",
    tagline: { it: "L'oro letto con lo Smart Money", en: "Gold read through Smart Money" },
    description: {
      it: "Segnali sull'oro (XAUUSD) con un approccio Smart Money: entrata, stop e take profit, avvisi di apertura e aggiornamenti fino alla chiusura. Richiede di poter agire in tempi rapidi.",
      en: "Gold (XAUUSD) signals with a Smart Money approach: entry, stop and take profits, opening alerts and updates until the close. You need to be able to act quickly.",
    },
    instruments: "XAUUSD",
    style: { it: "Intraday", en: "Intraday" },
    active: true,
  },
  levels: {
    slug: "levels",
    tagline: { it: "L'oro sui livelli di prezzo", en: "Gold on price levels" },
    description: {
      it: "Segnali sull'oro (XAUUSD) con ordini limit su una zona di entrata, stop e più take profit, avvisi di apertura e aggiornamenti fino alla chiusura.",
      en: "Gold (XAUUSD) signals with limit orders on an entry zone, stop and multiple take profits, opening alerts and updates until the close.",
    },
    instruments: "XAUUSD",
    style: { it: "Intraday e swing breve", en: "Intraday and short swing" },
    active: true,
  },
};

// Dati di ESEMPIO per l'anteprima del design: non sono segnali veri e non vanno mai presentati come tali.
export type DemoStatus = "open" | "tp" | "breakeven" | "target" | "stopped";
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
  updates: { text: Bi; when: Bi; kind: "tp" | "breakeven" | "target" | "stop" }[];
};

export const DEMO_SIGNALS: DemoSignal[] = [
  {
    id: 4, room: "smc", symbol: "XAUUSD", side: "sell", orderType: { it: "Sell limit", en: "Sell limit" },
    entry: "3 982 – 3 986", stop: "3 996", tps: ["3 970", "3 958", "3 940"], status: "open", tpReached: 0, rr: "1:4",
    when: { it: "Oggi · 09:42", en: "Today · 09:42" }, lead: true, updates: [],
  },
  {
    id: 3, room: "smc", symbol: "XAUUSD", side: "buy", orderType: { it: "Buy a mercato", en: "Buy at market" },
    entry: "3 931", stop: "3 921", tps: ["3 944", "3 958", "3 975"], status: "tp", tpReached: 2, rr: "1:4",
    when: { it: "Ieri · 15:08", en: "Yesterday · 15:08" }, lead: true,
    updates: [
      { text: { it: "TP 1 preso", en: "TP 1 hit" }, when: { it: "Ieri · 15:51", en: "Yesterday · 15:51" }, kind: "tp" },
      { text: { it: "TP 2 preso · stop a pareggio", en: "TP 2 hit · stop to breakeven" }, when: { it: "Ieri · 17:20", en: "Yesterday · 17:20" }, kind: "tp" },
    ],
  },
  {
    id: 2, room: "smc", symbol: "XAUUSD", side: "sell", orderType: { it: "Sell limit", en: "Sell limit" },
    entry: "3 905 – 3 909", stop: "3 919", tps: ["3 893", "3 880"], status: "stopped", tpReached: 0, rr: "1:2",
    when: { it: "2 giorni fa · 10:15", en: "2 days ago · 10:15" },
    updates: [{ text: { it: "Stop colpito", en: "Stopped out" }, when: { it: "2 giorni fa · 11:02", en: "2 days ago · 11:02" }, kind: "stop" }],
  },
  {
    id: 1, room: "smc", symbol: "XAUUSD", side: "buy", orderType: { it: "Buy limit", en: "Buy limit" },
    entry: "3 884", stop: "3 874", tps: ["3 898", "3 912", "3 930"], status: "target", tpReached: 3, rr: "1:4",
    when: { it: "3 giorni fa · 08:30", en: "3 days ago · 08:30" },
    updates: [
      { text: { it: "TP 1 preso", en: "TP 1 hit" }, when: { it: "3 giorni fa · 09:12", en: "3 days ago · 09:12" }, kind: "tp" },
      { text: { it: "Tutti i target presi", en: "All targets hit" }, when: { it: "3 giorni fa · 13:40", en: "3 days ago · 13:40" }, kind: "target" },
    ],
  },
];

export const DEMO_FOREX: DemoSignal[] = [
  {
    id: 12, room: "forex", symbol: "GBPCHF", side: "sell", orderType: { it: "Sell a mercato", en: "Sell at market" },
    entry: "1,1285", stop: "1,1340", tps: ["1,1225", "1,1170"], status: "open", tpReached: 0, rr: "1:2",
    when: { it: "Oggi · 08:55", en: "Today · 08:55" }, lead: true, updates: [],
  },
  {
    id: 11, room: "forex", symbol: "NZDCHF", side: "buy", orderType: { it: "Buy limit", en: "Buy limit" },
    entry: "0,4810", stop: "0,4770", tps: ["0,4850", "0,4900"], status: "tp", tpReached: 1, rr: "1:2",
    when: { it: "Ieri · 11:20", en: "Yesterday · 11:20" },
    updates: [{ text: { it: "TP 1 preso · stop a pareggio", en: "TP 1 hit · stop to breakeven" }, when: { it: "Ieri · 16:05", en: "Yesterday · 16:05" }, kind: "tp" }],
  },
  {
    id: 10, room: "forex", symbol: "EURUSD", side: "sell", orderType: { it: "Sell limit", en: "Sell limit" },
    entry: "1,0925", stop: "1,0965", tps: ["1,0880", "1,0840"], status: "stopped", tpReached: 0, rr: "1:2",
    when: { it: "3 giorni fa · 14:10", en: "3 days ago · 14:10" },
    updates: [{ text: { it: "Stop colpito", en: "Stopped out" }, when: { it: "3 giorni fa · 19:44", en: "3 days ago · 19:44" }, kind: "stop" }],
  },
];

// Segnali di esempio per sala: Forex ha coppie di valute, le due sale sull'oro hanno XAUUSD.
export const demoFor = (room: RoomId): DemoSignal[] => (room === "forex" ? DEMO_FOREX : DEMO_SIGNALS.map((s) => ({ ...s, room })));

export const STATUS_LABEL: Record<DemoStatus, Bi> = {
  open: { it: "Aperto", en: "Open" },
  tp: { it: "In corso · target preso", en: "Running · target hit" },
  breakeven: { it: "Stop a pareggio", en: "At breakeven" },
  target: { it: "Chiuso · target", en: "Closed · target" },
  stopped: { it: "Chiuso · stop", en: "Closed · stopped" },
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
  course?: "beginner" | "ict";
};

export const ACADEMY_SECTIONS: AcademySection[] = [
  {
    n: "I", title: { it: "Le basi del forex", en: "Forex basics" },
    text: { it: "Valute, pip, lotti e leva, broker, ordini, grafici. Tutto quello che serve prima di rischiare un euro.", en: "Currencies, pips, lots and leverage, brokers, orders, charts. Everything you need before risking a cent." },
    lessons: 18, videos: 0, level: 0, status: "ready", course: "beginner",
  },
  {
    n: "II", title: { it: "Rischio e psicologia", en: "Risk and psychology" },
    text: { it: "Il modulo che decide se sopravvivi: quanto rischiare, come tagliare le perdite, come non farti battere da te stesso. Con i video di Andrea.", en: "The module that decides if you survive: how much to risk, how to cut losses, how not to beat yourself. With video lessons." },
    lessons: 10, videos: 12, level: 0, status: "building",
  },
  {
    n: "III", title: { it: "Struttura di mercato e liquidità", en: "Market structure and liquidity" },
    text: { it: "Leggere dove il prezzo va e perché: struttura, BOS e CHoCH, multi-timeframe, liquidità.", en: "Reading where price goes and why: structure, BOS and CHoCH, multi-timeframe, liquidity." },
    lessons: 5, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "IV", title: { it: "Zone e modello operativo", en: "Zones and trading model" },
    text: { it: "Order block, fair value gap, killzone, Power of 3 e un modello con regole sì/no.", en: "Order blocks, fair value gaps, killzones, Power of 3 and a yes/no rules model." },
    lessons: 8, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "V", title: { it: "Gestione, statistiche e algoritmi", en: "Management, statistics and algos" },
    text: { it: "Gestire il trade, backtest onesti, statistiche del trader, limiti di ICT/SMC e trading algoritmico.", en: "Trade management, honest backtests, trader statistics, ICT/SMC limits and algorithmic trading." },
    lessons: 10, videos: 0, level: 0, status: "ready", course: "ict",
  },
  {
    n: "VI", title: { it: "Come seguire i segnali", en: "How to follow signals" },
    text: { it: "Leggere un segnale, calcolare il lotto giusto, entrare, gestire gli aggiornamenti, tenere un diario. Il manuale d'uso delle sale.", en: "Reading a signal, sizing your lot, entering, handling updates, keeping a journal. The rooms' user manual." },
    lessons: 8, videos: 6, level: 1, status: "building",
  },
  {
    n: "VII", title: { it: "L'oro in profondità", en: "Gold in depth" },
    text: { it: "Come si muove XAUUSD: sessioni, notizie che lo spostano, volatilità, errori tipici, scalping sull'oro.", en: "How XAUUSD moves: sessions, news that move it, volatility, typical mistakes, gold scalping." },
    lessons: 9, videos: 8, level: 2, status: "building",
  },
  {
    n: "VIII", title: { it: "Zona premium", en: "Premium zone" },
    text: { it: "Revisioni di operazioni reali, playbook per scenario, esercizi sul grafico e sessioni di domande.", en: "Real trade reviews, scenario playbooks, chart exercises and Q&A sessions." },
    lessons: 12, videos: 10, level: 3, status: "building",
  },
];

// Strumenti (esistenti e previsti).
export const TOOLS_PREVIEW: { key: string; title: Bi; text: Bi; status: "ready" | "soon" }[] = [
  { key: "calc", title: { it: "Calcolatore del lotto", en: "Position size calculator" }, text: { it: "Quanto rischiare, in lotti, per ogni operazione.", en: "How much to risk, in lots, on every trade." }, status: "ready" },
  { key: "calendar", title: { it: "Calendario economico", en: "Economic calendar" }, text: { it: "Le notizie che muovono il mercato, nel tuo fuso orario.", en: "The news that moves the market, in your timezone." }, status: "ready" },
  { key: "smc", title: { it: "Analisi SMC dei grafici", en: "SMC chart analysis" }, text: { it: "Struttura, zone e livelli sul tuo strumento.", en: "Structure, zones and levels on your instrument." }, status: "ready" },
  { key: "killzone", title: { it: "Orologio delle sessioni", en: "Session clock" }, text: { it: "Quando aprono Londra e New York, a colpo d'occhio.", en: "When London and New York open, at a glance." }, status: "soon" },
  { key: "game", title: { it: "Buy or Sell?", en: "Buy or Sell?" }, text: { it: "Un grafico, una scelta, tre secondi: allena l'occhio.", en: "One chart, one choice, three seconds: train your eye." }, status: "soon" },
  { key: "indicator", title: { it: "Indicatore per TradingView", en: "TradingView indicator" }, text: { it: "VIDYA XAU M30 con riquadro di posizione.", en: "VIDYA XAU M30 with position box." }, status: "ready" },
];

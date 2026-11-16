// Sale segnali e canali sorgente. Il nome dei canali sorgente resta INTERNO: non va mai mostrato agli utenti.
// Per cambiare quale canale alimenta quale sala basta modificare SOURCE_RULES (poi deploy).
// Decisione del 2026-11-14: tre sale. Gli indici e "VIP Domination" per ora non sono assegnati a nessuna sala.

export type RoomId = "forex" | "smc" | "levels";
export const ROOM_IDS: RoomId[] = ["forex", "smc", "levels"];

// Sale attive adesso.
export const ACTIVE_ROOMS: RoomId[] = ["forex", "smc", "levels"];

export const ROOM_NAMES: Record<RoomId, string> = {
  forex: "ANDREA PLUDA FOREX",
  smc: "ANDREA PLUDA XAU SMART MONEY",
  levels: "ANDREA PLUDA XAU LEVELS",
};

// Regole in ordine: la prima che corrisponde (parte del nome del canale, senza distinguere maiuscole) decide la sala.
const SOURCE_RULES: { match: string; room: RoomId }[] = [
  { match: "easy long term", room: "forex" },
  { match: "dan golden circle", room: "levels" },
  { match: "dan elite", room: "smc" },
];

const FOREX_QUOTES = new Set(["USD", "EUR", "GBP", "JPY", "CHF", "AUD", "NZD", "CAD"]);

// Sala di un messaggio: prima per canale sorgente. Se il canale non e' noto, solo le coppie di valute vanno in Forex;
// l'oro da un canale sconosciuto resta senza sala (non si sa se e' Smart Money o Levels).
export function roomFor(sourceTitle: string, symbol: string | null): RoomId | null {
  const t = sourceTitle.toLowerCase();
  // Le sale Smart Money e Levels sono dell'oro: un segnale su un indice (US30, NAS100...) o su altro strumento di quei canali non va in sala.
  for (const r of SOURCE_RULES) if (t.includes(r.match)) return r.room !== "forex" && symbol && symbol !== "XAUUSD" ? null : r.room;
  if (symbol && symbol.length === 6 && FOREX_QUOTES.has(symbol.slice(0, 3)) && FOREX_QUOTES.has(symbol.slice(3))) return "forex";
  return null;
}

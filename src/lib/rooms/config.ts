// Sale segnali e canali sorgente. Il nome dei canali sorgente resta INTERNO: non va mai mostrato agli utenti.
// Per cambiare quale canale alimenta quale sala basta modificare SOURCE_RULES (poi deploy).

export type RoomId = "gold" | "forex" | "scalping" | "indices";
export const ROOM_IDS: RoomId[] = ["gold", "forex", "scalping", "indices"];

// Sale attive adesso (gli indici si aggiungono quando ci sono i segnali).
export const ACTIVE_ROOMS: RoomId[] = ["gold", "forex", "scalping"];

export const ROOM_NAMES: Record<RoomId, string> = {
  gold: "ANDREA PLUDA GOLD",
  forex: "ANDREA PLUDA FOREX",
  scalping: "ANDREA PLUDA GOLD SCALPING",
  indices: "ANDREA PLUDA INDICI",
};

// Regole in ordine: la prima che corrisponde (parte del nome del canale, senza distinguere maiuscole) decide la sala.
const SOURCE_RULES: { match: string; room: RoomId }[] = [
  { match: "easy long term", room: "forex" },
  { match: "dan golden circle", room: "gold" },
  { match: "dan elite", room: "gold" },
  { match: "domination", room: "scalping" },
];

const FOREX_QUOTES = new Set(["USD", "EUR", "GBP", "JPY", "CHF", "AUD", "NZD", "CAD"]);
const INDEX_SYMBOLS = new Set(["NAS100", "US30", "SPX500", "GER40", "UK100", "JPN225"]);

// Sala di un messaggio: prima per canale sorgente; se il canale non e' noto, per tipo di strumento.
export function roomFor(sourceTitle: string, symbol: string | null): RoomId | null {
  const t = sourceTitle.toLowerCase();
  for (const r of SOURCE_RULES) if (t.includes(r.match)) return r.room;
  if (symbol) {
    if (symbol === "XAUUSD") return "gold";
    if (INDEX_SYMBOLS.has(symbol)) return "indices";
    if (symbol.length === 6 && FOREX_QUOTES.has(symbol.slice(0, 3)) && FOREX_QUOTES.has(symbol.slice(3))) return "forex";
  }
  return null;
}

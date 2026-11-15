import type { RoomId } from "./config";

// Livelli di accesso: si sbloccano con il deposito presso il broker partner (cumulativi).
// Cifre decise il 2026-11-14: 300 EUR Forex, 600 EUR + XAU Smart Money, 1.000 EUR tutte e tre le sale.
export type LevelId = 0 | 1 | 2 | 3;

export const LEVELS: { id: LevelId; deposit: number; rooms: RoomId[] }[] = [
  { id: 0, deposit: 0, rooms: [] },
  { id: 1, deposit: 300, rooms: ["forex"] },
  { id: 2, deposit: 600, rooms: ["forex", "smc"] },
  { id: 3, deposit: 1000, rooms: ["forex", "smc", "levels"] },
];

// Livello minimo richiesto da ciascuna sala.
export const ROOM_LEVEL: Record<RoomId, LevelId> = { forex: 1, smc: 2, levels: 3 };

export const depositFor = (room: RoomId): number => LEVELS[ROOM_LEVEL[room]].deposit;
export const canEnter = (level: LevelId, room: RoomId): boolean => level >= ROOM_LEVEL[room];

// "1.000 €" in italiano, "€1,000" in inglese (il formato italiano di JavaScript non separa le migliaia a quattro cifre).
export const euro = (n: number, locale: "it" | "en" = "it"): string =>
  locale === "it" ? `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €` : `€${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

// Per tenere il servizio gratuito, gli account inattivi vengono rimossi dalle sale.
// "Inattivo" = il conto Vantage collegato non registra operazioni per questi giorni consecutivi. Prima della rimozione si avvisa l'utente.
// DA CONFERMARE: il numero e' una proposta (2026-11-15). Si cambia qui e compare in tutti i testi.
export const INACTIVITY_DAYS = 60;

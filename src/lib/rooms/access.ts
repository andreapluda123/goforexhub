import type { RoomId } from "./config";

// Livelli di accesso: si sbloccano con il deposito presso il broker partner (cumulativi).
// Cifre decise il 2026-11-14: 300 EUR Forex, 600 EUR + XAU Smart Money, 1.000 EUR tutte e tre le sale.
export type LevelId = 0 | 1 | 2 | 3;

export const LEVELS: { id: LevelId; deposit: number; rooms: RoomId[] }[] = [
  { id: 0, deposit: 0, rooms: [] },
  { id: 1, deposit: 300, rooms: ["forex"] },
  { id: 2, deposit: 600, rooms: ["forex", "smc"] },
  { id: 3, deposit: 1000, rooms: ["forex", "smc", "levels", "asia", "crypto", "indices"] },
];

// Livello minimo richiesto da ciascuna sala.
// 2026-12-09: le sale Dan (Asia, Crypto, Indices) stanno al livello piu' alto, come Levels.
export const ROOM_LEVEL: Record<RoomId, LevelId> = { forex: 1, smc: 2, levels: 3, asia: 3, crypto: 3, indices: 3 };

export const depositFor = (room: RoomId): number => LEVELS[ROOM_LEVEL[room]].deposit;
export const canEnter = (level: LevelId, room: RoomId): boolean => level >= ROOM_LEVEL[room];

// "1.000 €" in italiano, "€1,000" in inglese (il formato italiano di JavaScript non separa le migliaia a quattro cifre).
export const euro = (n: number, locale: "it" | "en" = "it"): string =>
  locale === "it" ? `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €` : `€${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

// Condizioni per tenere l'accesso alle sale (il servizio e' gratuito perche' il broker partner ci paga sul volume):
//  1. il conto Vantage collegato resta attivo: almeno `minLots` lotti operati ogni `windowDays` giorni;
//  2. i depositi NETTI (depositi meno prelievi) restano almeno pari alla soglia del livello (se si preleva, il livello scende;
//     le perdite di trading non contano, conta solo il denaro versato);
//  3. se una condizione manca si avvisa l'utente, che ha `graceDays` giorni per rimettersi in regola; poi l'accesso alle sale viene rimosso.
// Si misura solo cio' che si vede dal portale partner Vantage: non si controlla cosa l'utente fa presso altri broker e non si fanno minacce.
// DA CONFERMARE: i numeri sono una proposta (2026-11-15). Si cambiano qui e compaiono in tutti i testi.
export const ACCESS_RULE = { windowDays: 30, minLots: 1, graceDays: 7 } as const;

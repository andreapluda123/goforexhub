import type { RoomId } from "./config";

// Livelli di accesso: si sbloccano con il deposito presso il broker partner (cumulativi).
// Cifre decise il 2026-11-14: 300 $ Gold, 500 $ + Gold Scalping, 1.000 $ tutto.
export type LevelId = 0 | 1 | 2 | 3;

export const LEVELS: { id: LevelId; deposit: number; rooms: RoomId[] }[] = [
  { id: 0, deposit: 0, rooms: [] },
  { id: 1, deposit: 300, rooms: ["gold"] },
  { id: 2, deposit: 500, rooms: ["gold", "scalping"] },
  { id: 3, deposit: 1000, rooms: ["gold", "scalping", "forex", "indices"] },
];

// Livello minimo richiesto da ciascuna sala.
export const ROOM_LEVEL: Record<RoomId, LevelId> = { gold: 1, scalping: 2, forex: 3, indices: 3 };

export const depositFor = (room: RoomId): number => LEVELS[ROOM_LEVEL[room]].deposit;
export const canEnter = (level: LevelId, room: RoomId): boolean => level >= ROOM_LEVEL[room];

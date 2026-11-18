import type { DemoSignal } from "@/data/rooms";

// Statistiche di una sala, calcolate SOLO dai segnali veri ricevuti. I pips sono quelli dichiarati dai trader nei loro aggiornamenti
// (non verificati). Un segnale conta se ha un risultato in pips oppure e' stato chiuso allo stop.
export type RoomStats = {
  signals: number;                 // segnali ricevuti
  decided: number;                 // segnali con un esito (vinto o perso)
  winRate: number | null;          // % di vinti sugli esiti; null se non ce ne sono
  pips: number;                    // somma dei pips dichiarati
  week: number;                    // pips degli ultimi 7 giorni
  month: number;                   // pips degli ultimi 30 giorni
  live: number;                    // segnali ancora aperti
  latestAt: string | null;         // apertura dell'ultimo segnale
  since: string | null;            // primo segnale ricevuto
  curve: number[];                 // pips cumulati, dal piu' vecchio al piu' recente
};

// "Aperto adesso": non chiuso e aperto da meno di 48 ore (il trader non sempre scrive la chiusura: dopo due giorni non lo contiamo piu' come aperto).
const isLive = (s: DemoSignal, now: number) => (s.status === "open" || s.status === "tp" || s.status === "breakeven") && now - Date.parse(s.openedAt) < 48 * 3600 * 1000;

export function roomStats(list: DemoSignal[], now = Date.now()): RoomStats {
  const real = [...list].sort((a, b) => Date.parse(a.openedAt) - Date.parse(b.openedAt));
  let wins = 0, losses = 0, total = 0, week = 0, month = 0;
  const curve: number[] = [];
  for (const s of real) {
    const lost = s.status === "stopped" || (s.pips !== null && s.pips < 0);
    const won = !lost && s.pips !== null && s.pips > 0;
    if (won) wins++;
    if (lost) losses++;
    if (s.pips !== null) {
      total += s.pips;
      const age = now - Date.parse(s.openedAt);
      if (age <= 7 * 86400000) week += s.pips;
      if (age <= 30 * 86400000) month += s.pips;
      curve.push(total);
    }
  }
  const decided = wins + losses;
  return {
    signals: real.length,
    decided,
    winRate: decided ? Math.round((wins / decided) * 100) : null,
    pips: Math.round(total),
    week: Math.round(week),
    month: Math.round(month),
    live: real.filter((s) => isLive(s, now)).length,
    latestAt: real.length ? real[real.length - 1].openedAt : null,
    since: real.length ? real[0].openedAt : null,
    curve,
  };
}

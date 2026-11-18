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
  wins: number;
  losses: number;
  flat: number;                    // chiusi a zero (pareggio)
  avgWin: number | null;           // pips medi dei vinti
  avgLoss: number | null;          // pips medi dei persi (negativo)
  best: number | null;
  worst: number | null;
  byMonth: { key: string; signals: number; pips: number; wins: number; losses: number }[];
  byInstrument: { symbol: string; signals: number; pips: number; wins: number; losses: number }[];
};

// "Aperto adesso": non chiuso e aperto da meno di 48 ore (il trader non sempre scrive la chiusura: dopo due giorni non lo contiamo piu' come aperto).
const isLive = (s: DemoSignal, now: number) => (s.status === "open" || s.status === "tp" || s.status === "breakeven") && now - Date.parse(s.openedAt) < 48 * 3600 * 1000;

export function roomStats(list: DemoSignal[], now = Date.now()): RoomStats {
  const real = [...list].sort((a, b) => Date.parse(a.openedAt) - Date.parse(b.openedAt));
  let wins = 0, losses = 0, flat = 0, total = 0, week = 0, month = 0, sumWin = 0, sumLoss = 0;
  let best: number | null = null, worst: number | null = null;
  const curve: number[] = [];
  const months = new Map<string, { signals: number; pips: number; wins: number; losses: number }>();
  const insts = new Map<string, { signals: number; pips: number; wins: number; losses: number }>();
  const bump = (m: Map<string, { signals: number; pips: number; wins: number; losses: number }>, key: string, pips: number, won: boolean, lost: boolean) => {
    const c = m.get(key) ?? { signals: 0, pips: 0, wins: 0, losses: 0 };
    c.signals++; c.pips += pips; if (won) c.wins++; if (lost) c.losses++;
    m.set(key, c);
  };
  for (const s of real) {
    const lost = s.status === "stopped" || (s.pips !== null && s.pips < 0);
    const won = !lost && s.pips !== null && s.pips > 0;
    if (won) { wins++; sumWin += s.pips as number; }
    if (lost) { losses++; sumLoss += s.pips ?? 0; }
    if (!won && !lost && s.pips === 0) flat++;
    if (s.pips !== null) {
      total += s.pips;
      best = best === null ? s.pips : Math.max(best, s.pips);
      worst = worst === null ? s.pips : Math.min(worst, s.pips);
      const age = now - Date.parse(s.openedAt);
      if (age <= 7 * 86400000) week += s.pips;
      if (age <= 30 * 86400000) month += s.pips;
      curve.push(total);
    }
    const monthKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit" }).format(new Date(s.openedAt));
    bump(months, monthKey, s.pips ?? 0, won, lost);
    bump(insts, s.symbol, s.pips ?? 0, won, lost);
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
    wins, losses, flat,
    avgWin: wins ? Math.round(sumWin / wins) : null,
    avgLoss: losses && sumLoss ? Math.round(sumLoss / losses) : null,
    best, worst,
    byMonth: [...months].map(([key, v]) => ({ key, ...v, pips: Math.round(v.pips) })).sort((a, b) => b.key.localeCompare(a.key)),
    byInstrument: [...insts].map(([symbol, v]) => ({ symbol, ...v, pips: Math.round(v.pips) })).sort((a, b) => b.signals - a.signals),
  };
}

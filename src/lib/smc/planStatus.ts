// Stato di un piano già generato, guardando le candele arrivate dopo quell'analisi: serve al
// "semaforo" che indica se un'analisi salvata è ancora da aspettare, già in corso, già conclusa
// (obiettivo o stop) o scaduta senza che il prezzo sia mai arrivato all'ingresso.

import type { Candle, Dir } from "./engine";

export type PlanState = "pending" | "open" | "won" | "lost" | "expired";

export interface PlanInput {
  dir: Dir;
  type: "limit" | "market";
  entry: number;
  sl: number;
  tp: number;
}

// Come plan.validUntil nell'engine: un ingresso limit mai raggiunto entro 9 ore è considerato scaduto.
const VALID_HOURS = 9;

export function planStatus(all: Candle[], sinceTs: number, plan: PlanInput): PlanState {
  const cs = all.filter((c) => c.t > sinceTs);
  const long = plan.dir === "long";

  let touchedAt = 0; // per i piani "market" si considera attivo da subito
  if (plan.type === "limit") {
    touchedAt = -1;
    for (let i = 0; i < cs.length; i++) {
      if ((long && cs[i].l <= plan.entry) || (!long && cs[i].h >= plan.entry)) {
        touchedAt = i;
        break;
      }
    }
    if (touchedAt === -1) {
      const expired = Date.now() - sinceTs > VALID_HOURS * 3600000;
      return expired ? "expired" : "pending";
    }
  }

  for (let i = touchedAt; i < cs.length; i++) {
    // se stop e obiettivo cadono nella stessa candela, per prudenza si considera colpito prima lo stop
    if ((long && cs[i].l <= plan.sl) || (!long && cs[i].h >= plan.sl)) return "lost";
    if ((long && cs[i].h >= plan.tp) || (!long && cs[i].l <= plan.tp)) return "won";
  }
  return "open";
}

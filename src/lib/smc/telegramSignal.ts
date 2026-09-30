import type { SmcResult } from "./engine";

// Card compatta in stile "segnale" (come richiesto: SELL/BUY, TP1/TP2, SL), non il post narrativo
// completo. TP1 = prossima area di liquidità nella direzione del trade (chiusura parziale), TP2 =
// take profit finale calcolato dal motore (rapporto 1:2). Se non c'è un'area di liquidità
// intermedia, si mostra solo il take profit finale.
export function buildSignalCard(r: SmcResult, headline: string): string {
  const side = r.dir === "long" ? "BUY" : "SELL";
  const tps = r.target ? `TP 1 : ${r.target.level.toFixed(2)}\nTP 2 : ${r.plan.tp.toFixed(2)}` : `TP : ${r.plan.tp.toFixed(2)}`;
  return `${headline}\n\nXAUUSD ${side} ${r.plan.entry.toFixed(2)}\n\n${tps}\n\nSL : ${r.plan.sl.toFixed(2)}`;
}

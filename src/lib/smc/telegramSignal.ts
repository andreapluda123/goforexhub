import type { SmcResult } from "./engine";
import type { TrackEvent } from "./tradeTracker";
import type { OrderType } from "./signalState";

// Sull'oro 1 pip = 0,10$ (convenzione dei canali di segnali: 17$ di movimento = 170 pips).
const PIP_SIZE = 0.1;

export type SignalLevels = { dir: "long" | "short"; entry: number; sl: number; tp1: number | null; tp2: number };

const f2 = (n: number) => n.toFixed(2);
const pips = (a: number, b: number) => Math.round(Math.abs(a - b) / PIP_SIZE);

// TP2 = obiettivo piu' lontano, TP1 = piu' vicino (chiusura parziale). I candidati sono il take profit
// 1:2 del piano e la prossima area di liquidita' nella direzione del trade, ordinati per distanza:
// altrimenti con una liquidita' oltre il TP 1:2 il "TP 1" risulterebbe piu' lontano del "TP 2".
// Se c'e' un solo livello valido, si usa solo come TP finale (nessun TP1).
export function levelsFromResult(r: SmcResult): SignalLevels {
  const long = r.dir === "long";
  const ahead = (n: number) => (long ? n > r.plan.entry : n < r.plan.entry);
  const sorted = [r.plan.tp, r.target?.level]
    .filter((n): n is number => typeof n === "number" && ahead(n))
    .sort((a, b) => Math.abs(a - r.plan.entry) - Math.abs(b - r.plan.entry))
    .filter((n, i, arr) => i === 0 || Math.abs(n - arr[i - 1]) > 0.5);
  const tp2 = sorted[sorted.length - 1] ?? r.plan.tp;
  const tp1 = sorted.length > 1 ? sorted[0] : null;
  return { dir: r.dir, entry: r.plan.entry, sl: r.plan.sl, tp1, tp2 };
}

// Nome dell'operazione: "SELL LIMIT"/"BUY LIMIT" per gli ordini pendenti, "SELL"/"BUY" per l'ingresso a mercato.
const label = (l: SignalLevels, type: OrderType) => `${l.dir === "long" ? "BUY" : "SELL"}${type === "limit" ? " LIMIT" : ""}`;

// Card compatta in stile "segnale" (SELL LIMIT / BUY LIMIT oppure SELL / BUY a mercato, TP1/TP2, SL).
export function buildSignalCard(l: SignalLevels, type: OrderType, headline: string, withHow = true): string {
  const tps = l.tp1 !== null ? `TP 1 : ${f2(l.tp1)}\nTP 2 : ${f2(l.tp2)}` : `TP : ${f2(l.tp2)}`;
  const how =
    type === "limit"
      ? `📌 Ordine pendente: inserisci un ${label(l, type)} a ${f2(l.entry)}, non entrare a mercato.`
      : "⚡ Ingresso a mercato: prezzo già in zona, si entra subito.";
  return `${headline}\n\nXAUUSD ${label(l, type)} ${f2(l.entry)}\n\n${tps}\n\nSL : ${f2(l.sl)}${withHow ? `\n\n${how}` : ""}`;
}

// Messaggi di esito: entry eseguito, TP presi (+ pips dall'ingresso), stop preso (- pips), ordine scaduto.
export function buildOutcomeMessage(event: TrackEvent, l: SignalLevels, type: OrderType): string {
  const tag = `XAUUSD ${label(l, type)} ${f2(l.entry)}`;
  switch (event) {
    case "entry":
      return buildSignalCard(l, type, `🎯 ${label(l, type)} eseguito — ordine attivo`, false);
    case "tp1":
      return `${tag}\n\n✅ TP 1 preso + ${pips(l.tp1 ?? l.tp2, l.entry)} pips`;
    case "tp2":
      return `${tag}\n\n✅ TP 2 preso + ${pips(l.tp2, l.entry)} pips in profit`;
    case "sl":
      return `${tag}\n\n❌ Stop loss preso - ${pips(l.sl, l.entry)} pips in loss`;
    case "cancel":
      return `${tag}\n\n⚪ Ordine non eseguito entro la validità: setup annullato, cancella l'ordine pendente.`;
  }
}

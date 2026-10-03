import type { SmcResult } from "./engine";
import type { TrackEvent } from "./tradeTracker";
import type { OrderType } from "./signalState";
import { SYMBOLS, fmt, type SmcSymbol } from "./symbols";

// Pip per strumento (vedi symbols.ts): oro 0,10$ (17$ di movimento = 170 pips), forex 0,0001, BTC 1$.
export type SignalLevels = { dir: "long" | "short"; entry: number; sl: number; tp1: number | null; tp2: number };

const pips = (sym: SmcSymbol, a: number, b: number) => Math.round(Math.abs(a - b) / sym.pip);

// TP2 = obiettivo piu' lontano, TP1 = piu' vicino (chiusura parziale). I candidati sono il take profit
// 1:2 del piano e la prossima area di liquidita' nella direzione del trade, ordinati per distanza:
// altrimenti con una liquidita' oltre il TP 1:2 il "TP 1" risulterebbe piu' lontano del "TP 2".
// Se c'e' un solo livello valido, si usa solo come TP finale (nessun TP1).
export function levelsFromResult(r: SmcResult, sym: SmcSymbol = SYMBOLS.XAUUSD): SignalLevels {
  const long = r.dir === "long";
  const ahead = (n: number) => (long ? n > r.plan.entry : n < r.plan.entry);
  const sorted = [r.plan.tp, r.target?.level]
    .filter((n): n is number => typeof n === "number" && ahead(n))
    .sort((a, b) => Math.abs(a - r.plan.entry) - Math.abs(b - r.plan.entry))
    .filter((n, i, arr) => i === 0 || Math.abs(n - arr[i - 1]) > sym.mergeGap);
  const tp2 = sorted[sorted.length - 1] ?? r.plan.tp;
  const tp1 = sorted.length > 1 ? sorted[0] : null;
  return { dir: r.dir, entry: r.plan.entry, sl: r.plan.sl, tp1, tp2 };
}

// Nome dell'operazione: "SELL LIMIT"/"BUY LIMIT" per gli ordini pendenti, "SELL"/"BUY" per l'ingresso a mercato.
const label = (l: SignalLevels, type: OrderType) => `${l.dir === "long" ? "BUY" : "SELL"}${type === "limit" ? " LIMIT" : ""}`;

// Segnale pulito: solo il nome dell'operazione (SELL LIMIT / BUY LIMIT per gli ordini pendenti,
// SELL / BUY per l'ingresso a mercato), l'entry, i target e lo stop. Nessun'altra riga.
export function buildSignalCard(l: SignalLevels, type: OrderType, sym: SmcSymbol = SYMBOLS.XAUUSD): string {
  const f2 = (n: number) => fmt(sym, n);
  const tps = l.tp1 !== null ? `TP 1 : ${f2(l.tp1)}\nTP 2 : ${f2(l.tp2)}` : `TP : ${f2(l.tp2)}`;
  return `${sym.name} ${label(l, type)} ${f2(l.entry)}\n\n${tps}\n\nSL : ${f2(l.sl)}`;
}

// Messaggi di esito, brevi: ordine eseguito, TP presi (+ pips dall'ingresso), stop preso (- pips), ordine scaduto.
export function buildOutcomeMessage(event: TrackEvent, l: SignalLevels, type: OrderType, sym: SmcSymbol = SYMBOLS.XAUUSD): string {
  const tag = `${sym.name} ${label(l, type)} ${fmt(sym, l.entry)}`;
  switch (event) {
    case "entry":
      return `${tag}\n\n🎯 Ordine eseguito`;
    case "tp1":
      return `${tag}\n\n✅ TP 1 preso + ${pips(sym, l.tp1 ?? l.tp2, l.entry)} pips`;
    case "tp2":
      return `${tag}\n\n✅ TP 2 preso + ${pips(sym, l.tp2, l.entry)} pips in profit`;
    case "sl":
      return `${tag}\n\n❌ Stop loss preso - ${pips(sym, l.sl, l.entry)} pips in loss`;
    case "cancel":
      return `${tag}\n\n⚪ Ordine non eseguito, annullato`;
  }
}

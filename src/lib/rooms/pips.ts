// Calcolo dei pips dai prezzi del segnale, per i canali che non li scrivono ("TP1 hit", "stop loss colpito" senza numeri).
// Un pip e' la misura abituale dello strumento: oro 0,1 dollari (3792 -> 3812 = 200 pips, come nei canali di segnali sull'oro),
// argento 0,01, coppie con lo yen 0,01, le altre coppie di valute 0,0001, indici e criptovalute 1 punto.
export function pipSize(symbol: string | null | undefined): number {
  const s = (symbol ?? "").toUpperCase();
  if (s === "XAUUSD") return 0.1;
  if (s === "XAGUSD") return 0.01;
  if (/^(BTC|ETH|BNB|SOL|XRP|ADA|DOGE|LTC|DOT|AVAX|LINK|TRX)USDT?$/.test(s)) return 1; // crypto: BTCUSD ha 6 lettere ma non e' una coppia di valute
  if (/^[A-Z]{3}JPY$/.test(s) || /^JPY[A-Z]{3}$/.test(s)) return 0.01;
  if (/^[A-Z]{6}$/.test(s)) return 0.0001;
  return 1;
}

export type Levels = { symbol: string | null; entryLow: number | null; entryHigh: number | null; stopLoss: number | null; takeProfits: number[] | null };

const mid = (l: Levels): number | null => (l.entryLow !== null && l.entryHigh !== null ? (l.entryLow + l.entryHigh) / 2 : l.entryLow ?? l.entryHigh);
const round1 = (v: number) => Math.round(v * 10) / 10;

// Pips di un aggiornamento che non li dichiara, dai livelli del segnale a cui risponde:
//   TP n preso      -> distanza dall'entrata al take profit n
//   target finale   -> distanza dall'entrata all'ultimo take profit
//   stop colpito    -> meno la distanza dall'entrata allo stop
//   "1R", "2R"      -> multiplo della distanza entrata-stop
// Per gli altri aggiornamenti (stop a pareggio, chiusura manuale...) non si inventa niente: null.
export function derivePips(l: Levels, u: { type: string; tpIndexes: number[]; r?: number | null }): number | null {
  const entry = mid(l);
  if (entry === null) return null;
  const size = pipSize(l.symbol);
  const tps = l.takeProfits ?? [];
  if (u.type === "progress" && u.r && l.stopLoss !== null) return round1((u.r * Math.abs(entry - l.stopLoss)) / size); // "1R": il rischio (entrata-stop) moltiplicato
  if (u.type === "tp_hit" && u.tpIndexes.length) {
    const tp = tps[Math.max(...u.tpIndexes) - 1];
    return tp === undefined ? null : round1(Math.abs(tp - entry) / size);
  }
  if (u.type === "final_target" && tps.length) return round1(Math.abs(tps[tps.length - 1] - entry) / size);
  if (u.type === "stop_hit" && l.stopLoss !== null) return -round1(Math.abs(l.stopLoss - entry) / size);
  return null;
}

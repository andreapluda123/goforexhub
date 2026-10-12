// Strumenti supportati dal generatore SMC automatico (Telegram). Il motore SMC ragiona in ATR, quindi
// funziona su qualunque mercato: qui cambiano solo dati, formattazione dei prezzi e convenzioni.

export type SymbolId = "XAUUSD" | "BTCUSD" | "GBPUSD";

export interface SmcSymbol {
  id: SymbolId;
  td: string; // simbolo TwelveData
  name: string; // nome mostrato nei messaggi
  asset: string; // come lo chiama il trader nel testo ("GOLD", "BITCOIN"...)
  desc: string; // descrizione per il prompt del testo
  decimals: number; // decimali dei prezzi nei messaggi
  axisDecimals: number; // decimali sull'asse e sulle etichette del grafico
  keyDecimals: number; // arrotondamento della chiave del setup (evita falsi "nuovi setup" per rumore)
  pip: number; // 1 pip in unita' di prezzo (oro 0,10$, forex 0,0001, BTC 1$)
  minAtr: number; // sotto questa ATR i dati sono piatti/anomali: nessun segnale
  mergeGap: number; // livelli piu' vicini di cosi' contano come uno solo (TP1/TP2)
  alwaysOpen: boolean; // mercato 24/7 (crypto)
  futures?: string; // future perpetuo Binance da cui prendere i volumi per il profilo (assente = profilo per tempo)
}

export const SYMBOLS: Record<SymbolId, SmcSymbol> = {
  XAUUSD: { id: "XAUUSD", td: "XAU/USD", name: "XAUUSD", asset: "GOLD", desc: "oro", decimals: 2, axisDecimals: 0, keyDecimals: 2, pip: 0.1, minAtr: 2, mergeGap: 0.5, alwaysOpen: false, futures: "XAUUSDT" },
  BTCUSD: { id: "BTCUSD", td: "BTC/USD", name: "BTCUSD", asset: "BITCOIN", desc: "Bitcoin", decimals: 0, axisDecimals: 0, keyDecimals: 0, pip: 1, minAtr: 50, mergeGap: 150, alwaysOpen: true, futures: "BTCUSDT" },
  GBPUSD: { id: "GBPUSD", td: "GBP/USD", name: "GBPUSD", asset: "STERLINA", desc: "sterlina contro dollaro", decimals: 5, axisDecimals: 5, keyDecimals: 4, pip: 0.0001, minAtr: 0.0008, mergeGap: 0.0005, alwaysOpen: false },
};

// ---- PROGRAMMAZIONE: quali strumenti vengono analizzati e quando ----
// Per cambiare strumento basta modificare queste due liste (poi deploy). Se ne metti piu' di uno,
// vengono analizzati tutti, ognuno con il suo stato e i suoi segnali indipendenti.
//   WEEKDAYS  quando i mercati tradizionali sono aperti (lun-ven)
//   WEEKEND   quando oro e forex sono chiusi (da venerdi' 21 UTC a domenica 22 UTC)
export const SCHEDULE: { weekdays: SymbolId[]; weekend: SymbolId[] } = {
  weekdays: ["XAUUSD"],
  weekend: ["BTCUSD"],
};

export const ALL_SYMBOLS = Object.keys(SYMBOLS) as SymbolId[];

export function parseSymbol(s: string | null | undefined): SmcSymbol | null {
  const id = (s ?? "").toUpperCase() as SymbolId;
  return SYMBOLS[id] ?? null;
}

// Oro e forex chiusi dal venerdi' ~21:00 UTC alla domenica ~22:00 UTC; la crypto non chiude mai.
export function tradMarketClosed(now = new Date()): boolean {
  const d = now.getUTCDay();
  const h = now.getUTCHours();
  return d === 6 || (d === 5 && h >= 21) || (d === 0 && h < 22);
}

export function isClosed(sym: SmcSymbol, now = new Date()): boolean {
  return sym.alwaysOpen ? false : tradMarketClosed(now);
}

// Strumenti programmati adesso.
export function scheduledSymbols(now = new Date()): SmcSymbol[] {
  const ids = tradMarketClosed(now) ? SCHEDULE.weekend : SCHEDULE.weekdays;
  return ids.map((id) => SYMBOLS[id]);
}

export const fmt = (sym: SmcSymbol, n: number) => n.toFixed(sym.decimals);

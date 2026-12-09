// Lettore dei messaggi dei canali sorgente: trasforma il testo (o la didascalia di una foto) in un segnale strutturato.
// Il sito riceve TUTTI i messaggi grezzi dal bot sul VPS e qui decide cosa mostrare:
//   signal   segnale completo (direzione + strumento + stop e/o take profit)
//   lead     avviso primario breve, senza livelli ("Sell XAUUSD Now", "SELL NOW 3991"): il trader lo manda PRIMA del segnale
//            completo; si mostra come notifica a se' ("XAUUSD SELL NOW")
//   update   aggiornamento di un segnale gia' aperto (TP preso, stop a pareggio, chiusura...). Nei canali e' una RISPOSTA al
//            messaggio del segnale: il legame col segnale si fa con l'ID del messaggio a cui risponde, non qui
//   comment  tutto il resto (commenti, saluti, link): non si mostra
// I formati riconosciuti vengono dagli screenshot dei canali sorgente (novembre 2026).

export type Side = "buy" | "sell";
export type OrderType = "market" | "limit" | "stop" | "unspecified";
export type Kind = "signal" | "lead" | "update" | "comment";

export type UpdateType = "tp_hit" | "final_target" | "breakeven" | "be_hit" | "cancel" | "close" | "stop_hit" | "progress";
export interface UpdateInfo {
  type: UpdateType;
  tpIndexes: number[]; // quali TP risultano presi (1, 2, 3...)
  prices: { price: number; pips: number | null }[]; // formato "3895 120pips"
  pips: number | null; // pips dichiarati dal trader (non verificati)
  partial: boolean; // chiusura parziale
  manual: boolean; // "close this trade manually"
  atEntry: boolean; // chiusa all'entrata (a pareggio)
  alsoBreakeven: boolean; // oltre al resto, sposta lo stop a pareggio
  late: boolean; // "se qualcuno e' ancora dentro"
  r: number | null; // risultato in multipli del rischio ("1R", "2r"): distanza entrata-stop moltiplicata
}

export interface ParsedMessage {
  kind: Kind;
  symbol: string | null; // normalizzato (GOLD -> XAUUSD)
  side: Side | null;
  orderType: OrderType;
  entryLow: number | null; // se c'e' un intervallo (3980 - 3985) sono i due estremi, altrimenti uguali
  entryHigh: number | null;
  stopLoss: number | null;
  takeProfits: number[];
  declaredRR: string | null; // es. "1:6" cosi' come scritto nel messaggio
  tags: string[]; // es. ["risky"]
  consistent: boolean | null; // livelli coerenti con la direzione? null se non verificabile
  notes: string[]; // anomalie trovate (da mostrare nel pannello di controllo, non agli utenti)
  update: UpdateInfo | null;
}

const NUM = String.raw`(\d+(?:[.,]\d+)?)`;
const toNum = (s: string) => parseFloat(s.replace(",", "."));

const INDEX_ALIASES: Record<string, string> = {
  NAS100: "NAS100", US100: "NAS100", NASDAQ: "NAS100", NDX: "NAS100", USTEC: "NAS100",
  US30: "US30", DOW: "US30", DJ30: "US30", DJI: "US30", "DOW JONES": "US30",
  SPX500: "SPX500", US500: "SPX500", SP500: "SPX500", "S&P500": "SPX500", "S&P 500": "SPX500",
  GER40: "GER40", DE40: "GER40", DAX: "GER40", GER30: "GER40",
  UK100: "UK100", FTSE: "UK100", JPN225: "JPN225", NIKKEI: "JPN225",
};
const CRYPTO = new Set(["BTCUSD", "ETHUSD", "BTCUSDT", "ETHUSDT", "SOLUSD", "XRPUSD", "BNBUSD", "BNBUSDT", "SOLUSDT", "XRPUSDT", "ADAUSD", "DOGEUSD", "LTCUSD", "DOTUSD", "AVAXUSD", "LINKUSD", "TRXUSD"]);
const CCY = new Set(["USD", "EUR", "GBP", "JPY", "CHF", "AUD", "NZD", "CAD"]);

function findSymbol(text: string): string | null {
  const up = text.toUpperCase();
  if (/\bXAU\s*\/?\s*USD\b/.test(up) || /\bGOLD\b/.test(up)) return "XAUUSD";
  if (/\bXAG\s*\/?\s*USD\b/.test(up) || /\bSILVER\b/.test(up)) return "XAGUSD";
  for (const [alias, name] of Object.entries(INDEX_ALIASES)) {
    const esc = alias.replace(/[.*+?^${}()|[\]\\&]/g, "\\$&");
    if (new RegExp(String.raw`(^|[^A-Z0-9])${esc}([^A-Z0-9]|$)`).test(up)) return name;
  }
  for (const m of up.matchAll(/\b([A-Z]{3})\s*\/?\s*([A-Z]{3})\b/g)) {
    if (CCY.has(m[1]) && CCY.has(m[2]) && m[1] !== m[2]) return m[1] + m[2];
  }
  for (const m of up.matchAll(/\b[A-Z]{3,5}USDT?\b/g)) if (CRYPTO.has(m[0])) return m[0];
  return null;
}

function parseUpdate(text: string): UpdateInfo | null {
  const low = text.toLowerCase();
  // "1r", "2R", "1.5r": il trader dice a che punto e' il trade in multipli del rischio (distanza entrata-stop)
  const rM = low.trim().match(/^(\d+(?:[.,]\d+)?)\s*r\b\W*$/);
  if (rM) return { type: "progress", tpIndexes: [], prices: [], pips: null, partial: false, manual: false, atEntry: false, alsoBreakeven: false, late: false, r: toNum(rM[1]) };
  const tpIndexes = [...new Set([...low.matchAll(/\btp[\s-]*([1-9])\b/g)].map((m) => parseInt(m[1], 10)))].sort();
  const hitWord = /\b(hit|smashed|done|reached|raggiunto|preso|taken)\b/.test(low);
  const prices: UpdateInfo["prices"] = [];
  for (const line of text.split("\n")) {
    const m = line.trim().match(new RegExp(String.raw`^${NUM}\s+${NUM}\s*pips?\b`, "i"));
    if (m) prices.push({ price: toNum(m[1]), pips: toNum(m[2]) });
  }
  const pipsM = text.match(new RegExp(String.raw`([+-]?\d+(?:[.,]\d+)?)\s*pips?\b`, "i"));
  const stopHit = /\b(stopped\s*out|stop\s*loss\s*hit|sl\s*hit|hit\s*sl|stop\s*hit|stoppato)\b/.test(low);
  const finalTarget = /\bfinal\s*target\b|\ball\s*targets?\b/.test(low);
  // "BE hit" / "breakeven hit": il prezzo e' tornato allo stop a pareggio, il trade e' chiuso a zero. NON e' lo spostamento dello stop.
  const beHit = /\bbe\s*(?:is\s*)?(?:hit|reached|taken|triggered|stopped)\b|\b(?:hit|reached)\s*be\b|break[\s-]*even\s*(?:is\s*)?(?:hit|reached|triggered)|\b(?:hit|reached)\s*break[\s-]*even/.test(low);
  // "Cancel": l'ordine in attesa e' stato annullato (prezzo ripartito senza toccare l'entrata). Solo in messaggi brevi.
  const cancel = /\bcancel(?:l?ed|ling)?\b|\bannull\w+/.test(low) && text.length < 100;
  // Spostare lo stop a pareggio: "set BE", "BE", "SL BE", "take partial SL BE", "take some and BE", "move to BE", "breakeven"
  const breakeven = !beHit && (/break[\s-]*even|\bsl\s*be\b|\bset\s*be\b|\b(?:sl|stop|move|moving)\s*to\s*be\b|\b(?:sl|stop(?:\s*loss)?)\s*(?:at|to|on)\s*(?:the\s*)?entry\b|\b(?:and|&)\s*be\b|pareggio/.test(low) || /^[\s\W]*be[\s\W]*$/.test(low));
  const closeWord = /\bclose\b[^\n]{0,30}\b(trade|partial|manually|position|now)\b|\bclosed\b|\bclosing\b|\bchiud\w+/.test(low);
  const hasTp = tpIndexes.length > 0 && hitWord;
  if (!(stopHit || finalTarget || breakeven || beHit || cancel || closeWord || hasTp || prices.length || (pipsM && text.length < 60))) return null;
  const info: UpdateInfo = {
    type: beHit ? "be_hit" : cancel ? "cancel" : closeWord ? "close" : stopHit ? "stop_hit" : breakeven ? "breakeven" : finalTarget ? "final_target" : hasTp ? "tp_hit" : "progress",
    tpIndexes: hasTp || closeWord ? tpIndexes : [],
    prices,
    pips: pipsM ? toNum(pipsM[1]) : null,
    partial: /\bpartial/.test(low),
    manual: /\bmanual/.test(low),
    atEntry: /\bat\s*entry\b|\ba\s*pareggio\b/.test(low),
    alsoBreakeven: breakeven && closeWord,
    late: /still\s*holding|ancora\s*dentro/.test(low),
    r: null,
  };
  return info;
}

export function parseMessage(raw: string): ParsedMessage {
  // pulizia: via link, emoji e simboli decorativi; spazi normali
  const text = raw
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/[–—−]/g, "-")
    .replace(/[ \t]+/g, " ")
    .trim();

  const out: ParsedMessage = { kind: "comment", symbol: null, side: null, orderType: "unspecified", entryLow: null, entryHigh: null, stopLoss: null, takeProfits: [], declaredRR: null, tags: [], consistent: null, notes: [], update: null };
  if (!text) return out;

  const sideM = text.match(/\b(buy|sell)\b/i);
  out.side = sideM ? (sideM[1].toLowerCase() as Side) : null;
  out.symbol = findSymbol(text);

  // tipo di ordine
  if (/\b(buy|sell)[\s-]*limit\b/i.test(text) || /\blimit\b/i.test(text)) out.orderType = "limit";
  else if (/\b(buy|sell)[\s-]*stop\b(?!\s*loss)/i.test(text)) out.orderType = "stop";
  else if (/\b(now|market|a mercato|ora)\b/i.test(text)) out.orderType = "market";

  // ingresso: "Entry: 3980 - 3985", "Entry (limit order): 3888.7", "ENTRY @ 1.10884", "SELL-LIMIT @0.46603", "SELL NOW 3991", "XAUUSD SELL 3899.64"
  const range = new RegExp(String.raw`entry[^\d\n]{0,25}?${NUM}(?:\s*-\s*${NUM})?`, "i").exec(text)
    ?? new RegExp(String.raw`(?:limit|stop)\s*@?\s*${NUM}`, "i").exec(text)
    ?? new RegExp(String.raw`\b(?:buy|sell)(?:\s+now)?\s+${NUM}`, "i").exec(text);
  if (range) {
    const a = toNum(range[1]);
    const b = range[2] ? toNum(range[2]) : a;
    out.entryLow = Math.min(a, b);
    out.entryHigh = Math.max(a, b);
  }

  // stop loss: "SL: 3997", "SL 3900.7"
  const sl = new RegExp(String.raw`\bsl\b\s*[:@]?\s*${NUM}`, "i").exec(text) ?? new RegExp(String.raw`\bstop\s*loss\b\s*[:@]?\s*${NUM}`, "i").exec(text);
  if (sl) out.stopLoss = toNum(sl[1]);

  // take profit: "TP: 3962/3940/3910", oppure "TP1 3878.7 / TP2 3858.7", "TP 1 : 3884"
  const tps: number[] = [];
  const combined = new RegExp(String.raw`\btp\s*[:@]?\s*${NUM}(?:\s*/\s*${NUM})+`, "i").exec(text);
  if (combined) {
    for (const n of combined[0].replace(/^tp\s*[:@]?\s*/i, "").split("/")) tps.push(toNum(n.trim()));
  } else {
    const found = new Map<number, number>();
    for (const m of text.matchAll(new RegExp(String.raw`\btp\s*([1-9])\s*[:@]?\s*${NUM}`, "gi"))) found.set(parseInt(m[1], 10), toNum(m[2]));
    if (found.size) for (const k of [...found.keys()].sort((x, y) => x - y)) tps.push(found.get(k)!);
    else {
      const single = new RegExp(String.raw`\b(?:tp|take\s*profit)\b\s*[:@]?\s*${NUM}`, "i").exec(text);
      if (single) tps.push(toNum(single[1]));
    }
  }
  out.takeProfits = tps;

  const rr = /\b1\s*:\s*(\d+(?:[.,]\d+)?)\s*rr\b/i.exec(text);
  if (rr) out.declaredRR = `1:${rr[1]}`;
  for (const tag of ["risky", "scalping", "slowly"]) if (new RegExp(String.raw`\b${tag}\b`, "i").test(text)) out.tags.push(tag);

  // classificazione
  const hasLevels = out.stopLoss !== null || out.takeProfits.length > 0;
  if (out.side && hasLevels && (out.entryLow !== null || out.orderType === "market")) out.kind = "signal";
  else {
    const upd = parseUpdate(text);
    if (upd) { out.kind = "update"; out.update = upd; }
    else if (out.side && (out.symbol || out.entryLow !== null || out.orderType === "market") && text.length < 80) out.kind = "lead";
  }

  // controllo di coerenza dei livelli
  if (out.kind === "signal" && out.entryLow !== null) {
    const ref = out.entryLow;
    const sellSide = out.side === "sell";
    const slOk = out.stopLoss === null || (sellSide ? out.stopLoss > out.entryHigh! : out.stopLoss < ref);
    const tpOk = out.takeProfits.every((tp) => (sellSide ? tp < ref : tp > ref));
    const ordered = out.takeProfits.every((tp, i, a) => i === 0 || (sellSide ? tp < a[i - 1] : tp > a[i - 1]));
    out.consistent = slOk && tpOk && ordered;
    if (!out.consistent) out.notes.push("livelli non coerenti con la direzione: controllare");
  }
  if (out.kind === "signal" && !out.symbol) out.notes.push("strumento non riconosciuto");
  if (out.kind === "signal" && out.stopLoss === null) out.notes.push("manca lo stop loss");
  return out;
}

import { SYMBOLS } from "@/lib/smc/symbols";
import { buildSignalCard, buildOutcomeMessage, type SignalLevels } from "@/lib/smc/telegramSignal";
import { createAdminClient } from "@/lib/supabase/public";

// Setup di un EA (solo oro) pubblicati su Telegram e relativo esito. L'EA gira su MetaTrader dell'utente e chiama
// due endpoint (/api/signals/ingest e /api/signals/event); qui ci sono validazione, formato dei messaggi e statistiche.
export const GOLD = SYMBOLS.XAUUSD;

export type SetupInput = { ref: string; side: "buy" | "sell"; entry: number; sl: number; tp: number };
export type EventInput = { ref: string; event: "tp" | "sl" | "closed"; price?: number };

const isNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
const REF_OK = /^[A-Za-z0-9_.:-]{1,64}$/;

// Solo oro: accetta XAUUSD e le varianti dei broker (XAUUSDm, XAUUSD.r, GOLD...).
export const isGold = (symbol: unknown) => typeof symbol === "string" && /^(XAU|GOLD)/i.test(symbol.trim());

export function parseSetup(body: unknown): { ok: true; v: SetupInput } | { ok: false; error: string } {
  const b = body as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return { ok: false, error: "corpo JSON mancante" };
  if (!isGold(b.symbol)) return { ok: false, error: "solo XAUUSD" };
  if (typeof b.ref !== "string" || !REF_OK.test(b.ref)) return { ok: false, error: "ref non valido" };
  const side = typeof b.side === "string" ? b.side.toLowerCase() : "";
  if (side !== "buy" && side !== "sell") return { ok: false, error: "side deve essere buy o sell" };
  const { entry, sl, tp } = b;
  if (!isNum(entry) || !isNum(sl) || !isNum(tp)) return { ok: false, error: "entry, sl e tp devono essere numeri" };
  if (entry < 500 || entry > 20000) return { ok: false, error: "prezzo fuori range" };
  const ordered = side === "buy" ? sl < entry && entry < tp : tp < entry && entry < sl;
  if (!ordered) return { ok: false, error: "livelli incoerenti con la direzione" };
  const risk = Math.abs(entry - sl);
  if (risk < 1 || risk > 100) return { ok: false, error: "distanza dello stop fuori range" };
  return { ok: true, v: { ref: b.ref, side, entry, sl, tp } };
}

export function parseEvent(body: unknown): { ok: true; v: EventInput } | { ok: false; error: string } {
  const b = body as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return { ok: false, error: "corpo JSON mancante" };
  if (typeof b.ref !== "string" || !REF_OK.test(b.ref)) return { ok: false, error: "ref non valido" };
  const ev = typeof b.event === "string" ? b.event.toLowerCase() : "";
  if (ev !== "tp" && ev !== "sl" && ev !== "closed") return { ok: false, error: "event deve essere tp, sl o closed" };
  if (b.price !== undefined && !isNum(b.price)) return { ok: false, error: "price non valido" };
  if (ev === "closed" && !isNum(b.price)) return { ok: false, error: "per closed serve price" };
  return { ok: true, v: { ref: b.ref, event: ev, price: b.price as number | undefined } };
}

export const levelsOf = (s: Pick<SetupInput, "side" | "entry" | "sl" | "tp">): SignalLevels => ({
  dir: s.side === "buy" ? "long" : "short",
  entry: s.entry,
  sl: s.sl,
  tp1: null,
  tp2: s.tp,
});

export const setupMessage = (s: SetupInput) => buildSignalCard(levelsOf(s), "market", GOLD);

// Esito: prezzo di uscita, risultato in R e in pips (1 pip = 0,10 $), e testo del messaggio Telegram.
export function outcomeOf(s: SetupInput, e: EventInput) {
  const long = s.side === "buy";
  const exit = e.event === "tp" ? s.tp : e.event === "sl" ? s.sl : (e.price as number);
  const move = long ? exit - s.entry : s.entry - exit;
  const risk = Math.abs(s.entry - s.sl);
  const r = move / risk;
  const pips = Math.round(move / GOLD.pip);
  const lv = levelsOf(s);
  let text: string;
  if (e.event === "tp") text = buildOutcomeMessage("tp2", lv, "market", GOLD);
  else if (e.event === "sl") text = buildOutcomeMessage("sl", lv, "market", GOLD);
  else text = `XAUUSD ${long ? "BUY" : "SELL"} ${s.entry.toFixed(2)}\n\n⚪ Chiuso a ${exit.toFixed(2)}: ${pips >= 0 ? "+" : "-"} ${Math.abs(pips)} pips ${pips >= 0 ? "in profit" : "in loss"}`;
  return { exit, r: Math.round(r * 100) / 100, pips, text };
}

// ---------- lettura per la pagina del sito ----------
export type SignalRow = { id: string; side: "buy" | "sell"; entry: number; sl: number; tp: number; status: "open" | "tp" | "sl" | "closed"; opened_at: string; result_r: number | null; result_pips: number | null };
export type SignalRecord = { rows: SignalRow[]; closed: number; wins: number; totalR: number; totalPips: number; since: string | null };

export async function getSignalRecord(limit = 25): Promise<SignalRecord> {
  const empty: SignalRecord = { rows: [], closed: 0, wins: 0, totalR: 0, totalPips: 0, since: null };
  const admin = createAdminClient();
  if (!admin) return empty;
  try {
    const { data: rows } = await admin.from("ea_signals").select("id, side, entry, sl, tp, status, opened_at, result_r, result_pips").eq("published", true).order("opened_at", { ascending: false }).limit(limit);
    const { data: closed } = await admin.from("ea_signals").select("result_r, result_pips, opened_at").eq("published", true).neq("status", "open").limit(5000);
    const c = (closed ?? []) as { result_r: number | null; result_pips: number | null; opened_at: string }[];
    const { data: first } = await admin.from("ea_signals").select("opened_at").eq("published", true).order("opened_at", { ascending: true }).limit(1);
    return {
      rows: (rows ?? []) as SignalRow[],
      closed: c.length,
      wins: c.filter((x) => (x.result_r ?? 0) > 0).length,
      totalR: Math.round(c.reduce((a, x) => a + (x.result_r ?? 0), 0) * 100) / 100,
      totalPips: Math.round(c.reduce((a, x) => a + (x.result_pips ?? 0), 0)),
      since: first?.[0]?.opened_at ?? null,
    };
  } catch {
    return empty;
  }
}

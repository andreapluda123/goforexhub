import { createAdminClient } from "@/lib/supabase/public";
import type { SmcResult } from "./engine";

// Identifica UN setup specifico (non il prezzo del momento): due chiamate diverse che vedono
// la stessa zona/entry/stop/target sono "lo stesso setup", anche se il prezzo nel frattempo è
// cambiato. Arrotondato a 2 decimali per non far scattare un "nuovo setup" per rumore in centesimi.
export function setupKey(r: SmcResult, decimals = 2): string {
  const f = (n: number) => n.toFixed(decimals);
  return `${r.plan.type}|${r.dir}|${f(r.plan.entry)}|${f(r.plan.sl)}|${f(r.plan.tp)}`;
}

export type OrderType = "limit" | "market";

// Il tipo d'ordine (limit = ordine pendente, market = ingresso a mercato) vive nel prefisso della
// chiave del setup, cosi' non serve una colonna in piu' sul database. Le chiavi senza prefisso
// (salvate prima di questa modifica) erano setup a mercato.
export function orderTypeOf(setupKeyValue: string): OrderType {
  return setupKeyValue.startsWith("limit|") ? "limit" : "market";
}

export type SignalState = {
  setup_key: string;
  dir: "long" | "short";
  entry: number;
  sl: number;
  tp1: number | null;
  tp2: number;
  phase: "pending" | "active" | "closed";
  tp1_hit: boolean;
  activated_at: number | null;
  sent_at: number;
  valid_until: number | null;
};

const COLUMNS = "setup_key, dir, entry, sl, tp1, tp2, phase, tp1_hit, activated_at, sent_at, valid_until";

// Entrambe le funzioni lanciano un errore se Supabase non risponde o la tabella non esiste:
// il chiamante deve NON inviare nulla in quel caso, altrimenti senza stato ogni controllo
// ogni 30 minuti sembrerebbe un "setup nuovo" e rimanderebbe lo stesso segnale all'infinito.
export async function getSignalState(id: string): Promise<SignalState | null> {
  const admin = createAdminClient();
  if (!admin) throw new Error("supabase admin client not configured");
  const { data, error } = await admin.from("smc_signal_state").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(`signal state read failed: ${error.message}`);
  return (data as SignalState | null) ?? null;
}

export async function saveSignalState(id: string, state: SignalState): Promise<void> {
  const admin = createAdminClient();
  if (!admin) throw new Error("supabase admin client not configured");
  const { error } = await admin.from("smc_signal_state").upsert({ id, ...state, updated_at: new Date().toISOString() });
  if (error) throw new Error(`signal state write failed: ${error.message}`);
}

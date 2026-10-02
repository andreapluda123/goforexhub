import { createAdminClient } from "@/lib/supabase/public";
import type { SmcResult } from "./engine";

// Identifica UN setup specifico (non il prezzo del momento): due chiamate diverse che vedono
// la stessa zona/entry/stop/target sono "lo stesso setup", anche se il prezzo nel frattempo è
// cambiato. Arrotondato a 2 decimali per non far scattare un "nuovo setup" per rumore in centesimi.
export function setupKey(r: SmcResult): string {
  const f = (n: number) => n.toFixed(2);
  return `${r.dir}|${f(r.plan.entry)}|${f(r.plan.sl)}|${f(r.plan.tp)}`;
}

type State = { setup_key: string; entry_notified: boolean };

// Entrambe le funzioni lanciano un errore se Supabase non risponde o la tabella non esiste:
// il chiamante deve NON inviare nulla in quel caso, altrimenti senza stato ogni controllo
// ogni 30 minuti sembrerebbe un "setup nuovo" e rimanderebbe lo stesso segnale all'infinito.
export async function getSignalState(id: string): Promise<State | null> {
  const admin = createAdminClient();
  if (!admin) throw new Error("supabase admin client not configured");
  const { data, error } = await admin.from("smc_signal_state").select("setup_key, entry_notified").eq("id", id).maybeSingle();
  if (error) throw new Error(`signal state read failed: ${error.message}`);
  return data ?? null;
}

export async function saveSignalState(id: string, state: State): Promise<void> {
  const admin = createAdminClient();
  if (!admin) throw new Error("supabase admin client not configured");
  const { error } = await admin.from("smc_signal_state").upsert({ id, ...state, updated_at: new Date().toISOString() });
  if (error) throw new Error(`signal state write failed: ${error.message}`);
}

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

export async function getSignalState(id: string): Promise<State | null> {
  const admin = createAdminClient();
  if (!admin) return null;
  const { data } = await admin.from("smc_signal_state").select("setup_key, entry_notified").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function saveSignalState(id: string, state: State): Promise<void> {
  const admin = createAdminClient();
  if (!admin) return;
  await admin.from("smc_signal_state").upsert({ id, ...state, updated_at: new Date().toISOString() });
}

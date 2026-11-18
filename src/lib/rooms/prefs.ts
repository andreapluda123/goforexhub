import { createAdminClient } from "@/lib/supabase/public";
import { ROOM_IDS, type RoomId } from "@/lib/rooms/config";

// Quali sale notificano un utente: l'interruttore della campanella. Salvato sulle iscrizioni push dell'utente (colonna `rooms`):
// null = tutte le sale a cui ha diritto. Se la colonna non esiste ancora, tutte accese.
export async function getRoomPrefs(userId: string | null): Promise<Record<RoomId, boolean>> {
  const all = Object.fromEntries(ROOM_IDS.map((r) => [r, true])) as Record<RoomId, boolean>;
  const db = userId ? createAdminClient() : null;
  if (!db || !userId) return all;
  const { data, error } = await db.from("push_subscriptions").select("*").eq("user_id", userId);
  if (error || !data?.length) return all;
  const chosen = (data as { rooms?: string[] | null }[]).find((r) => Array.isArray(r.rooms))?.rooms;
  if (!chosen) return all;
  return Object.fromEntries(ROOM_IDS.map((r) => [r, chosen.includes(r)])) as Record<RoomId, boolean>;
}

export async function setRoomPref(userId: string, room: RoomId, on: boolean): Promise<{ ok: boolean; error?: string }> {
  const db = createAdminClient();
  if (!db) return { ok: false, error: "database not configured" };
  const cur = await getRoomPrefs(userId);
  cur[room] = on;
  const rooms = ROOM_IDS.filter((r) => cur[r]);
  const { error } = await db.from("push_subscriptions").update({ rooms }).eq("user_id", userId);
  return error ? { ok: false, error: error.message } : { ok: true };
}

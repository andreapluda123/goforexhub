import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/public";
import { LEVELS, type LevelId } from "@/lib/rooms/access";
import type { RoomId } from "@/lib/rooms/config";

export type AccessRow = {
  broker: string; account_number: string; status: "pending" | "approved" | "warning" | "removed" | "rejected"; level: number;
  requested_at: string; reviewed_at: string | null; note: string | null; warning_since: string | null; consent_at: string | null;
  deposit_seen: number | string | null; lots_window: number | string | null; checked_at: string | null;
};

export type Viewer = {
  signedIn: boolean;
  userId: string | null;
  founder: boolean;
  level: LevelId;          // 3 per il fondatore; per gli altri dipende dalla richiesta approvata
  access: AccessRow | null;
};

const founderList = () => (process.env.FOUNDER_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

// Chi sta guardando la pagina e a cosa ha diritto. Sempre calcolato sul server.
export async function getViewer(): Promise<Viewer> {
  const guest: Viewer = { signedIn: false, userId: null, founder: false, level: 0, access: null };
  const supabase = await createClient();
  if (!supabase) return guest;
  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  if (!user) return guest;
  const email = user.email?.toLowerCase();
  const founder = !!email && !!user.email_confirmed_at && founderList().includes(email);
  if (founder) return { signedIn: true, userId: user.id, founder: true, level: 3, access: null };
  const db = createAdminClient();
  const { data: row } = db
    ? await db.from("room_access").select("broker, account_number, status, level, requested_at, reviewed_at, note, warning_since, consent_at, deposit_seen, lots_window, checked_at").eq("user_id", user.id).maybeSingle()
    : { data: null };
  const access = (row as AccessRow | null) ?? null;
  const live = access && (access.status === "approved" || access.status === "warning");
  return { signedIn: true, userId: user.id, founder: false, level: live ? (Math.min(3, Math.max(0, access.level)) as LevelId) : 0, access };
}

export const roomsOf = (level: LevelId): RoomId[] => LEVELS[level].rooms;

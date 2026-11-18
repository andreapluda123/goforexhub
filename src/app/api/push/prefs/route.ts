import { NextRequest, NextResponse } from "next/server";
import { getViewer } from "@/lib/rooms/viewer";
import { getRoomPrefs, setRoomPref } from "@/lib/rooms/prefs";
import { ROOM_IDS, type RoomId } from "@/lib/rooms/config";

export const dynamic = "force-dynamic";
const H = { "Cache-Control": "no-store" };

// Le sale che notificano questo utente (GET) e l'interruttore di una sala (POST { room, on }).
export async function GET() {
  const v = await getViewer();
  if (!v.signedIn || !v.userId) return NextResponse.json({ error: "forbidden" }, { status: 403, headers: H });
  return NextResponse.json({ rooms: await getRoomPrefs(v.userId) }, { headers: H });
}

export async function POST(req: NextRequest) {
  const v = await getViewer();
  if (!v.signedIn || !v.userId || v.level < 1) return NextResponse.json({ error: "forbidden" }, { status: 403, headers: H });
  const b = (await req.json().catch(() => null)) as { room?: unknown; on?: unknown } | null;
  if (!b || typeof b.on !== "boolean" || typeof b.room !== "string" || !(ROOM_IDS as string[]).includes(b.room)) return NextResponse.json({ error: "bad request" }, { status: 400, headers: H });
  const r = await setRoomPref(v.userId, b.room as RoomId, b.on);
  if (!r.ok) return NextResponse.json({ error: "non salvato (serve la colonna rooms nel database)" }, { status: 503, headers: H });
  return NextResponse.json({ ok: true, rooms: await getRoomPrefs(v.userId) }, { headers: H });
}

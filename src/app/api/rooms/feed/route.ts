import { NextRequest, NextResponse } from "next/server";
import { getViewer, roomsOf } from "@/lib/rooms/viewer";
import { getInbox } from "@/lib/rooms/feed";
import { ROOM_NAMES } from "@/lib/rooms/config";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";

export const dynamic = "force-dynamic";

// Novita' delle sale a cui l'utente collegato ha diritto (il fondatore le vede tutte). Usata dalla casella notifiche mentre il sito e' aperto.
//   GET /api/rooms/feed?after=<id>&locale=it   ->  { items: [{ id, kind, room, roomName, title, at }] }  (piu' recenti per primi)
export async function GET(req: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  const viewer = await getViewer();
  if (!viewer.signedIn || viewer.level < 1) return NextResponse.json({ items: [] }, { headers });
  const after = Number(req.nextUrl.searchParams.get("after") ?? 0);
  const rawLocale = req.nextUrl.searchParams.get("locale") ?? "";
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const items = await getInbox(roomsOf(viewer.level), { limit: 15, afterId: Number.isFinite(after) && after > 0 ? after : undefined, locale });
  return NextResponse.json({ items: items.map((i) => ({ ...i, roomName: ROOM_NAMES[i.room] })) }, { headers });
}

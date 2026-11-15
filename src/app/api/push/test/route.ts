import { NextResponse } from "next/server";
import { getViewer } from "@/lib/rooms/viewer";
import { sendTestPush } from "@/lib/rooms/push";

export const dynamic = "force-dynamic";

// Manda una notifica di prova ai dispositivi iscritti dell'utente collegato.
export async function POST() {
  const viewer = await getViewer();
  if (!viewer.signedIn || !viewer.userId || viewer.level < 1) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const sent = await sendTestPush(viewer.userId);
  return NextResponse.json({ sent }, { headers: { "Cache-Control": "no-store" } });
}

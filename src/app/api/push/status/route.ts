import { NextResponse } from "next/server";
import { getViewer } from "@/lib/rooms/viewer";

export const dynamic = "force-dynamic";

// Dice solo se chi guarda ha diritto alle notifiche delle sale (per mostrare l'invito ad attivarle).
export async function GET() {
  const v = await getViewer();
  return NextResponse.json({ eligible: v.signedIn && v.level >= 1 }, { headers: { "Cache-Control": "no-store" } });
}

import { NextRequest, NextResponse } from "next/server";
import { hasValidKey } from "@/lib/apiKeys";
import { pushHealth } from "@/lib/rooms/push";

export const dynamic = "force-dynamic";

// Stato delle notifiche push, per chi ha la chiave delle sale (ROOMS_INGEST_API_KEY). Non invia nulla e non mostra dati degli utenti.
export async function GET(req: NextRequest) {
  if (!hasValidKey(req, ["ROOMS_INGEST_API_KEY"])) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await pushHealth(), { headers: { "Cache-Control": "no-store" } });
}

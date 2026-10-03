import { NextRequest, NextResponse } from "next/server";
import { getCandles } from "@/lib/smc/data";
import { SYMBOLS, parseSymbol } from "@/lib/smc/symbols";
import { planStatus } from "@/lib/smc/planStatus";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

// "2026-09-23 10:00 UTC" (formato di SmcResult.atH) -> millisecondi UTC.
function parseAtH(s: string): number | null {
  const m = s.match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) UTC$/);
  if (!m) return null;
  const t = Date.parse(`${m[1]}T${m[2]}:00Z`);
  return Number.isFinite(t) ? t : null;
}

// Stato di un'analisi già generata (in attesa, in corso, conclusa, scaduta): non consuma nessuna
// delle analisi gratuite, è solo una lettura di stato per il "semaforo" nell'interfaccia.
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const dir = sp.get("dir");
  const type = sp.get("type");
  const entry = Number(sp.get("entry"));
  const sl = Number(sp.get("sl"));
  const tp = Number(sp.get("tp"));
  const sinceTs = parseAtH(sp.get("since") ?? "");

  if (
    (dir !== "long" && dir !== "short") ||
    (type !== "limit" && type !== "market") ||
    !Number.isFinite(entry) ||
    !Number.isFinite(sl) ||
    !Number.isFinite(tp) ||
    sinceTs === null
  ) {
    return NextResponse.json({ status: "unknown" }, { headers: NO_STORE });
  }

  const candles = await getCandles((parseSymbol(sp.get("symbol")) ?? SYMBOLS.XAUUSD).id, "1h");
  if (!candles) return NextResponse.json({ status: "unknown" }, { headers: NO_STORE });

  const status = planStatus(candles, sinceTs, { dir, type, entry, sl, tp });
  return NextResponse.json({ status }, { headers: NO_STORE });
}

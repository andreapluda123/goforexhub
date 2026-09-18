import { NextRequest, NextResponse } from "next/server";
import { getEconomicCalendar } from "@/lib/providers/calendar";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get("from") ?? new Date().toISOString().slice(0, 10);
  const to = searchParams.get("to") ?? from;

  const data = await getEconomicCalendar({ from, to });
  return NextResponse.json(data);
}

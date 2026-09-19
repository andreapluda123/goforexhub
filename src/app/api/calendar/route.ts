import { NextRequest, NextResponse } from "next/server";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import { todayIn } from "@/lib/tz";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tz = searchParams.get("tz") ?? "UTC";
  const from = searchParams.get("from") ?? todayIn(tz);
  const to = searchParams.get("to") ?? from;

  const data = await getEconomicCalendar({ from, to, tz });
  return NextResponse.json(data);
}

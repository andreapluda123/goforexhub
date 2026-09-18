import { NextResponse } from "next/server";
import { getLiveQuotes } from "@/lib/providers/quotes";

export async function GET() {
  const data = await getLiveQuotes();
  return NextResponse.json(data);
}

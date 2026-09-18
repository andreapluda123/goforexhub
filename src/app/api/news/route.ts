import { NextResponse } from "next/server";
import { getForexNews } from "@/lib/providers/news";

export async function GET() {
  const data = await getForexNews();
  return NextResponse.json(data);
}

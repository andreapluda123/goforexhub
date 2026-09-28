import { NextRequest, NextResponse } from "next/server";
import { findProductKeyBySlug } from "@/data/products";
import { verifyPurchase } from "@/lib/products/verifyPurchase";
import { CONFLUENCE_TREND_SIGNALS_PINE } from "@/lib/products/confluenceTrendSignals";

export const dynamic = "force-dynamic";

const SOURCES: Record<string, string> = {
  "confluence-trend-signals": CONFLUENCE_TREND_SIGNALS_PINE,
};

export async function GET(req: NextRequest, { params }: { params: Promise<{ product: string }> }) {
  const { product: slug } = await params;
  const key = findProductKeyBySlug(slug);
  const sessionId = req.nextUrl.searchParams.get("session_id") ?? "";
  if (!key) return NextResponse.json({ error: "Prodotto sconosciuto" }, { status: 404 });

  const ok = await verifyPurchase(sessionId, key);
  if (!ok) return NextResponse.json({ error: "Acquisto non verificato" }, { status: 403 });

  return new NextResponse(SOURCES[key], {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${key}.pine"`,
      "Cache-Control": "no-store",
    },
  });
}

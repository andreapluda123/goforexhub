import { NextRequest, NextResponse } from "next/server";
import { findProductKeyBySlug } from "@/data/products";
import { verifyPurchase } from "@/lib/products/verifyPurchase";
import { PRODUCT_SOURCES, PRODUCT_FILE_NAMES } from "@/lib/products/sources";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ product: string }> }) {
  const { product: slug } = await params;
  const key = findProductKeyBySlug(slug);
  const sessionId = req.nextUrl.searchParams.get("session_id") ?? "";
  if (!key) return NextResponse.json({ error: "Prodotto sconosciuto" }, { status: 404 });

  const ok = await verifyPurchase(sessionId, key);
  if (!ok) return NextResponse.json({ error: "Acquisto non verificato" }, { status: 403 });

  return new NextResponse(PRODUCT_SOURCES[key], {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${PRODUCT_FILE_NAMES[key]}"`,
      "Cache-Control": "no-store",
    },
  });
}

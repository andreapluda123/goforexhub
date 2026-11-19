import { NextRequest, NextResponse } from "next/server";
import { findProductKeyBySlug } from "@/data/products";
import { purchaseVersion } from "@/lib/products/verifyPurchase";
import { sourceFor, fileNameFor } from "@/lib/products/sources";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ product: string }> }) {
  const { product: slug } = await params;
  const key = findProductKeyBySlug(slug);
  const sessionId = req.nextUrl.searchParams.get("session_id") ?? "";
  if (!key) return NextResponse.json({ error: "Prodotto sconosciuto" }, { status: 404 });

  const version = await purchaseVersion(sessionId, key);
  if (!version) return NextResponse.json({ error: "Acquisto non verificato" }, { status: 403 });

  return new NextResponse(sourceFor(key, version), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${fileNameFor(key, version)}"`,
      "Cache-Control": "no-store",
    },
  });
}

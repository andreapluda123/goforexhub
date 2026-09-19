import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auditRecent, runPipeline, type RunResult } from "@/lib/articles/generate";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

// Chiamata dal cron di Vercel (che invia "Authorization: Bearer $CRON_SECRET").
// ?n=2 numero di articoli da generare; ?dry=1 genera senza salvare (anteprima); ?audit=1 solo ricontrollo.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const n = Math.min(4, Math.max(1, parseInt(request.nextUrl.searchParams.get("n") ?? "2", 10) || 2));
  const dry = request.nextUrl.searchParams.get("dry") === "1";
  try {
    const auditOnly = request.nextUrl.searchParams.get("audit") === "1";
    const result: RunResult = auditOnly ? { created: [], skipped: [] } : await runPipeline(n, dry);
    if (!dry) result.audited = await auditRecent(2);
    if (!dry && (result.created.length || result.audited?.some((a) => !a.passed))) {
      revalidatePath("/[locale]/analisi", "page");
      revalidatePath("/[locale]/analisi/[slug]", "page");
      revalidatePath("/[locale]", "page");
    }
    return NextResponse.json(result);
  } catch (e) {
    console.error("cron articles failed:", e);
    return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 500 });
  }
}

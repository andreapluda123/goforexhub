import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auditRecent, runPipeline, startBudget, type RunResult } from "@/lib/articles/generate";
import { createAdminClient } from "@/lib/supabase/public";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

// Chiamata dal cron di Vercel (che invia "Authorization: Bearer $CRON_SECRET").
//   ?n=1        numero di articoli da generare (1 al giorno)
//   ?ifnone=1   genera solo se oggi (UTC) non è ancora stato pubblicato nessun articolo (secondo tentativo del giorno)
//   ?dry=1      genera senza salvare (anteprima)
//   ?audit=1    solo ricontrollo degli articoli già pubblicati
//   ?retire=slug  ritira un articolo (published = false) senza cancellarlo
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const sp = request.nextUrl.searchParams;
  const revalidateAll = () => {
    revalidatePath("/[locale]/analisi", "page");
    revalidatePath("/[locale]/analisi/[slug]", "page");
    revalidatePath("/[locale]", "page");
  };

  const retire = sp.get("retire");
  if (retire) {
    const admin = createAdminClient();
    if (!admin) return NextResponse.json({ error: "admin client not configured" }, { status: 500 });
    const { data, error } = await admin.from("articles").update({ published: false }).eq("slug", retire).select("slug");
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    revalidateAll();
    return NextResponse.json({ retired: (data ?? []).map((r) => r.slug) });
  }

  startBudget();
  const n = Math.min(3, Math.max(1, parseInt(sp.get("n") ?? "1", 10) || 1));
  const dry = sp.get("dry") === "1";

  if (sp.get("ifnone") === "1" && !dry) {
    const admin = createAdminClient();
    if (admin) {
      const startOfDay = new Date();
      startOfDay.setUTCHours(0, 0, 0, 0);
      const { count } = await admin
        .from("articles")
        .select("id", { count: "exact", head: true })
        .eq("published", true)
        .gte("created_at", startOfDay.toISOString());
      if ((count ?? 0) > 0) return NextResponse.json({ skipped: "an article was already published today", created: [] });
    }
  }

  try {
    const auditOnly = sp.get("audit") === "1";
    const result: RunResult = auditOnly ? { created: [], skipped: [] } : await runPipeline(n, dry);
    if (!dry) result.audited = await auditRecent(2);
    if (!dry && (result.created.length || result.audited?.some((a) => !a.passed))) revalidateAll();
    return NextResponse.json(result);
  } catch (e) {
    console.error("cron articles failed:", e);
    return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 500 });
  }
}

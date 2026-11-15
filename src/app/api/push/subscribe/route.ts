import { NextRequest, NextResponse } from "next/server";
import { getViewer } from "@/lib/rooms/viewer";
import { createAdminClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";
const H = { "Cache-Control": "no-store" };

// Salva (POST) o toglie (DELETE) l'iscrizione push di questo dispositivo. Solo per chi ha accesso ad almeno una sala.
export async function POST(req: NextRequest) {
  const viewer = await getViewer();
  if (!viewer.signedIn || !viewer.userId || viewer.level < 1) return NextResponse.json({ error: "forbidden" }, { status: 403, headers: H });
  const b = (await req.json().catch(() => null)) as { subscription?: { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } }; locale?: unknown } | null;
  const endpoint = b?.subscription?.endpoint;
  const p256dh = b?.subscription?.keys?.p256dh;
  const auth = b?.subscription?.keys?.auth;
  if (typeof endpoint !== "string" || !/^https:\/\//.test(endpoint) || endpoint.length > 1000 || typeof p256dh !== "string" || typeof auth !== "string" || p256dh.length > 200 || auth.length > 100)
    return NextResponse.json({ error: "iscrizione non valida" }, { status: 400, headers: H });
  const db = createAdminClient();
  if (!db) return NextResponse.json({ error: "database not configured" }, { status: 503, headers: H });
  const { error } = await db.from("push_subscriptions").upsert(
    { user_id: viewer.userId, endpoint, p256dh, auth, is_founder: viewer.founder, ...(b?.locale === "en" || b?.locale === "it" ? { locale: b.locale } : {}) },
    { onConflict: "endpoint" }
  );
  if (error) { console.error("push subscribe:", error.message); return NextResponse.json({ error: "database error" }, { status: 503, headers: H }); }
  return NextResponse.json({ ok: true }, { headers: H });
}

export async function DELETE(req: NextRequest) {
  const viewer = await getViewer();
  if (!viewer.signedIn || !viewer.userId) return NextResponse.json({ error: "forbidden" }, { status: 403, headers: H });
  const b = (await req.json().catch(() => null)) as { endpoint?: unknown } | null;
  const db = createAdminClient();
  if (!db || typeof b?.endpoint !== "string") return NextResponse.json({ ok: true }, { headers: H });
  await db.from("push_subscriptions").delete().eq("endpoint", b.endpoint).eq("user_id", viewer.userId);
  return NextResponse.json({ ok: true }, { headers: H });
}

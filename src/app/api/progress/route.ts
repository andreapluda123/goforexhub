import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/public";
import { isLocale } from "@/i18n/config";
import { lessonKeys } from "@/data/course";
import { isCourse, scoreQuiz, summarize, type Meta } from "@/lib/progress/store";

export const dynamic = "force-dynamic";
const NO_STORE = { "Cache-Control": "no-store" };

async function currentUser() {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data?.user ?? null;
}

// Stato dei progressi dell'utente (per gli indicatori nelle pagine dei corsi).
export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ loggedIn: false }, { headers: NO_STORE });
  const meta = (user.app_metadata ?? {}) as Meta;
  return NextResponse.json({ loggedIn: true, progress: meta.progress ?? {}, certs: meta.certs ?? {} }, { headers: NO_STORE });
}

// Invio delle risposte del quiz: il server le corregge e, se il punteggio basta, segna la lezione come completata.
export async function POST(req: NextRequest) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ loggedIn: false }, { status: 401, headers: NO_STORE });

  let body: { course?: unknown; lesson?: unknown; answers?: unknown; locale?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }
  const locale = isLocale(String(body.locale)) ? (body.locale as "it" | "en") : "it";
  if (!isCourse(body.course) || typeof body.lesson !== "string" || !lessonKeys(body.course).includes(body.lesson)) {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }
  const course = body.course;
  const result = scoreQuiz(course, body.lesson, locale, body.answers);
  if (!result) return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });

  const meta = (user.app_metadata ?? {}) as Meta;
  if (!result.passed) {
    const s = summarize(meta, course);
    return NextResponse.json({ ...result, done: s.count, totalLessons: s.total, complete: s.complete }, { headers: NO_STORE });
  }

  const today = new Date().toISOString().slice(0, 10);
  const prev = meta.progress?.[course]?.[body.lesson];
  const progress = { ...(meta.progress ?? {}) };
  progress[course] = { ...(progress[course] ?? {}), [body.lesson]: { s: Math.max(prev?.s ?? 0, result.score), t: result.total, at: prev?.at ?? today } };
  const next: Meta = { ...meta, progress };
  const s = summarize(next, course);
  let certificate = false;
  if (s.complete && !meta.certs?.[course]) {
    next.certs = { ...(meta.certs ?? {}), [course]: today };
    certificate = true;
  }

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "unavailable" }, { status: 503, headers: NO_STORE });
  const { error } = await admin.auth.admin.updateUserById(user.id, { app_metadata: next });
  if (error) return NextResponse.json({ error: "unavailable" }, { status: 503, headers: NO_STORE });

  return NextResponse.json({ ...result, done: s.count, totalLessons: s.total, complete: s.complete, certificate }, { headers: NO_STORE });
}

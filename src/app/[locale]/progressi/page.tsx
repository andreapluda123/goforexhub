import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_IDS, COURSE_TEXT, coursePath, getLessons } from "@/data/course";
import { PROGRESS_UI } from "@/data/progressUi";
import { createClient } from "@/lib/supabase/server";
import { summarize, type Meta } from "@/lib/progress/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: PROGRESS_UI[locale].pageTitle, description: PROGRESS_UI[locale].pageDesc, robots: { index: false, follow: true } };
}

export default async function ProgressPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = PROGRESS_UI[locale];

  const supabase = await createClient();
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const user = data?.user ?? null;

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-2xl font-bold">{ui.pageTitle}</h1>
        <section className="card mt-6 border-accent/60 bg-accent/5 p-6">
          <h2 className="text-lg font-semibold">{ui.loginTitle}</h2>
          <p className="mt-2 text-sm text-muted">{ui.loginText}</p>
          <Link href={`${path("login", locale)}?next=${encodeURIComponent(path("progressi", locale))}`} className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90">
            {ui.loginCta}
          </Link>
        </section>
      </div>
    );
  }

  const meta = (user.app_metadata ?? {}) as Meta;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">{ui.pageTitle}</h1>
      <p className="mt-2 text-sm text-muted">{ui.how}</p>

      <div className="mt-6 space-y-6">
        {COURSE_IDS.map((course) => {
          const s = summarize(meta, course);
          const lessons = getLessons(course, locale);
          const pct = Math.round((s.count / s.total) * 100);
          const results = meta.progress?.[course] ?? {};
          return (
            <section key={course} className="card p-5">
              <h2 className="text-lg font-semibold">{COURSE_TEXT[course][locale].title}</h2>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-muted">{s.count} {ui.of} {s.total} {ui.lessonsDone}</span>
                <span className="font-semibold">{pct}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link href={coursePath(course, locale)} className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent-2">
                  {s.count ? ui.continue : ui.start}
                </Link>
                {s.certDate ? (
                  <Link href={`${path("progressi", locale)}/certificate/${course}`} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
                    {ui.certCta}
                  </Link>
                ) : null}
              </div>
              {!s.certDate && <p className="mt-3 text-xs text-muted">{ui.certLocked}</p>}

              <ul className="mt-4 divide-y divide-border/60 text-sm">
                {lessons.map((l) => {
                  const r = results[l.key];
                  return (
                    <li key={l.key} className="flex items-center justify-between gap-3 py-2">
                      <Link href={coursePath(course, locale, l.key)} className="hover:text-accent-2">{l.title}</Link>
                      {r ? (
                        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-500">
                          <Check size={14} /> {r.s}/{r.t}
                        </span>
                      ) : (
                        <span className="shrink-0 text-xs text-muted">{ui.notCompleted}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { COURSE_TEXT, COURSE_UPDATED, coursePath, getModules, getLessons, courseTotalMinutes } from "@/data/course";
import { path } from "@/i18n/routes";

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = COURSE_TEXT[locale];
  const canonical = coursePath(locale);
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical, languages: { it: coursePath("it"), en: coursePath("en") } },
    openGraph: { type: "article", title: t.title, description: t.description, url: canonical },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = toLocale((await params).locale);
  const t = COURSE_TEXT[locale];
  const modules = getModules(locale);
  const lessons = getLessons(locale);
  const minutes = courseTotalMinutes(locale);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${coursePath(locale)}`;
  const starts = modules.map((_, i) => modules.slice(0, i).reduce((c, m) => c + m.lessons.length, 0));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.title,
    description: t.description,
    inLanguage: locale,
    url,
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${minutes}M` },
    dateModified: COURSE_UPDATED,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">{t.guides}</Link> / <span>{t.course}</span>
      </nav>

      <p className="mb-2 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{t.badge}</p>
      <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg leading-relaxed">{t.description}</p>
      <p className="mt-3 text-sm text-muted">
        {lessons.length} {t.lessons} · {modules.length} {t.modules} · {Math.round(minutes / 60)} {t.readingHours} · {t.updated} {COURSE_UPDATED}
      </p>

      <div className="card mt-6 p-5 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-foreground">{t.howTitle}</p>
        <p className="mt-1">{t.how}</p>
      </div>

      <div className="mt-8 space-y-8">
        {modules.map((m, mi) => (
          <section key={m.title}>
            <h2 className="text-xl font-semibold">{m.title}</h2>
            <p className="mt-1 text-sm text-muted">{m.summary}</p>
            <ol className="mt-3 space-y-2">
              {m.lessons.map((l, li) => {
                const n = starts[mi] + li + 1;
                const key = lessons[n - 1].key;
                return (
                  <li key={key}>
                    <Link href={coursePath(locale, key)} className="card flex items-start gap-3 p-4 transition hover:border-accent-2">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">{n}</span>
                      <span>
                        <span className="block font-medium">{l.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{l.summary} · {l.minutes} {t.min}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </article>
  );
}

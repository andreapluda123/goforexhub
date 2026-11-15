import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale, LOCALES } from "@/i18n/config";
import { path } from "@/i18n/routes";
import {
  COURSE_IDS,
  COURSE_LEVEL,
  COURSE_TEXT,
  COURSE_UI,
  COURSE_UPDATED,
  coursePath,
  courseTotalMinutes,
  findLesson,
  getLessons,
  getModules,
  lessonKeys,
  type CourseId,
} from "@/data/course";
import AdSlot from "@/components/AdSlot";
import LessonBody from "./LessonBody";
import ProgressProvider from "./ProgressProvider";
import { CourseProgressBar, LessonBadge, LessonCheck } from "./LessonCheck";
import { PROGRESS_UI } from "@/data/progressUi";
import { parseBody } from "@/lib/course/parse";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

export function lessonStaticParams(course: CourseId) {
  return LOCALES.flatMap((locale) => lessonKeys(course).map((lesson) => ({ locale, lesson })));
}

export function courseMetadata(course: CourseId, locale: Locale): Metadata {
  const t = COURSE_TEXT[course][locale];
  const canonical = coursePath(course, locale);
  return {
    title: { absolute: seoTitle(t.title) },
    description: clipDesc(t.description),
    alternates: { canonical, languages: { it: coursePath(course, "it"), en: coursePath(course, "en"), "x-default": coursePath(course, "it") } },
    openGraph: { type: "article", title: t.title, description: t.description, url: canonical, images: ogImages(locale) },
    ...(COURSE_LEVEL[course] > 0 ? { robots: { index: false, follow: false } } : {}),
  };
}

export function lessonMetadata(course: CourseId, locale: Locale, key: string): Metadata {
  const found = findLesson(course, key, locale);
  if (!found) return {};
  const canonical = coursePath(course, locale, key);
  return {
    title: { absolute: seoTitle(found.lesson.title) },
    description: clipDesc(found.lesson.summary),
    alternates: { canonical, languages: { it: coursePath(course, "it", key), en: coursePath(course, "en", key), "x-default": coursePath(course, "it", key) } },
    openGraph: { type: "article", title: found.lesson.title, description: found.lesson.summary, url: canonical, modifiedTime: COURSE_UPDATED, images: ogImages(locale) },
    ...(COURSE_LEVEL[course] > 0 ? { robots: { index: false, follow: false } } : {}),
  };
}

function ld(d: object, i: number) {
  return <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

export function CourseLanding({ course, locale }: { course: CourseId; locale: Locale }) {
  const t = COURSE_TEXT[course][locale];
  const ui = COURSE_UI[locale];
  const modules = getModules(course, locale);
  const lessons = getLessons(course, locale);
  const minutes = courseTotalMinutes(course, locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const starts = modules.map((_, i) => modules.slice(0, i).reduce((c, m) => c + m.lessons.length, 0));
  const other = COURSE_IDS.filter((c) => c !== course);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.title,
    description: t.description,
    inLanguage: locale,
    url: `${siteUrl}${coursePath(course, locale)}`,
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${minutes}M` },
    dateModified: COURSE_UPDATED,
  };

  const pu = PROGRESS_UI[locale];
  const certHref = `${path("progressi", locale)}/certificate/${course}`;
  const loginHref = `${path("login", locale)}?next=${encodeURIComponent(coursePath(course, locale))}`;

  return (
    <ProgressProvider>
    <article className="mx-auto max-w-3xl px-4 py-8">
      {ld(jsonLd, 0)}
      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">{ui.guides}</Link> / <span>{ui.course}</span>
      </nav>

      <p className="mb-2 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{t.badge}</p>
      <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg leading-relaxed">{t.description}</p>
      <p className="mt-3 text-sm text-muted">
        {lessons.length} {ui.lessons} · {modules.length} {ui.modules} · {Math.max(1, Math.round(minutes / 60))} {ui.readingHours} · {ui.updated} {COURSE_UPDATED}
      </p>

      <div className="card mt-6 p-5 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-foreground">{ui.howTitle}</p>
        <p className="mt-1">{ui.how}{course === "ict" ? ` ${ui.ictHow}` : ""}</p>
      </div>

      {COURSE_LEVEL[course] > 0 && (
        <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/5 p-5 text-sm leading-relaxed">
          <p className="font-semibold text-foreground">{ui.lockedTitle}</p>
          <p className="mt-1 text-muted">{ui.lockedLead}</p>
          <Link href={path("profilo", locale)} className="mt-3 inline-block rounded-full bg-accent px-4 py-2 text-xs font-semibold text-black transition hover:opacity-90">{ui.unlockCta}</Link>
        </div>
      )}

      <CourseProgressBar course={course} total={lessons.length} labels={pu} certHref={certHref} loginHref={loginHref} />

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
                    <Link href={coursePath(course, locale, key)} className="card flex items-start gap-3 p-4 transition hover:border-accent-2">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">{n}</span>
                      <span>
                        <span className="block font-medium">{l.title}<LessonCheck course={course} lesson={key} label={pu.badgeDone} /></span>
                        <span className="mt-0.5 block text-sm text-muted">{l.summary} · {l.minutes} {ui.min}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-3 font-semibold">{ui.otherCourse}</h2>
        <div className="grid gap-2">
          {other.map((c) => (
            <Link key={c} href={coursePath(c, locale)} className="card p-3 text-sm transition hover:border-accent-2">
              {COURSE_TEXT[c][locale].title}
            </Link>
          ))}
        </div>
      </section>
    </article>
    </ProgressProvider>
  );
}

export function LessonView({ course, locale, lessonKey }: { course: CourseId; locale: Locale; lessonKey: string }) {
  const ui = COURSE_UI[locale];
  const t = COURSE_TEXT[course][locale];
  const found = findLesson(course, lessonKey, locale);
  if (!found) notFound();
  const { lesson, prev, next, index, total } = found;
  const mod = getModules(course, locale)[lesson.moduleIndex];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${coursePath(course, locale, lessonKey)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.guides, item: `${siteUrl}${path("guide", locale)}` },
        { "@type": "ListItem", position: 3, name: t.courseName, item: `${siteUrl}${coursePath(course, locale)}` },
        { "@type": "ListItem", position: 4, name: lesson.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: lesson.title,
      description: lesson.summary,
      inLanguage: locale,
      datePublished: COURSE_UPDATED,
      dateModified: COURSE_UPDATED,
      mainEntityOfPage: url,
      timeRequired: `PT${lesson.minutes}M`,
      ...(lesson.body ? { wordCount: parseBody(lesson.body).words } : {}),
      isPartOf: { "@type": "Course", name: t.courseName, url: `${siteUrl}${coursePath(course, locale)}` },
      author: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      publisher: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    },
  ];

  return (
    <ProgressProvider>
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map(ld)}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">{ui.guides}</Link> /{" "}
        <Link href={coursePath(course, locale)} className="hover:text-foreground">{ui.course}</Link>
      </nav>

      <p className="text-sm font-medium text-accent-2">
        {mod.title} · {ui.lesson} {index + 1} {ui.of} {total} · {lesson.minutes} {ui.min}
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{lesson.title}</h1>
      <div className="mt-2"><LessonBadge course={course} lesson={lessonKey} label={PROGRESS_UI[locale].badgeDone} /></div>
      <p className="mt-3 text-lg leading-relaxed text-muted">{lesson.summary}</p>

      {lesson.body && (() => {
        const toc = parseBody(lesson.body).toc;
        return toc.length > 2 ? (
          <nav className="card mt-6 p-4 text-sm">
            <p className="mb-2 font-semibold">{ui.inThisLesson}</p>
            <ol className="list-decimal space-y-1 pl-5 text-muted">
              {toc.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className="hover:text-accent-2">{t.text}</a></li>
              ))}
            </ol>
          </nav>
        ) : null;
      })()}

      {lesson.body && <div className="mt-6"><LessonBody body={lesson.body} locale={locale} course={course} lessonKey={lessonKey} /></div>}

      <div className="mt-8 space-y-8">
        {lesson.blocks.map((b) => (
          <section key={b.h}>
            <h2 className="mb-3 text-xl font-semibold">{b.h}</h2>
            {b.p?.map((para) => (
              <p key={para} className="mb-3 leading-relaxed text-muted">{para}</p>
            ))}
            {b.code && (
              <pre className="mb-3 overflow-x-auto rounded-lg border border-border bg-surface-2 p-4 text-xs leading-relaxed">
                <code>{b.code}</code>
              </pre>
            )}
            {b.ul && (
              <ul className="mb-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                {b.ul.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {b.note && <p className="mb-3 text-sm italic text-muted">{b.note}</p>}
          </section>
        ))}
      </div>

      <div className="my-8">
        <AdSlot slot="7777777777" className="min-h-[100px]" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={coursePath(course, locale, prev.key)} className="card flex items-center gap-2 p-4 text-sm transition hover:border-accent-2">
            <ArrowLeft size={16} className="shrink-0" />
            <span><span className="block text-xs text-muted">{ui.prev}</span>{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={coursePath(course, locale, next.key)} className="card flex items-center justify-end gap-2 p-4 text-right text-sm transition hover:border-accent-2">
            <span><span className="block text-xs text-muted">{ui.next}</span>{next.title}</span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </div>

      <section className="card mt-8 p-5">
        <h2 className="font-semibold">{ui.ctaTitle}</h2>
        <p className="mt-1 text-sm text-muted">{ui.ctaText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={path("community", locale)} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">{ui.ctaCommunity}</Link>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">{ui.ctaTelegram}</a>
        </div>
      </section>

      <p className="mt-8 text-xs text-muted">{ui.disclaimer}{course === "ict" ? ` ${ui.ictNote}` : ""}</p>
    </article>
    </ProgressProvider>
  );
}

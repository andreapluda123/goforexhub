import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_TEXT, COURSE_UPDATED, LESSON_KEYS, coursePath, findLesson, getModules } from "@/data/course";
import AdSlot from "@/components/AdSlot";

type Params = Promise<{ locale: string; lesson: string }>;

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => LESSON_KEYS.map((lesson) => ({ locale, lesson })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, lesson: key } = await params;
  const locale = toLocale(raw);
  const found = findLesson(key, locale);
  if (!found) return {};
  const t = COURSE_TEXT[locale];
  const canonical = coursePath(locale, key);
  return {
    title: `${found.lesson.title} | ${t.lessonTitleSuffix}`,
    description: found.lesson.summary,
    alternates: { canonical, languages: { it: coursePath("it", key), en: coursePath("en", key) } },
    openGraph: { type: "article", title: found.lesson.title, description: found.lesson.summary, url: canonical, modifiedTime: COURSE_UPDATED },
  };
}

export default async function LessonPage({ params }: { params: Params }) {
  const { locale: raw, lesson: key } = await params;
  const locale = toLocale(raw);
  const t = COURSE_TEXT[locale];

  const found = findLesson(key, locale);
  if (!found) notFound();
  const { lesson, prev, next, index, total } = found;
  const mod = getModules(locale)[lesson.moduleIndex];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${coursePath(locale, key)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: t.guides, item: `${siteUrl}${path("guide", locale)}` },
        { "@type": "ListItem", position: 3, name: t.lessonTitleSuffix, item: `${siteUrl}${coursePath(locale)}` },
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
      isPartOf: { "@type": "Course", name: t.courseName, url: `${siteUrl}${coursePath(locale)}` },
      author: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      publisher: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">{t.guides}</Link> /{" "}
        <Link href={coursePath(locale)} className="hover:text-foreground">{t.course}</Link>
      </nav>

      <p className="text-sm font-medium text-accent-2">
        {mod.title} · {t.lesson} {index + 1} {t.of} {total} · {lesson.minutes} {t.min}
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{lesson.title}</h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">{lesson.summary}</p>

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
          <Link href={coursePath(locale, prev.key)} className="card flex items-center gap-2 p-4 text-sm transition hover:border-accent-2">
            <ArrowLeft size={16} className="shrink-0" />
            <span><span className="block text-xs text-muted">{t.prev}</span>{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={coursePath(locale, next.key)} className="card flex items-center justify-end gap-2 p-4 text-right text-sm transition hover:border-accent-2">
            <span><span className="block text-xs text-muted">{t.next}</span>{next.title}</span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </div>

      <section className="card mt-8 p-5">
        <h2 className="font-semibold">{t.ctaTitle}</h2>
        <p className="mt-1 text-sm text-muted">{t.ctaText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={path("community", locale)} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">{t.ctaCommunity}</Link>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">{t.ctaTelegram}</a>
        </div>
      </section>

      <p className="mt-8 text-xs text-muted">{t.disclaimer}</p>
    </article>
  );
}

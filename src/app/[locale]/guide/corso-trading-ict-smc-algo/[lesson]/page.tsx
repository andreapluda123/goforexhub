import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_SLUG, COURSE_UPDATED, MODULES, LESSONS, findLesson } from "@/data/course";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ locale: "it", lesson: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; lesson: string }> }): Promise<Metadata> {
  const { lesson: slug } = await params;
  const found = findLesson(slug);
  if (!found) return {};
  const canonical = path("guide", "it", `/${COURSE_SLUG}/${slug}`);
  return {
    title: `${found.lesson.title} | Corso di trading`,
    description: found.lesson.summary,
    alternates: { canonical },
    openGraph: { type: "article", title: found.lesson.title, description: found.lesson.summary, url: canonical, modifiedTime: COURSE_UPDATED },
  };
}

export default async function LessonPage({ params }: { params: Promise<{ locale: string; lesson: string }> }) {
  const { locale, lesson: slug } = await params;
  if (!isLocale(locale) || locale !== "it") redirect(path("guide", "it", `/${COURSE_SLUG}/${slug}`));

  const found = findLesson(slug);
  if (!found) notFound();
  const { lesson, prev, next, index } = found;
  const mod = MODULES[lesson.moduleIndex];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("guide", "it", `/${COURSE_SLUG}/${slug}`)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const lessonPath = (s: string) => path("guide", "it", `/${COURSE_SLUG}/${s}`);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/it` },
        { "@type": "ListItem", position: 2, name: "Guide", item: `${siteUrl}${path("guide", "it")}` },
        { "@type": "ListItem", position: 3, name: "Corso di trading", item: `${siteUrl}${path("guide", "it", `/${COURSE_SLUG}`)}` },
        { "@type": "ListItem", position: 4, name: lesson.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: lesson.title,
      description: lesson.summary,
      inLanguage: "it",
      datePublished: COURSE_UPDATED,
      dateModified: COURSE_UPDATED,
      mainEntityOfPage: url,
      isPartOf: { "@type": "Course", name: "Corso completo di trading", url: `${siteUrl}${path("guide", "it", `/${COURSE_SLUG}`)}` },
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
        <Link href={path("guide", "it")} className="hover:text-foreground">Guide</Link> /{" "}
        <Link href={path("guide", "it", `/${COURSE_SLUG}`)} className="hover:text-foreground">Corso</Link>
      </nav>

      <p className="text-sm font-medium text-accent-2">
        {mod.title} · Lezione {index + 1} di {LESSONS.length} · {lesson.minutes} min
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
          <Link href={lessonPath(prev.slug)} className="card flex items-center gap-2 p-4 text-sm transition hover:border-accent-2">
            <ArrowLeft size={16} className="shrink-0" />
            <span><span className="block text-xs text-muted">Precedente</span>{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={lessonPath(next.slug)} className="card flex items-center justify-end gap-2 p-4 text-right text-sm transition hover:border-accent-2">
            <span><span className="block text-xs text-muted">Successiva</span>{next.title}</span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </div>

      <section className="card mt-8 p-5">
        <h2 className="font-semibold">Hai una domanda o vuoi condividere il tuo esercizio?</h2>
        <p className="mt-1 text-sm text-muted">Scrivi nella community, oppure entra nella sala segnali gratuita su Telegram.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={path("community", "it")} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">Vai alla Community</Link>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">Sala Segnali Telegram</a>
        </div>
      </section>

      <p className="mt-8 text-xs text-muted">
        Contenuto educativo, non è consulenza finanziaria. Il trading comporta rischi. ICT è un termine riferito ai materiali di Michael Huddleston: questo corso è indipendente e non affiliato.
      </p>
    </article>
  );
}

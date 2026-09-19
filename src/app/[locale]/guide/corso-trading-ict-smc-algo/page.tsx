import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_SLUG, COURSE_TITLE, COURSE_DESCRIPTION, COURSE_UPDATED, MODULES, LESSONS, TOTAL_MINUTES } from "@/data/course";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = path("guide", "it", `/${COURSE_SLUG}`);
  return {
    title: COURSE_TITLE,
    description: COURSE_DESCRIPTION,
    alternates: { canonical },
    openGraph: { type: "article", title: COURSE_TITLE, description: COURSE_DESCRIPTION, url: canonical },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "it") redirect(path("guide", "it", `/${COURSE_SLUG}`));

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("guide", "it", `/${COURSE_SLUG}`)}`;
  const starts = MODULES.map((_, i) => MODULES.slice(0, i).reduce((c, m) => c + m.lessons.length, 0));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: COURSE_TITLE,
    description: COURSE_DESCRIPTION,
    inLanguage: "it",
    url,
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${TOTAL_MINUTES}M` },
    dateModified: COURSE_UPDATED,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", "it")} className="hover:text-foreground">Guide</Link> / <span>Corso</span>
      </nav>

      <p className="mb-2 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">CORSO GRATUITO</p>
      <h1 className="text-3xl font-bold tracking-tight">{COURSE_TITLE}</h1>
      <p className="mt-4 text-lg leading-relaxed">{COURSE_DESCRIPTION}</p>
      <p className="mt-3 text-sm text-muted">
        {LESSONS.length} lezioni · {MODULES.length} moduli · circa {Math.round(TOTAL_MINUTES / 60)} ore di lettura · aggiornato il {COURSE_UPDATED}
      </p>

      <div className="card mt-6 p-5 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-foreground">Come si usa questo corso</p>
        <p className="mt-1">
          Ogni lezione finisce con un esercizio pratico: fallo sul grafico prima di passare alla successiva. I concetti ICT e SMC sono
          presentati come ipotesi da verificare, non come metodi garantiti: il modulo 4 ti insegna a misurare se funzionano davvero.
          Contenuto educativo, non consulenza finanziaria.
        </p>
      </div>

      <div className="mt-8 space-y-8">
        {MODULES.map((m, mi) => (
          <section key={m.title}>
            <h2 className="text-xl font-semibold">{m.title}</h2>
            <p className="mt-1 text-sm text-muted">{m.summary}</p>
            <ol className="mt-3 space-y-2">
              {m.lessons.map((l, li) => {
                const n = starts[mi] + li + 1;
                return (
                  <li key={l.slug}>
                    <Link
                      href={path("guide", "it", `/${COURSE_SLUG}/${l.slug}`)}
                      className="card flex items-start gap-3 p-4 transition hover:border-accent-2"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">{n}</span>
                      <span>
                        <span className="block font-medium">{l.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{l.summary} · {l.minutes} min</span>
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

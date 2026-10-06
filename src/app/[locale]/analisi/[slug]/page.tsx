import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { getArticleBySlug } from "@/lib/articles/store";
import { ANALYSIS_UI, BIAS_CLASS } from "@/data/analysisUi";
import { TOOL_SLUGS } from "@/data/toolSlugs";
import AdSlot from "@/components/AdSlot";
import { coursePath } from "@/data/course";
import { makeAutoLinker } from "@/lib/articles/autolink";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

export const revalidate = 300;
type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return [];
}

function readMin(b: { intro: string; takeaways: string[]; sections: { p: string[] }[] }) {
  const w = [b.intro, ...b.takeaways, ...b.sections.flatMap((x) => x.p)].join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(w / 200));
}

function fmtDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const a = await getArticleBySlug(slug);
  if (!a) return {};
  const title = locale === "it" ? a.title_it : a.title_en;
  const description = locale === "it" ? a.description_it : a.description_en;
  return {
    title: { absolute: seoTitle(title, { brand: false }) },
    description: clipDesc(description),
    alternates: {
      canonical: path("analisi", locale, `/${slug}`),
      languages: { it: path("analisi", "it", `/${slug}`), en: path("analisi", "en", `/${slug}`), "x-default": path("analisi", "it", `/${slug}`) },
    },
    openGraph: { type: "article", title, description, publishedTime: a.created_at, images: ogImages(locale, `/analisi/${slug}`) },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const a = await getArticleBySlug(slug);
  if (!a) notFound();

  const ui = ANALYSIS_UI[locale];
  const title = locale === "it" ? a.title_it : a.title_en;
  const description = locale === "it" ? a.description_it : a.description_en;
  const body = locale === "it" ? a.body_it : a.body_en;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("analisi", locale, `/${slug}`)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const link = makeAutoLinker(locale);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.breadcrumb, item: `${siteUrl}${path("analisi", locale)}` },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: title,
      description,
      inLanguage: locale,
      datePublished: a.created_at,
      dateModified: a.created_at,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      publisher: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      ...(a.source_url ? { isBasedOn: a.source_url } : {}),
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("analisi", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{title}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-muted">{ui.published} {fmtDate(a.created_at, locale)} · {readMin(body)} min {ui.reading}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {a.assets.map((x) => (
          <span key={x} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-medium">{x}</span>
        ))}
      </div>

      <p className="mt-5 text-lg leading-relaxed">{link(body.intro)}</p>

      {body.takeaways.length > 0 && (
        <section className="card mt-6 p-5">
          <h2 className="mb-2 font-semibold">{ui.takeaways}</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
            {body.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8 space-y-8">
        {body.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-3 text-xl font-semibold">{s.h}</h2>
            {s.p.map((para) => (
              <p key={para} className="mb-3 leading-relaxed text-muted">{link(para)}</p>
            ))}
          </section>
        ))}
      </div>

      {body.scenarios && body.scenarios.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">{ui.scenarios}</h2>
          <div className="grid gap-3">
            {body.scenarios.map((x) => (
              <div key={x.name} className="card p-4">
                <p className="font-semibold">{x.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted"><span className="font-medium text-foreground">{x.condition}</span> {link(x.effect)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-semibold">{ui.impact}</h2>
        <div className="space-y-3">
          {body.assets.map((x) => (
            <div key={x.asset} className="card p-4">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{x.asset}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${BIAS_CLASS[x.bias]}`}>{ui.bias[x.bias]}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{link(x.why)}</p>
            </div>
          ))}
        </div>
      </section>

      {body.watch.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">{ui.watch}</h2>
          <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
            {body.watch.map((w) => (
              <li key={w}>{link(w)}</li>
            ))}
          </ul>
        </section>
      )}

      {a.source_url && (
        <p className="mt-8 text-sm text-muted">
          {ui.source}: {a.source_name}
          {" — "}
          <a href={a.source_url} target="_blank" rel="noopener noreferrer nofollow" className="text-accent-2 hover:underline">
            {ui.readSource}
          </a>
        </p>
      )}

      {body.glossary && body.glossary.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">{ui.glossary}</h2>
          <dl className="space-y-2 text-sm">
            {body.glossary.map((g) => (
              <div key={g.term} className="card p-3">
                <dt className="font-semibold">{g.term}</dt>
                <dd className="mt-0.5 text-muted">{g.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{ui.learn}</h2>
        <div className="grid gap-2">
          <Link href={coursePath("beginner", locale, "analisi-fondamentale-e-calendario")} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnFundamentals}</Link>
          <Link href={coursePath("beginner", locale, "gestione-del-rischio-per-principianti")} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnRisk}</Link>
          <Link href={coursePath("beginner", locale)} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnCourse}</Link>
        </div>
      </section>

      {body.sources && body.sources.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold">{ui.researchSources}</h2>
          <ul className="space-y-1 text-sm text-muted">
            {body.sources.map((x) => (
              <li key={x.url}>
                <a href={x.url} target="_blank" rel="noopener noreferrer nofollow" className="hover:text-accent-2 hover:underline">
                  {x.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="my-8">
        <AdSlot slot="9999999999" className="min-h-[100px]" />
      </div>

      <section className="card p-5">
        <h2 className="font-semibold">{ui.ctaTitle}</h2>
        <p className="mt-1 text-sm text-muted">{ui.ctaText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={path("calendario", locale)} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">{ui.ctaCalendar}</Link>
          <Link href={path("strumenti", locale, `/${TOOL_SLUGS["position-size"][locale]}`)} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:border-accent-2">{ui.ctaTools}</Link>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">{ui.ctaTelegram}</a>
        </div>
      </section>

      <p className="mt-8 text-xs text-muted">{ui.aiNote} {ui.disclaimer}</p>
    </article>
  );
}

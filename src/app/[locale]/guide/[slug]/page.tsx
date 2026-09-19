import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path } from "@/i18n/routes";
import { GUIDE_KEYS, GUIDE_SLUGS, GuideKey, findGuideKeyBySlug } from "@/data/guideSlugs";
import { GUIDES, GUIDES_UPDATED } from "@/data/guides";
import { GLOSSARY, GLOSSARY_TITLE, GLOSSARY_DESC } from "@/data/glossary";
import PositionSizeCalculator from "@/components/PositionSizeCalculator";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => GUIDE_KEYS.map((key) => ({ locale, slug: GUIDE_SLUGS[key][locale] })));
}

function titleOf(key: GuideKey, locale: Locale) {
  return key === "glossary" ? GLOSSARY_TITLE[locale] : GUIDES[key].title[locale];
}
function descOf(key: GuideKey, locale: Locale) {
  return key === "glossary" ? GLOSSARY_DESC[locale] : GUIDES[key].description[locale];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findGuideKeyBySlug(slug);
  if (!key) return {};
  return {
    title: titleOf(key, locale),
    description: descOf(key, locale),
    alternates: {
      canonical: path("guide", locale, `/${GUIDE_SLUGS[key][locale]}`),
      languages: {
        it: path("guide", "it", `/${GUIDE_SLUGS[key].it}`),
        en: path("guide", "en", `/${GUIDE_SLUGS[key].en}`),
      },
    },
    openGraph: {
      type: "article",
      title: titleOf(key, locale),
      description: descOf(key, locale),
      modifiedTime: GUIDES_UPDATED,
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const key = findGuideKeyBySlug(slug);
  if (!key) notFound();

  const correctSlug = GUIDE_SLUGS[key][locale];
  if (slug !== correctSlug) permanentRedirect(path("guide", locale, `/${correctSlug}`));

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("guide", locale, `/${correctSlug}`)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const title = titleOf(key, locale);

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: dict.guides.breadcrumb, item: `${siteUrl}${path("guide", locale)}` },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ];

  let related: GuideKey[] = [];
  let body: React.ReactNode;

  if (key === "glossary") {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: title,
      inLanguage: locale,
      hasDefinedTerm: GLOSSARY[locale].map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.def })),
    });
    related = ["pips-lots-leverage", "position-size", "what-is-forex"];
    body = (
      <dl className="space-y-4">
        {GLOSSARY[locale].map((t) => (
          <div key={t.term} className="card p-4">
            <dt className="font-semibold">{t.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{t.def}</dd>
          </div>
        ))}
      </dl>
    );
  } else {
    const g = GUIDES[key];
    related = g.related;
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title[locale],
      description: g.description[locale],
      inLanguage: locale,
      dateModified: GUIDES_UPDATED,
      datePublished: GUIDES_UPDATED,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      publisher: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    });
    body = (
      <div className="space-y-8">
        {g.blocks[locale].map((b, i) => (
          <section key={b.h}>
            <h2 className="mb-3 text-xl font-semibold">{b.h}</h2>
            {b.p?.map((para) => (
              <p key={para} className="mb-3 leading-relaxed text-muted">
                {para}
              </p>
            ))}
            {b.ul && (
              <ul className="mb-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                {b.ul.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {g.calculator && i === g.blocks[locale].length - 1 && <PositionSizeCalculator dict={dict} />}
          </section>
        ))}
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">
          {dict.guides.breadcrumb}
        </Link>{" "}
        / <span>{title}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-muted">
        {dict.guides.updated} {GUIDES_UPDATED}
      </p>
      <p className="mt-4 text-lg leading-relaxed">{descOf(key, locale)}</p>

      <div className="mt-8">{body}</div>

      <div className="my-8">
        <AdSlot slot="6666666666" className="min-h-[100px]" />
      </div>

      <section className="card p-5">
        <h2 className="font-semibold">{dict.guides.ctaTitle}</h2>
        <p className="mt-1 text-sm text-muted">{dict.guides.ctaText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={path("community", locale)}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            {dict.guides.ctaCommunity}
          </Link>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
          >
            {dict.guides.ctaTelegram}
          </a>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-semibold">{dict.guides.related}</h2>
          <div className="grid gap-2">
            {related.map((rk) => (
              <Link
                key={rk}
                href={path("guide", locale, `/${GUIDE_SLUGS[rk][locale]}`)}
                className="card p-3 text-sm transition hover:border-accent-2"
              >
                {titleOf(rk, locale)}
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="mt-8 text-xs text-muted">{dict.guides.disclaimer}</p>
    </article>
  );
}

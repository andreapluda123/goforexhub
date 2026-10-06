import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path, RouteKey } from "@/i18n/routes";
import { GUIDE_SLUGS, HubKey, findGuideKeyBySlug, isHubKey } from "@/data/guideSlugs";
import { TOOL_SLUGS, ToolKey } from "@/data/toolSlugs";
import { coursePath } from "@/data/course";
import { COURSE_META } from "@/data/course/slugs";
import { getLessons } from "@/data/course";
import { HUB_TEXT, ITEM_UI, SECTIONS_UPDATED } from "@/data/guideSections/ui";
import { AnyEntry, entryPath, findEntry, findEntryByKey, hubPath, publishedEntries } from "@/data/guideSections";
import type { EventEntry, GlossaryEntry, InstrumentEntry, SectionText } from "@/data/guideSections/types";
import TradingViewWidget from "@/components/course/TradingViewWidget";
import { SMC_SLUG } from "@/data/smcUi";
import AdSlot from "@/components/AdSlot";
import { seoTitle, padDesc, ogImages } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    (["glossary", "events", "instruments"] as HubKey[]).flatMap((kind) =>
      publishedEntries(kind).map((e) => ({ locale, slug: GUIDE_SLUGS[kind][locale], item: e.slug[locale] }))
    )
  );
}

function resolve(slug: string, item: string) {
  const kind = findGuideKeyBySlug(slug);
  if (!kind || !isHubKey(kind)) return null;
  const entry = findEntry(kind, item);
  if (!entry) return null;
  return { kind, entry };
}

function textOf(kind: HubKey, entry: AnyEntry, locale: Locale): { title: string; desc: string } {
  if (kind === "glossary") {
    const t = (entry as GlossaryEntry)[locale];
    return {
      title: locale === "it" ? `${t.term}: cos'è e come funziona (glossario forex)` : `${t.term}: meaning and how it works (forex glossary)`,
      desc: t.def,
    };
  }
  const s = (entry as EventEntry | InstrumentEntry)[locale];
  return { title: s.title, desc: s.summary };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; item: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug, item } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const r = resolve(slug, item);
  if (!r) return {};
  const { title, desc } = textOf(r.kind, r.entry, locale);
  const extra = locale === "it" ? "Definizione, esempio pratico e termini correlati su GoForexHub." : "Definition, practical example and related terms on GoForexHub.";
  return {
    title: { absolute: seoTitle(title) },
    description: padDesc(desc, extra),
    alternates: {
      canonical: entryPath(r.kind, r.entry, locale),
      languages: { it: entryPath(r.kind, r.entry, "it"), en: entryPath(r.kind, r.entry, "en"), "x-default": entryPath(r.kind, r.entry, "it") },
    },
    openGraph: { type: "article", title, description: desc, modifiedTime: SECTIONS_UPDATED, images: ogImages(locale) },
  };
}

function learnLink(learn: string, locale: Locale): { label: string; href: string } | null {
  const ui = ITEM_UI[locale];
  const [kind, val] = learn.split(":");
  if (kind === "tool" && val in TOOL_SLUGS) return { label: ui.learnTool, href: path("strumenti", locale, `/${TOOL_SLUGS[val as ToolKey][locale]}`) };
  if (kind === "lesson") {
    const [course, key] = val.split("/");
    if (course !== "beginner" && course !== "ict") return null;
    if (!COURSE_META[course].lessons.some((l) => l.it === key)) return null;
    const lesson = getLessons(course, locale).find((l) => l.key === key);
    return lesson ? { label: `${ui.learnLesson}: ${lesson.title}`, href: coursePath(course, locale, key) } : null;
  }
  if (kind === "event") {
    const e = findEntryByKey("events", val);
    return e ? { label: `${ui.learnEvent} ${(e as EventEntry)[locale].title.split(":")[0]}`, href: entryPath("events", e, locale) } : null;
  }
  if (kind === "guide" && val in GUIDE_SLUGS) return { label: ui.learnTitle, href: path("guide", locale, `/${GUIDE_SLUGS[val as keyof typeof GUIDE_SLUGS][locale]}`) };
  return null;
}

function relatedLabel(kind: HubKey, e: AnyEntry, locale: Locale) {
  if (kind === "glossary") return (e as GlossaryEntry)[locale].term;
  return (e as EventEntry | InstrumentEntry)[locale].title.split(":")[0];
}

export default async function GuideItemPage({ params }: { params: Promise<{ locale: string; slug: string; item: string }> }) {
  const { locale: raw, slug, item } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const r = resolve(slug, item);
  if (!r) notFound();
  const { kind, entry } = r;

  const canonical = entryPath(kind, entry, locale);
  const current = path("guide", locale, `/${slug}/${item}`);
  if (current !== canonical) permanentRedirect(canonical);

  const ui = ITEM_UI[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${canonical}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const { title } = textOf(kind, entry, locale);
  const h1 = kind === "glossary" ? (entry as GlossaryEntry)[locale].term : title;
  const hubTitle = HUB_TEXT[kind][locale].title;

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: dict.guides.breadcrumb, item: `${siteUrl}${path("guide", locale)}` },
        { "@type": "ListItem", position: 3, name: ui.back[kind], item: `${siteUrl}${hubPath(kind, locale)}` },
        { "@type": "ListItem", position: 4, name: h1, item: url },
      ],
    },
  ];

  const relatedKind: HubKey = kind;
  const relatedEntries = entry.related
    .map((k) => findEntryByKey(relatedKind, k))
    .filter((e): e is AnyEntry => !!e);
  const learn = entry.learn ? learnLink(entry.learn, locale) : null;

  let body: React.ReactNode;
  let faq: { q: string; a: string }[] = [];

  if (kind === "glossary") {
    const t = (entry as GlossaryEntry)[locale];
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: t.term,
      description: t.def,
      inLanguage: locale,
      url,
      inDefinedTermSet: `${siteUrl}${hubPath("glossary", locale)}`,
    });
    body = (
      <div className="space-y-8">
        <section className="card border-accent/40 bg-accent/5 p-5">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-accent">{ui.definition}</h2>
          <p className="text-lg leading-relaxed">{t.def}</p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold">{ui.why}</h2>
          <p className="leading-relaxed text-muted">{t.more}</p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold">{ui.example}</h2>
          <p className="leading-relaxed text-muted">{t.ex}</p>
        </section>
      </div>
    );
  } else {
    const s: SectionText = (entry as EventEntry | InstrumentEntry)[locale];
    faq = s.faq;
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: s.title,
      description: s.summary,
      inLanguage: locale,
      dateModified: SECTIONS_UPDATED,
      datePublished: SECTIONS_UPDATED,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
      publisher: { "@type": "Organization", name: "GoForexHub", url: siteUrl },
    });
    if (faq.length) {
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
    }
    body = (
      <div className="space-y-8">
        {s.blocks.map((b) => (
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
          </section>
        ))}
        {kind === "instruments" && (
          <section>
            <h2 className="mb-3 text-xl font-semibold">{ui.liveChart}</h2>
            <TradingViewWidget
              kind="chart"
              symbol={(entry as InstrumentEntry).tv}
              interval="60"
              locale={locale}
              caption={h1}
              credit={ui.chartCredit}
            />
          </section>
        )}
      </div>
    );
  }

  const summary = kind === "glossary" ? null : (entry as EventEntry | InstrumentEntry)[locale].summary;
  const calendarKey: RouteKey = "calendario";

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">
          {dict.guides.breadcrumb}
        </Link>{" "}
        /{" "}
        <Link href={hubPath(kind, locale)} className="hover:text-foreground">
          {hubTitle.split(":")[0]}
        </Link>{" "}
        / <span>{h1}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{h1}</h1>
      <p className="mt-2 text-sm text-muted">
        {ui.updated} {SECTIONS_UPDATED}
      </p>
      {summary && <p className="mt-4 text-lg leading-relaxed">{summary}</p>}

      <div className="mt-8">{body}</div>

      {faq.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">{ui.faq}</h2>
          <div className="space-y-3">
            {faq.map((f) => (
              <div key={f.q} className="card p-4">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {kind === "events" && (
        <section className="card mt-8 p-5">
          <h2 className="font-semibold">{ui.calendarCta}</h2>
          <p className="mt-1 text-sm text-muted">{ui.calendarText}</p>
          <Link href={path(calendarKey, locale)} className="mt-4 inline-block rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
            {ui.calendarBtn}
          </Link>
        </section>
      )}

      {kind === "instruments" && entry.key === "xauusd" && (
        <section className="card mt-8 p-5">
          <h2 className="font-semibold">{ui.smcTitle}</h2>
          <p className="mt-1 text-sm text-muted">{ui.smcText}</p>
          <Link
            href={path("analisi", locale, `/${SMC_SLUG}`)}
            className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
          >
            {ui.smcBtn}
          </Link>
        </section>
      )}

      {learn && (
        <section className="mt-8">
          <h2 className="mb-3 font-semibold">{ui.learnTitle}</h2>
          <Link href={learn.href} className="card block p-3 text-sm transition hover:border-accent-2">
            {learn.label}
          </Link>
        </section>
      )}

      {relatedEntries.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-semibold">{ui.related}</h2>
          <div className="flex flex-wrap gap-2">
            {relatedEntries.map((e) => (
              <Link
                key={e.key}
                href={entryPath(kind, e, locale)}
                className="card px-3 py-2 text-sm transition hover:border-accent-2"
              >
                {relatedLabel(kind, e, locale)}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="my-8">
        <AdSlot slot="6666666666" className="min-h-[100px]" />
      </div>

      <section className="card p-5">
        <h2 className="font-semibold">{dict.guides.ctaTitle}</h2>
        <p className="mt-1 text-sm text-muted">{dict.guides.ctaText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={path("community", locale)} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
            {dict.guides.ctaCommunity}
          </Link>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
            {dict.guides.ctaTelegram}
          </a>
        </div>
      </section>

      <p className="mt-4">
        <Link href={hubPath(kind, locale)} className="text-sm text-accent-2 hover:underline">
          ← {ui.back[kind]}
        </Link>
      </p>
      <p className="mt-6 text-xs text-muted">{ui.disclaimer}</p>
    </article>
  );
}

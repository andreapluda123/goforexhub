import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path, alternates } from "@/i18n/routes";
import { GUIDE_KEYS, GUIDE_SLUGS, HUB_KEYS, PlainGuideKey, isHubKey } from "@/data/guideSlugs";
import { GUIDES } from "@/data/guides";
import { HUB_TEXT } from "@/data/guideSections/ui";
import { entriesOf } from "@/data/guideSections";
import { COURSE_IDS, COURSE_TEXT, COURSE_UI, coursePath, lessonKeys } from "@/data/course";
import { seoTitle, clipDesc } from "@/lib/seo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  return {
    title: { absolute: seoTitle(locale === "it" ? "Guide al Trading Forex: Corso Gratuito e Glossario" : "Forex Trading Guides: Free Course and Glossary") },
    description: clipDesc(dict.guides.subtitle),
    alternates: alternates("guide", locale),
  };
}

const SECTION_LABELS = {
  it: { courses: "Corsi gratuiti", reference: "Consultazione", guides: "Guide pratiche", entries: "voci" },
  en: { courses: "Free courses", reference: "Reference", guides: "Practical guides", entries: "entries" },
} as const;

function titleOf(key: PlainGuideKey, locale: Locale) {
  return GUIDES[key].title[locale];
}
function descOf(key: PlainGuideKey, locale: Locale) {
  return GUIDES[key].description[locale];
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const labels = SECTION_LABELS[locale];
  const plain = GUIDE_KEYS.filter((k): k is PlainGuideKey => !isHubKey(k));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="guide" />
      <h1 className="text-2xl font-bold">{dict.guides.title}</h1>
      <p className="mt-1 text-sm text-muted">{dict.guides.subtitle}</p>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-muted">{labels.courses}</h2>
      <div className="grid gap-3">
        {COURSE_IDS.map((course) => (
          <Link
            key={course}
            href={coursePath(course, locale)}
            className="card block border-accent/50 bg-accent/5 p-5 transition hover:border-accent-2"
          >
            <p className="mb-1 text-xs font-semibold text-accent">
              {COURSE_TEXT[course][locale].badge} · {lessonKeys(course).length} {COURSE_UI[locale].lessons.toUpperCase()}
            </p>
            <h2 className="text-lg font-semibold">{COURSE_TEXT[course][locale].title}</h2>
            <p className="mt-1 text-sm text-muted">{COURSE_TEXT[course][locale].description}</p>
          </Link>
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-muted">{labels.reference}</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {HUB_KEYS.map((key) => (
          <Link
            key={key}
            href={path("guide", locale, `/${GUIDE_SLUGS[key][locale]}`)}
            className="card block p-5 transition hover:border-accent-2"
          >
            <p className="mb-1 text-xs font-semibold text-accent-2">
              {entriesOf(key).length} {labels.entries.toUpperCase()}
            </p>
            <h3 className="font-semibold leading-snug">{HUB_TEXT[key][locale].title}</h3>
            <p className="mt-1 line-clamp-3 text-sm text-muted">{HUB_TEXT[key][locale].desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-muted">{labels.guides}</h2>
      <div className="grid gap-3">
        {plain.map((key) => (
          <Link
            key={key}
            href={path("guide", locale, `/${GUIDE_SLUGS[key][locale]}`)}
            className="card flex items-start gap-3 p-5 transition hover:border-accent-2"
          >
            <BookOpen size={20} className="mt-0.5 shrink-0 text-accent-2" />
            <div>
              <h3 className="font-semibold">{titleOf(key, locale)}</h3>
              <p className="mt-1 text-sm text-muted">{descOf(key, locale)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

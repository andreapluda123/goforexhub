import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path, alternates } from "@/i18n/routes";
import { GUIDE_KEYS, GUIDE_SLUGS, GuideKey } from "@/data/guideSlugs";
import { GUIDES } from "@/data/guides";
import { GLOSSARY_TITLE, GLOSSARY_DESC } from "@/data/glossary";
import { COURSE_IDS, COURSE_TEXT, COURSE_UI, coursePath, lessonKeys } from "@/data/course";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  return {
    title: dict.guides.title,
    description: dict.guides.subtitle,
    alternates: alternates("guide", locale),
  };
}

export function titleOf(key: GuideKey, locale: Locale) {
  return key === "glossary" ? GLOSSARY_TITLE[locale] : GUIDES[key].title[locale];
}
export function descOf(key: GuideKey, locale: Locale) {
  return key === "glossary" ? GLOSSARY_DESC[locale] : GUIDES[key].description[locale];
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">{dict.guides.title}</h1>
      <p className="mt-1 text-sm text-muted">{dict.guides.subtitle}</p>

      <div className="mt-6 grid gap-3">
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

      <div className="mt-6 grid gap-3">
        {GUIDE_KEYS.map((key) => (
          <Link
            key={key}
            href={path("guide", locale, `/${GUIDE_SLUGS[key][locale]}`)}
            className="card flex items-start gap-3 p-5 transition hover:border-accent-2"
          >
            <BookOpen size={20} className="mt-0.5 shrink-0 text-accent-2" />
            <div>
              <h2 className="font-semibold">{titleOf(key, locale)}</h2>
              <p className="mt-1 text-sm text-muted">{descOf(key, locale)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LOCALES, Locale } from "@/i18n/config";
import { path, findRouteKeyBySlug } from "@/i18n/routes";
import { GUIDE_SLUGS, findGuideKeyBySlug } from "@/data/guideSlugs";
import { TOOL_SLUGS, findToolKeyBySlug } from "@/data/toolSlugs";
import { COURSE_SLUGS, EN_TO_IT_LESSON, IT_TO_EN_LESSON } from "@/data/course/slugs";

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  function hrefFor(locale: Locale) {
    const segments = pathname.replace(/^\/(it|en)\/?/, "").split("/").filter(Boolean);
    const [firstSegment, ...restSegments] = segments;

    if (!firstSegment) return `/${locale}`;

    const routeKey = findRouteKeyBySlug(firstSegment);
    if (!routeKey) return `/${locale}`;

    let rest = restSegments;
    if (routeKey === "guide" && (restSegments[0] === COURSE_SLUGS.it || restSegments[0] === COURSE_SLUGS.en)) {
      const lessonKey = restSegments[1] ? (EN_TO_IT_LESSON[restSegments[1]] ?? restSegments[1]) : null;
      const lessonSlug = lessonKey ? (locale === "it" ? lessonKey : (IT_TO_EN_LESSON[lessonKey] ?? lessonKey)) : null;
      return path("guide", locale, `/${COURSE_SLUGS[locale]}${lessonSlug ? `/${lessonSlug}` : ""}`);
    }
    if (routeKey === "strumenti" && restSegments[0]) {
      const tk = findToolKeyBySlug(restSegments[0]);
      if (tk) rest = [TOOL_SLUGS[tk][locale], ...restSegments.slice(1)];
    }
    if (routeKey === "guide" && restSegments[0]) {
      const gk = findGuideKeyBySlug(restSegments[0]);
      if (gk) rest = [GUIDE_SLUGS[gk][locale], ...restSegments.slice(1)];
    }
    const suffix = rest.length ? `/${rest.join("/")}` : "";
    return path(routeKey, locale, suffix);
  }

  return (
    <div className="flex items-center overflow-hidden rounded-lg border border-border text-xs font-semibold">
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={hrefFor(locale)}
          className={`px-2 py-2 transition ${
            locale === currentLocale ? "bg-brand text-white" : "text-muted hover:text-foreground"
          }`}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

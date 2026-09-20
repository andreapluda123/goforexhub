"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LOCALES, Locale } from "@/i18n/config";
import { path, findRouteKeyBySlug } from "@/i18n/routes";
import { GUIDE_SLUGS, findGuideKeyBySlug, isHubKey } from "@/data/guideSlugs";
import { ITEM_SLUGS } from "@/data/guideSections/itemSlugs";
import { TOOL_SLUGS, findToolKeyBySlug } from "@/data/toolSlugs";
import { COURSE_META, courseIdFromSlug, lessonKeyFromSlug, lessonSlug } from "@/data/course/slugs";

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  function hrefFor(locale: Locale) {
    const segments = pathname.replace(/^\/(it|en)\/?/, "").split("/").filter(Boolean);
    const [firstSegment, ...restSegments] = segments;

    if (!firstSegment) return `/${locale}`;

    const routeKey = findRouteKeyBySlug(firstSegment);
    if (!routeKey) return `/${locale}`;

    let rest = restSegments;
    const course = routeKey === "guide" && restSegments[0] ? courseIdFromSlug(restSegments[0]) : undefined;
    if (course) {
      const key = restSegments[1] ? lessonKeyFromSlug(course, restSegments[1]) : null;
      return path("guide", locale, `/${COURSE_META[course].slugs[locale]}${key ? `/${lessonSlug(course, key, locale)}` : ""}`);
    }
    if (routeKey === "strumenti" && restSegments[0]) {
      const tk = findToolKeyBySlug(restSegments[0]);
      if (tk) rest = [TOOL_SLUGS[tk][locale], ...restSegments.slice(1)];
    }
    if (routeKey === "guide" && restSegments[0]) {
      const gk = findGuideKeyBySlug(restSegments[0]);
      if (gk) {
        rest = [GUIDE_SLUGS[gk][locale], ...restSegments.slice(1)];
        if (isHubKey(gk) && restSegments[1]) {
          const row = ITEM_SLUGS[gk].find((r) => r[1] === restSegments[1] || r[2] === restSegments[1]);
          if (row) rest = [GUIDE_SLUGS[gk][locale], locale === "it" ? row[1] : row[2]];
        }
      }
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

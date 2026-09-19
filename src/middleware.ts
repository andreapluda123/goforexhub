import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, isLocale, Locale } from "@/i18n/config";
import { ALIAS_TO_REAL, REAL_TO_ALIAS } from "@/i18n/routes";
import { COURSE_META, courseIdFromSlug, lessonKeyFromSlug, lessonSlug } from "@/data/course/slugs";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const localeMatch = pathname.match(/^\/(it|en)(\/.*)?$/);

  if (!localeMatch) {
    if (
      pathname.startsWith("/api") ||
      pathname.startsWith("/auth") ||
      pathname.startsWith("/_next") ||
      pathname === "/sitemap.xml" ||
      pathname === "/robots.txt" ||
      pathname === "/favicon.ico"
    ) {
      return NextResponse.next();
    }

    const acceptLanguage = request.headers.get("accept-language") || "";
    const preferred = acceptLanguage.toLowerCase().startsWith("en") ? "en" : DEFAULT_LOCALE;
    const locale = isLocale(preferred) ? preferred : DEFAULT_LOCALE;

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const locale = localeMatch[1] as Locale;
  const rest = localeMatch[2] || "";
  const segments = rest.split("/").filter(Boolean);
  const [firstSegment, ...restSegments] = segments;

  // Corsi: gli URL inglesi (/en/guides/<course>/<lesson-en>) vengono riscritti sulla route interna
  // italiana; gli slug "sbagliati" per la lingua vengono reindirizzati al canonico.
  if ((firstSegment === "guide" || firstSegment === "guides") && restSegments[0]) {
    const [courseSeg, lessonSeg] = restSegments;
    const course = courseIdFromSlug(courseSeg);
    if (course) {
      const lessonKey = lessonSeg ? lessonKeyFromSlug(course, lessonSeg) : null;
      const base = locale === "en" ? "/en/guides/" : "/it/guide/";
      const wantedLesson = lessonKey ? lessonSlug(course, lessonKey, locale) : null;
      const canonical = `${base}${COURSE_META[course].slugs[locale]}${wantedLesson ? `/${wantedLesson}` : ""}`;
      if (pathname !== canonical) {
        const url = request.nextUrl.clone();
        url.pathname = canonical;
        return NextResponse.redirect(url, 308);
      }
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/guide/${COURSE_META[course].slugs.it}${lessonKey ? `/${lessonKey}` : ""}`;
      return NextResponse.rewrite(url);
    }
  }

  if (locale === "en" && firstSegment) {
    // Slug pubblico in inglese (es. /en/calendar) -> instrada internamente alla
    // pagina reale (es. src/app/[locale]/calendario), URL visibile invariato.
    if (ALIAS_TO_REAL[firstSegment]) {
      const url = request.nextUrl.clone();
      url.pathname = `/en/${ALIAS_TO_REAL[firstSegment]}${restSegments.length ? "/" + restSegments.join("/") : ""}`;
      return NextResponse.rewrite(url);
    }

    // Qualcuno visita lo slug italiano mentre è su /en/... -> reindirizza
    // all'URL inglese canonico per evitare contenuti duplicati.
    if (REAL_TO_ALIAS[firstSegment]) {
      const url = request.nextUrl.clone();
      url.pathname = `/en/${REAL_TO_ALIAS[firstSegment]}${restSegments.length ? "/" + restSegments.join("/") : ""}`;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|auth|.*\\..*).*)"],
};

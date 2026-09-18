import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, isLocale, Locale } from "@/i18n/config";
import { ALIAS_TO_REAL, REAL_TO_ALIAS } from "@/i18n/routes";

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

"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LOCALES, Locale } from "@/i18n/config";
import { path, findRouteKeyBySlug } from "@/i18n/routes";

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  function hrefFor(locale: Locale) {
    const segments = pathname.replace(/^\/(it|en)\/?/, "").split("/").filter(Boolean);
    const [firstSegment, ...restSegments] = segments;

    if (!firstSegment) return `/${locale}`;

    const routeKey = findRouteKeyBySlug(firstSegment);
    if (!routeKey) return `/${locale}`;

    const suffix = restSegments.length ? `/${restSegments.join("/")}` : "";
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

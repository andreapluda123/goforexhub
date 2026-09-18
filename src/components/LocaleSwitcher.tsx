"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LOCALES, Locale } from "@/i18n/config";

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  function hrefFor(locale: Locale) {
    const rest = pathname.replace(/^\/(it|en)/, "");
    return `/${locale}${rest || ""}`;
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

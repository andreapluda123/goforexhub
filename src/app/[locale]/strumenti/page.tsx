import Link from "next/link";
import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path, alternates } from "@/i18n/routes";
import { TOOL_KEYS, TOOL_SLUGS } from "@/data/toolSlugs";
import { TOOLS, TOOLS_UI } from "@/data/tools";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: TOOLS_UI[locale].hubTitle, description: TOOLS_UI[locale].hubSubtitle, alternates: alternates("strumenti", locale) };
}

export default async function ToolsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = TOOLS_UI[locale];
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">{ui.hubTitle}</h1>
      <p className="mt-1 text-sm text-muted">{ui.hubSubtitle}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {TOOL_KEYS.map((key) => (
          <Link
            key={key}
            href={path("strumenti", locale, `/${TOOL_SLUGS[key][locale]}`)}
            className="card flex items-start gap-3 p-5 transition hover:border-accent-2"
          >
            <Calculator size={20} className="mt-0.5 shrink-0 text-accent-2" />
            <div>
              <h2 className="font-semibold">{TOOLS[key][locale].title}</h2>
              <p className="mt-1 text-sm text-muted">{TOOLS[key][locale].description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

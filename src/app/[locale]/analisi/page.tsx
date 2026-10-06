import Link from "next/link";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path, alternates } from "@/i18n/routes";
import { getLatestArticles } from "@/lib/articles/store";
import { ANALYSIS_UI } from "@/data/analysisUi";
import { SMC_SLUG, SMC_UI } from "@/data/smcUi";
import { seoTitle, clipDesc } from "@/lib/seo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: { absolute: seoTitle(ANALYSIS_UI[locale].title) }, description: clipDesc(ANALYSIS_UI[locale].subtitle), alternates: alternates("analisi", locale) };
}

export function fmtDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

export default async function AnalysisHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = ANALYSIS_UI[locale];
  const articles = await getLatestArticles(60);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="analisi" />
      <h1 className="text-2xl font-bold">{ui.title}</h1>
      <p className="mt-1 text-sm text-muted">{ui.subtitle}</p>

      <Link
        href={path("analisi", locale, `/${SMC_SLUG}`)}
        className="card mt-6 block border-accent/50 bg-accent/5 p-5 transition hover:border-accent-2"
      >
        <p className="mb-1 text-xs font-semibold text-accent">{locale === "it" ? "STRUMENTO GRATUITO · 2 ANALISI" : "FREE TOOL · 2 ANALYSES"}</p>
        <h2 className="text-lg font-semibold">{SMC_UI[locale].h1}</h2>
        <p className="mt-1 text-sm text-muted">{SMC_UI[locale].description}</p>
      </Link>

      {articles.length === 0 ? (
        <p className="card mt-6 p-5 text-sm text-muted">{ui.empty}</p>
      ) : (
        <div className="mt-6 grid gap-3">
          {articles.map((a) => (
            <Link key={a.id} href={path("analisi", locale, `/${a.slug}`)} className="card block p-5 transition hover:border-accent-2">
              <p className="text-xs text-muted">{fmtDate(a.created_at, locale)}</p>
              <h2 className="mt-1 text-lg font-semibold">{locale === "it" ? a.title_it : a.title_en}</h2>
              <p className="mt-1 text-sm text-muted">{locale === "it" ? a.description_it : a.description_en}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {a.assets.map((x) => (
                  <span key={x} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-medium">{x}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

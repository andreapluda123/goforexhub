import Link from "next/link";
import type { Metadata } from "next";
import { Activity, Calculator, LineChart } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path, alternates } from "@/i18n/routes";
import { TOOL_KEYS, TOOL_SLUGS } from "@/data/toolSlugs";
import { TOOLS, TOOLS_UI } from "@/data/tools";
import { GOLDFLOW, GOLDFLOW_SLUG } from "@/data/goldflow";
import { PRODUCT_KEYS, PRODUCT_SLUGS, PRODUCTS, PRODUCT_PRICE_CENTS } from "@/data/products";
import { seoTitle, clipDesc } from "@/lib/seo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

const INDICATORS_HEADING: Record<Locale, string> = {
  it: "Indicatori TradingView (a pagamento)",
  en: "TradingView indicators (paid)",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const title = locale === "it" ? "Calcolatori Forex Gratuiti: Lotti, Pip e Margine" : "Free Forex Calculators: Lots, Pips and Margin";
  return { title: { absolute: seoTitle(title) }, description: clipDesc(TOOLS_UI[locale].hubSubtitle), alternates: alternates("strumenti", locale) };
}

export default async function ToolsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = TOOLS_UI[locale];
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="strumenti" />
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
        <Link
          href={path("strumenti", locale, `/${GOLDFLOW_SLUG}`)}
          className="card flex items-start gap-3 p-5 transition hover:border-accent-2"
        >
          <Activity size={20} className="mt-0.5 shrink-0 text-accent-2" />
          <div>
            <h2 className="font-semibold">{GOLDFLOW[locale].shortTitle}</h2>
            <p className="mt-1 text-sm text-muted">{GOLDFLOW[locale].hubDescription}</p>
          </div>
        </Link>
      </div>

      <h2 className="mt-10 text-lg font-semibold">{INDICATORS_HEADING[locale]}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {PRODUCT_KEYS.map((key) => {
          const c = PRODUCTS[key][locale];
          const price = (PRODUCT_PRICE_CENTS[key] / 100).toFixed(0);
          return (
            <Link
              key={key}
              href={path("indicatori", locale, `/${PRODUCT_SLUGS[key][locale]}`)}
              className="card flex items-start gap-3 p-5 transition hover:border-accent-2"
            >
              <LineChart size={20} className="mt-0.5 shrink-0 text-accent-2" />
              <div>
                <h3 className="font-semibold">{c.shortTitle}</h3>
                <p className="mt-1 text-sm text-muted">{c.description}</p>
                <p className="mt-2 text-sm font-semibold text-accent-2">{price} €</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

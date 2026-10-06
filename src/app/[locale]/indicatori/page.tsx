import Link from "next/link";
import type { Metadata } from "next";
import { LineChart } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path, alternates } from "@/i18n/routes";
import { PRODUCT_KEYS, PRODUCT_SLUGS, PRODUCTS, PRODUCT_PRICE_CENTS } from "@/data/products";
import { seoTitle, clipDesc } from "@/lib/seo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

const HUB: Record<Locale, { title: string; subtitle: string }> = {
  it: { title: "Indicatori per TradingView", subtitle: "Indicatori Pine Script pronti all'uso per TradingView, con segnali BUY/SELL, entry, stop loss e take profit. Codice sorgente completo, pagamento unico e consegna immediata." },
  en: { title: "TradingView indicators", subtitle: "Ready-to-use Pine Script indicators for TradingView, with BUY/SELL signals, entry, stop loss and take profit. Full source code, one-time payment and instant delivery." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: { absolute: seoTitle(HUB[locale].title) }, description: clipDesc(HUB[locale].subtitle), alternates: alternates("indicatori", locale) };
}

export default async function IndicatorsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = HUB[locale];
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="indicatori" />
      <h1 className="text-2xl font-bold">{ui.title}</h1>
      <p className="mt-1 text-sm text-muted">{ui.subtitle}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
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
                <h2 className="font-semibold">{c.shortTitle}</h2>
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

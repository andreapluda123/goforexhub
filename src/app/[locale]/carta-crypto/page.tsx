import { clipDesc } from "@/lib/seo";
import type { Metadata } from "next";
import { CreditCard, Percent, Layers, Globe } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates } from "@/i18n/routes";
import { ETHERFI, ETHERFI_URL } from "@/data/partners";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const c = ETHERFI[locale];
  return { title: c.metaTitle, description: clipDesc(c.metaDescription), alternates: alternates("carta-crypto", locale) };
}

const ICONS = [Percent, CreditCard, Layers, Globe];

export default async function CryptoCardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const c = ETHERFI[locale];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <BreadcrumbLd locale={locale} routeKey="carta-crypto" />
      <div className="text-center">
        <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{c.badge}</p>
        <h1 className="text-3xl font-bold">{c.title}</h1>
        <p className="mt-3 text-muted">{c.intro}</p>
        <a
          href={ETHERFI_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-6 inline-block rounded-lg bg-brand px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          {c.cta}
        </a>
        <p className="mt-2 text-xs text-muted">{c.homeNote}</p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {c.features.map((f, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div key={f.title} className="card p-5">
              <Icon size={22} className="mb-2 text-accent-2" />
              <p className="font-semibold">{f.title}</p>
              <p className="mt-1 text-sm text-muted">{f.text}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-muted">{c.note}</p>

      <div className="mt-8 card p-5 text-sm text-muted">
        <p className="mb-2 font-semibold text-foreground">{c.riskTitle}</p>
        <p>{c.riskText}</p>
      </div>

      <div className="mt-4 card p-5 text-sm text-muted">
        <p className="mb-2 font-semibold text-foreground">{c.transparencyTitle}</p>
        <p>{c.transparencyText}</p>
      </div>
    </div>
  );
}

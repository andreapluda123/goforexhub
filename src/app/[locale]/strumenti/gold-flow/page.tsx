import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { TOOLS_UI } from "@/data/tools";
import { GOLDFLOW, GOLDFLOW_SLUG } from "@/data/goldflow";
import AdSlot from "@/components/AdSlot";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const c = GOLDFLOW[locale];
  return {
    title: { absolute: seoTitle(c.title) },
    description: clipDesc(c.description),
    alternates: {
      canonical: path("strumenti", locale, `/${GOLDFLOW_SLUG}`),
      languages: { it: path("strumenti", "it", `/${GOLDFLOW_SLUG}`), en: path("strumenti", "en", `/${GOLDFLOW_SLUG}`), "x-default": path("strumenti", "it", `/${GOLDFLOW_SLUG}`) },
    },
    openGraph: { type: "website", title: c.title, description: c.description, images: ogImages(locale) },
  };
}

export default async function GoldFlowPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const c = GOLDFLOW[locale];
  const ui = TOOLS_UI[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("strumenti", locale, `/${GOLDFLOW_SLUG}`)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.breadcrumb, item: `${siteUrl}${path("strumenti", locale)}` },
        { "@type": "ListItem", position: 3, name: c.shortTitle, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: c.shortTitle,
      description: c.description,
      url,
      inLanguage: locale,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const toolSrc = `/goldflow/index.html?m=XAUUSD&lang=${locale}`;

  return (
    <article className="mx-auto max-w-7xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("strumenti", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{c.shortTitle}</span>
      </nav>

      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight">{c.title}</h1>
        {c.intro.map((p) => (
          <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border">
        <iframe
          src={toolSrc}
          title={c.frameTitle}
          loading="lazy"
          className="block h-[1000px] w-full bg-surface md:h-[860px]"
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <p className="max-w-3xl">{c.loadNote}</p>
        <a href={toolSrc} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-accent-2 underline">
          {c.openFull} <ExternalLink size={12} />
        </a>
      </div>
      <p className="mt-3 max-w-3xl text-xs text-muted">{c.disclaimer}</p>

      <div className="mt-8 max-w-3xl space-y-8">
        {c.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-3 text-xl font-semibold">{s.h}</h2>
            {s.p?.map((para) => (
              <p key={para} className="mb-3 leading-relaxed text-muted">{para}</p>
            ))}
            {s.ul && (
              <ul className="mb-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                {s.ul.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="my-8 max-w-3xl">
        <AdSlot slot="8888888888" className="min-h-[100px]" />
      </div>

      <section className="max-w-3xl">
        <h2 className="mb-3 text-xl font-semibold">{ui.faq}</h2>
        <div className="space-y-3">
          {c.faq.map((f) => (
            <div key={f.q} className="card p-4">
              <h3 className="font-medium">{f.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

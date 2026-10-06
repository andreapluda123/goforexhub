import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { TOOL_KEYS, TOOL_SLUGS, findToolKeyBySlug } from "@/data/toolSlugs";
import { TOOLS, TOOLS_UI, TOOLS_UPDATED, TOOL_RELATED } from "@/data/tools";
import ToolCalculator from "@/components/calculators/ToolCalculator";
import AdSlot from "@/components/AdSlot";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

type Params = Promise<{ locale: string; tool: string }>;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => TOOL_KEYS.map((key) => ({ locale, tool: TOOL_SLUGS[key][locale] })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, tool } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findToolKeyBySlug(tool);
  if (!key) return {};
  const c = TOOLS[key][locale];
  return {
    title: { absolute: seoTitle(c.title) },
    description: clipDesc(c.description),
    alternates: {
      canonical: path("strumenti", locale, `/${TOOL_SLUGS[key][locale]}`),
      languages: {
        it: path("strumenti", "it", `/${TOOL_SLUGS[key].it}`),
        en: path("strumenti", "en", `/${TOOL_SLUGS[key].en}`),
        "x-default": path("strumenti", "it", `/${TOOL_SLUGS[key].it}`),
      },
    },
    openGraph: { type: "website", title: c.title, description: c.description, images: ogImages(locale) },
  };
}

export default async function ToolPage({ params }: { params: Params }) {
  const { locale: raw, tool } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findToolKeyBySlug(tool);
  if (!key) notFound();
  const correct = TOOL_SLUGS[key][locale];
  if (tool !== correct) permanentRedirect(path("strumenti", locale, `/${correct}`));

  const c = TOOLS[key][locale];
  const ui = TOOLS_UI[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("strumenti", locale, `/${correct}`)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.breadcrumb, item: `${siteUrl}${path("strumenti", locale)}` },
        { "@type": "ListItem", position: 3, name: c.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: c.title,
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

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("strumenti", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{c.title}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{c.title}</h1>
      <p className="mt-2 text-sm text-muted">{ui.updated} {TOOLS_UPDATED}</p>
      {c.intro.map((p) => (
        <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>
      ))}

      <div className="card my-6 p-5">
        <ToolCalculator toolKey={key} labels={c.labels} />
      </div>
      <p className="text-xs text-muted">{ui.disclaimer}</p>

      <div className="mt-8 space-y-8">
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

      <div className="my-8">
        <AdSlot slot="8888888888" className="min-h-[100px]" />
      </div>

      <section>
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

      <section className="mt-8">
        <h2 className="mb-3 font-semibold">{ui.related}</h2>
        <div className="grid gap-2">
          {TOOL_RELATED[key].map((rk) => (
            <Link key={rk} href={path("strumenti", locale, `/${TOOL_SLUGS[rk][locale]}`)} className="card p-3 text-sm transition hover:border-accent-2">
              {TOOLS[rk][locale].title}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { PRODUCT_KEYS, PRODUCT_SLUGS, PRODUCTS, PRODUCT_PRICE_CENTS, REFUND_CONSENT, findProductKeyBySlug } from "@/data/products";

type Params = Promise<{ locale: string; product: string }>;

const UI: Record<Locale, { breadcrumb: string; buy: string; faq: string }> = {
  it: { breadcrumb: "Indicatori", buy: "Compra ora — pagamento sicuro con Stripe", faq: "Domande frequenti" },
  en: { breadcrumb: "Indicators", buy: "Buy now — secure payment with Stripe", faq: "Frequently asked questions" },
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PRODUCT_KEYS.map((key) => ({ locale, product: PRODUCT_SLUGS[key][locale] })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, product } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findProductKeyBySlug(product);
  if (!key) return {};
  const c = PRODUCTS[key][locale];
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: path("indicatori", locale, `/${PRODUCT_SLUGS[key][locale]}`),
      languages: { it: path("indicatori", "it", `/${PRODUCT_SLUGS[key].it}`), en: path("indicatori", "en", `/${PRODUCT_SLUGS[key].en}`) },
    },
    openGraph: { type: "website", title: c.title, description: c.description },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale: raw, product } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findProductKeyBySlug(product);
  if (!key) notFound();
  const correct = PRODUCT_SLUGS[key][locale];
  if (product !== correct) permanentRedirect(path("indicatori", locale, `/${correct}`));

  const c = PRODUCTS[key][locale];
  const ui = UI[locale];
  const consent = REFUND_CONSENT[locale];
  const price = (PRODUCT_PRICE_CENTS[key] / 100).toFixed(0);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("indicatori", locale, `/${correct}`)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.breadcrumb, item: `${siteUrl}${path("indicatori", locale)}` },
        { "@type": "ListItem", position: 3, name: c.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: c.shortTitle,
      description: c.description,
      offers: { "@type": "Offer", price, priceCurrency: "EUR", availability: "https://schema.org/InStock", url },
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
        <Link href={path("indicatori", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{c.title}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{c.title}</h1>
      {c.intro.map((p) => (
        <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>
      ))}

      <div className="card my-6 p-5">
        <ul className="space-y-2">
          {c.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-2" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <form action="/api/checkout" method="POST" className="mt-6">
          <input type="hidden" name="product" value={correct} />
          <input type="hidden" name="locale" value={locale} />
          <div className="mb-3 text-3xl font-bold">{price} €</div>
          <label className="mb-4 flex items-start gap-2 text-sm">
            <input type="checkbox" name="refundConsent" value="1" required className="mt-0.5 shrink-0" />
            <span>{consent.checkbox}</span>
          </label>
          <button
            type="submit"
            className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-black transition hover:opacity-90"
          >
            {ui.buy}
          </button>
          <p className="mt-4 text-xs text-muted">{consent.note}</p>
        </form>
      </div>

      <div className="mt-8 space-y-6">
        <h2 className="text-xl font-semibold">{ui.faq}</h2>
        {c.faq.map((f) => (
          <div key={f.q}>
            <h3 className="font-medium">{f.q}</h3>
            <p className="mt-1 text-sm text-muted">{f.a}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

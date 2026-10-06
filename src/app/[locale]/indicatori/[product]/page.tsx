import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import IndicatorDemo from "@/components/IndicatorDemo";
import { LANDING } from "@/data/productLanding";
import { PRODUCT_KEYS, PRODUCT_SLUGS, PRODUCTS, PRODUCT_PRICE_CENTS, REFUND_CONSENT, findProductKeyBySlug } from "@/data/products";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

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
    title: { absolute: seoTitle(c.title) },
    description: clipDesc(c.description),
    alternates: {
      canonical: path("indicatori", locale, `/${PRODUCT_SLUGS[key][locale]}`),
      languages: { it: path("indicatori", "it", `/${PRODUCT_SLUGS[key].it}`), en: path("indicatori", "en", `/${PRODUCT_SLUGS[key].en}`), "x-default": path("indicatori", "it", `/${PRODUCT_SLUGS[key].it}`) },
    },
    openGraph: { type: "website", title: c.title, description: c.description, images: ogImages(locale) },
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
  const L = LANDING[locale];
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
    <article className="mx-auto max-w-5xl px-4 py-8 pb-28 md:pb-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-6 text-sm text-muted">
        <Link href={path("indicatori", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{c.shortTitle}</span>
      </nav>

      {/* HERO */}
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-accent-2">{L.badge}</span>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">{L.heroTitle}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{L.heroSub}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="#buy" className="rounded-lg bg-accent px-7 py-3 text-base font-bold text-black shadow-lg shadow-accent/20 transition hover:opacity-90">
              {L.stickyCta} · {price} €
            </a>
            <span className="text-xs text-muted">{L.priceLine}</span>
          </div>
        </div>
        <IndicatorDemo labels={L.levels} note={L.demoNote} title={L.demoLabel} />
      </section>

      {/* CARATTERISTICHE TECNICHE */}
      <section className="mt-10">
        <div className="card grid grid-cols-3 divide-x divide-border p-4 text-center">
          {L.stats.map((st) => (
            <div key={st.l} className="px-2">
              <p className="text-2xl font-bold md:text-3xl">{st.v}</p>
              <p className="mt-1 text-[10px] font-semibold tracking-wider text-muted md:text-xs">{st.l}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted">{L.statsNote}</p>
      </section>

      {/* COME FUNZIONA */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold">{L.howTitle}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {L.steps.map((st, k) => (
            <div key={st.t} className="card p-5">
              <p className="text-sm font-bold text-accent-2">0{k + 1}</p>
              <h3 className="mt-1 text-lg font-semibold">{st.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{st.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COSA OTTIENI */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold">{L.getTitle}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {L.get.map((g) => (
            <div key={g.t} className="card flex gap-3 p-5">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-2" />
              <div>
                <h3 className="font-semibold">{g.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{g.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DESCRIZIONE */}
      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">{c.shortTitle}</h2>
        {c.intro.map((p) => (
          <p key={p} className="mt-3 leading-relaxed text-muted">{p}</p>
        ))}
      </section>

      {/* ACQUISTO */}
      <section id="buy" className="mt-14 scroll-mt-24">
        <div className="card mx-auto max-w-xl border-accent/50 p-6">
          <h2 className="text-center text-2xl font-bold">{L.priceTitle}</h2>
          <div className="mt-4 text-center text-5xl font-bold">{price} €</div>
          <p className="mt-2 text-center text-xs text-muted">{L.priceLine}</p>
          <ul className="mx-auto mt-5 max-w-sm space-y-2">
            {L.priceBullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-2" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <form action="/api/checkout" method="POST" className="mt-6">
            <input type="hidden" name="product" value={correct} />
            <input type="hidden" name="locale" value={locale} />
            <label className="mb-4 flex items-start gap-2 text-sm">
              <input type="checkbox" name="refundConsent" value="1" required className="mt-0.5 shrink-0" />
              <span>{consent.checkbox}</span>
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-black transition hover:opacity-90"
            >
              {ui.buy}
            </button>
            <p className="mt-4 text-xs text-muted">{consent.note}</p>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">{L.faqTitle}</h2>
        <div className="mt-5 space-y-3">
          {c.faq.map((f) => (
            <details key={f.q} className="card group p-4">
              <summary className="cursor-pointer list-none font-medium marker:hidden">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-muted">{L.risk}</p>

      {/* Barra d'acquisto fissa su mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 p-3 backdrop-blur md:hidden">
        <a href="#buy" className="flex items-center justify-between rounded-lg bg-accent px-5 py-3 text-sm font-bold text-black">
          <span>{L.stickyCta}</span>
          <span>{price} €</span>
        </a>
      </div>
    </article>
  );
}

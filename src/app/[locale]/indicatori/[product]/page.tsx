import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, BarChart3, BellRing, Check, CheckCircle2, Layers, Palette, ShieldCheck, SlidersHorizontal, Target, X, type LucideIcon } from "lucide-react";
import { Locale, LOCALES, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import IndicatorDemo from "@/components/IndicatorDemo";
import TradeChartArt from "@/components/TradeChartArt";
import { LANDING, type LandingIcon } from "@/data/productLanding";
import { PRODUCT_KEYS, PRODUCT_SLUGS, PRODUCTS, PRODUCT_PRICE_CENTS, REFUND_CONSENT, findProductKeyBySlug } from "@/data/products";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

type Params = Promise<{ locale: string; product: string }>;

const UI: Record<Locale, { breadcrumb: string; buy: string }> = {
  it: { breadcrumb: "Indicatori", buy: "Compra ora — pagamento sicuro con Stripe" },
  en: { breadcrumb: "Indicators", buy: "Buy now — secure payment with Stripe" },
};

const ICONS: Record<LandingIcon, LucideIcon> = {
  layers: Layers,
  sliders: SlidersHorizontal,
  target: Target,
  chart: BarChart3,
  bell: BellRing,
  palette: Palette,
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

// Piccolo istogramma di una modalita' di uscita: barra rossa = stop (1R), barre verdi = take profit (multipli dello stop).
function ModeBars({ tps, slLabel }: { tps: number[]; slLabel: string }) {
  const max = 5;
  const bar = (mult: number) => `${Math.max(14, (mult / max) * 100)}%`;
  return (
    <div className="flex h-28 items-end gap-2" aria-hidden="true">
      <div className="flex h-full flex-1 flex-col justify-end">
        <div className="rounded-t-md bg-danger/80" style={{ height: bar(1) }} />
        <span className="mt-1 text-center text-[10px] font-semibold text-muted">{slLabel} 1R</span>
      </div>
      {tps.map((m, i) => (
        <div key={i} className="flex h-full flex-1 flex-col justify-end">
          <div className="rounded-t-md bg-accent/80" style={{ height: bar(m) }} />
          <span className="mt-1 text-center text-[10px] font-semibold text-muted">TP{tps.length > 1 ? i + 1 : ""} {String(m).replace(".", ",")}R</span>
        </div>
      ))}
    </div>
  );
}

const SAMPLE_JSON = `{
  "event": "new",
  "symbol": "XAUUSD",
  "tf": "15",
  "side": "long",
  "entry": 3862.4,
  "sl": 3854.2,
  "tp1": 3873.88,
  "tp2": 3883.72,
  "tp3": 3895.2,
  "grade": "A",
  "r": 0
}`;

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

  const sectionTitle = "text-2xl font-bold tracking-tight md:text-3xl";
  const eyebrow = "text-[11px] font-semibold uppercase tracking-widest text-accent-2";

  return (
    <article className="pb-28 md:pb-0">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      {/* HERO */}
      <div
        className="relative overflow-hidden border-b border-border"
        style={{ background: "radial-gradient(60% 55% at 78% 0%, color-mix(in srgb, var(--brand) 16%, transparent), transparent), radial-gradient(45% 40% at 5% 100%, color-mix(in srgb, var(--accent) 10%, transparent), transparent)" }}
      >
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 md:pb-20">
          <nav className="mb-8 text-sm text-muted">
            <Link href={path("indicatori", locale)} className="hover:text-foreground">{ui.breadcrumb}</Link> / <span>{c.shortTitle}</span>
          </nav>

          <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-accent-2">{L.badge}</span>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-[3.4rem]">
                {L.heroA}{" "}
                <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">{L.heroB}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{L.heroSub}</p>
              <ul className="mt-6 space-y-2.5">
                {L.heroBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[15px]">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#buy" className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-bold text-black shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-95">
                  {L.ctaPrimary} · {price} € <ArrowRight size={18} />
                </a>
                <a href="#see" className="rounded-xl border border-border bg-surface px-6 py-3.5 text-base font-semibold transition hover:border-accent-2">
                  {L.ctaSecondary}
                </a>
              </div>
              <p className="mt-3 text-xs text-muted">{L.priceLine}</p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] opacity-60 blur-2xl" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--brand) 22%, transparent))" }} />
              <div className="card overflow-hidden p-3 shadow-xl md:p-4">
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-muted">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> XAUUSD · M15</span>
                  <span>Infinity SMC 3TP</span>
                </div>
                <TradeChartArt labels={L.chartLabels} />
              </div>
              <p className="mt-2 text-center text-[11px] text-muted">{L.chartCaption}</p>
            </div>
          </section>

          <ul className="mt-12 flex flex-wrap justify-center gap-2.5">
            {L.chips.map((chip) => (
              <li key={chip} className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium">
                <Check size={14} className="text-accent" /> {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        {/* PRIMA / DOPO */}
        <section className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={sectionTitle}>{L.painTitle}</h2>
            <p className="mt-3 text-muted">{L.painSub}</p>
          </div>
          <div className="mt-10 space-y-4">
            {L.pains.map((p) => (
              <div key={p.before} className="grid gap-3 md:grid-cols-2">
                <div className="card flex items-start gap-3 p-5 opacity-90">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-danger/15 text-danger"><X size={16} /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-danger">{L.painBefore}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.before}</p>
                  </div>
                </div>
                <div className="card flex items-start gap-3 border-accent/40 bg-accent/[0.06] p-5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent"><Check size={16} /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">{L.painAfter}</p>
                    <p className="mt-1 text-[15px] font-medium leading-relaxed">{p.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COSA FA, A COLPO D'OCCHIO */}
        <section id="see" className="mt-24 scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className={eyebrow}>{L.badge.split(" · ")[0]}</p>
            <h2 className={`mt-2 ${sectionTitle}`}>{L.seeTitle}</h2>
            <p className="mt-3 text-muted">{L.seeSub}</p>
          </div>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="card p-3 shadow-lg md:p-4">
              <TradeChartArt labels={L.chartLabels} markers />
            </div>
            <ol className="space-y-4">
              {L.see.map((s, i) => (
                <li key={s.t} className="flex gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{s.t}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* COME FUNZIONA */}
        <section className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={sectionTitle}>{L.howTitle}</h2>
            <p className="mt-3 text-muted">{L.howSub}</p>
          </div>
          <div className="relative mt-10 grid gap-5 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />
            {L.steps.map((s, k) => (
              <div key={s.t} className="card relative p-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-2xl font-extrabold text-black shadow-lg shadow-accent/20">{k + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MODALITA' DI USCITA */}
        <section className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={sectionTitle}>{L.modesTitle}</h2>
            <p className="mt-3 text-muted">{L.modesSub}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {L.modes.map((m, k) => (
              <div key={m.name} className={`card flex flex-col p-5 ${k === 0 ? "border-accent/50" : ""}`}>
                <span className={`mb-3 inline-block w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${k === 0 ? "bg-accent/15 text-accent" : "bg-surface-2 text-muted"}`}>{m.tag}</span>
                <h3 className="font-semibold leading-snug">{m.name}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{m.d}</p>
                <div className="mt-5">
                  <ModeBars tps={m.tps} slLabel={L.modesSlLabel} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted">{L.modesNote}</p>
        </section>

        {/* FUNZIONI */}
        <section className="mt-24">
          <h2 className={`text-center ${sectionTitle}`}>{L.featTitle}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {L.feats.map((f) => {
              const Icon = ICONS[f.icon];
              return (
                <div key={f.t} className="card p-6 transition hover:-translate-y-0.5 hover:border-accent-2/60">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/12 text-brand" style={{ background: "color-mix(in srgb, var(--brand) 14%, transparent)" }}>
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-semibold">{f.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.d}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* AVVISI */}
        <section className="mt-24 overflow-hidden rounded-3xl border border-border" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand) 10%, var(--surface)), var(--surface))" }}>
          <div className="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>{L.alertsTitle}</h2>
              <p className="mt-3 leading-relaxed text-muted">{L.alertsSub}</p>
              <ul className="mt-5 space-y-2.5">
                {L.alertsPoints.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[15px]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <div className="card flex items-center gap-3 p-4 shadow-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><BellRing size={20} /></span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">TradingView · Infinity SMC 3TP · new setup</p>
                  <p className="text-xs text-muted">XAUUSD · 15</p>
                </div>
              </div>
              <div className="card overflow-hidden shadow-md">
                <p className="border-b border-border bg-surface-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted">{L.alertsSampleLabel}</p>
                <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed"><code>{SAMPLE_JSON}</code></pre>
              </div>
            </div>
          </div>
        </section>

        {/* ESEMPIO CON I NUMERI */}
        <section className="mt-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>{L.demoTitle}</h2>
              <p className="mt-3 leading-relaxed text-muted">{L.demoSub}</p>
            </div>
            <IndicatorDemo labels={L.levels} note={L.demoNote} title={L.demoLabel} />
          </div>
        </section>

        {/* ONESTA' */}
        <section className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={sectionTitle}>{L.honestTitle}</h2>
            <p className="mt-3 text-muted">{L.honestSub}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {L.honest.map((h) => (
              <div key={h.t} className="card flex gap-4 p-6">
                <ShieldCheck size={24} className="mt-0.5 shrink-0 text-accent-2" />
                <div>
                  <h3 className="font-semibold">{h.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACQUISTO */}
        <section id="buy" className="mt-24 scroll-mt-24">
          <div className="mx-auto max-w-xl rounded-3xl p-[2px]" style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2), var(--brand))" }}>
            <div className="rounded-[calc(1.5rem-2px)] bg-surface p-7 md:p-9">
              <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-accent-2">{c.shortTitle}</p>
              <h2 className="mt-2 text-center text-2xl font-bold">{L.priceTitle}</h2>
              <div className="mt-5 text-center text-6xl font-extrabold tracking-tight">{price} €</div>
              <p className="mt-2 text-center text-xs text-muted">{L.priceLine}</p>
              <ul className="mx-auto mt-6 max-w-sm space-y-2.5">
                {L.priceBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <form action="/api/checkout" method="POST" className="mt-7">
                <input type="hidden" name="product" value={correct} />
                <input type="hidden" name="locale" value={locale} />
                <label className="mb-4 flex items-start gap-2 text-sm">
                  <input type="checkbox" name="refundConsent" value="1" required className="mt-0.5 shrink-0" />
                  <span>{consent.checkbox}</span>
                </label>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-accent px-6 py-4 text-base font-bold text-black shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  {ui.buy}
                </button>
                <p className="mt-4 text-xs leading-relaxed text-muted">{consent.note}</p>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-24 max-w-3xl">
          <h2 className={`text-center ${sectionTitle}`}>{L.faqTitle}</h2>
          <div className="mt-8 space-y-3">
            {c.faq.map((f) => (
              <details key={f.q} className="card group p-4">
                <summary className="cursor-pointer list-none font-medium marker:hidden">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* DESCRIZIONE COMPLETA */}
        <section className="mx-auto mt-10 max-w-3xl">
          <details className="card p-4">
            <summary className="cursor-pointer list-none font-medium marker:hidden">{L.moreTitle}</summary>
            {c.intro.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-muted">{p}</p>
            ))}
          </details>
        </section>

        {/* CHIUSURA */}
        <section className="mt-20 overflow-hidden rounded-3xl p-8 text-center md:p-14" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 18%, var(--surface)), color-mix(in srgb, var(--brand) 20%, var(--surface)))", border: "1px solid var(--border)" }}>
          <h2 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight md:text-4xl">{L.finalTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">{L.finalSub}</p>
          <a href="#buy" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-black shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-95">
            {L.ctaPrimary} · {price} € <ArrowRight size={18} />
          </a>
        </section>

        <p className="mx-auto mb-10 mt-10 max-w-3xl text-center text-xs leading-relaxed text-muted">{L.risk}</p>
      </div>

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

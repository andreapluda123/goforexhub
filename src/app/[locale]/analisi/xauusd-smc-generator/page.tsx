import Link from "next/link";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { TOOL_SLUGS } from "@/data/toolSlugs";
import { coursePath } from "@/data/course";
import { SMC_FAQ, SMC_METHOD, SMC_SLUG, SMC_UI } from "@/data/smcUi";
import { checkLabels } from "@/lib/smc/describe";
import SmcGenerator from "@/components/SmcGenerator";
import AdSlot from "@/components/AdSlot";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = SMC_UI[locale];
  return {
    title: ui.title,
    description: ui.description,
    alternates: {
      canonical: path("analisi", locale, `/${SMC_SLUG}`),
      languages: { it: path("analisi", "it", `/${SMC_SLUG}`), en: path("analisi", "en", `/${SMC_SLUG}`) },
    },
  };
}

export default async function SmcPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = SMC_UI[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const url = `${siteUrl}${path("analisi", locale, `/${SMC_SLUG}`)}`;
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";
  const copyUrl = process.env.NEXT_PUBLIC_COPYTRADING_URL || "";
  const botUrl = process.env.NEXT_PUBLIC_CASHPRINT_BOT_URL || "";
  const lotCalcHref = path("strumenti", locale, `/${TOOL_SLUGS["position-size"][locale]}`);
  const faq = SMC_FAQ[locale];
  const loginHref = `${path("login", locale)}?next=${encodeURIComponent(path("analisi", locale, `/${SMC_SLUG}`))}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: ui.h1,
      description: ui.description,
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
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <nav className="mb-4 text-sm text-muted">
        <Link href={path("analisi", locale)} className="hover:text-foreground">{locale === "it" ? "Analisi" : "Analysis"}</Link> / <span>XAUUSD SMC</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{ui.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{ui.intro}</p>

      <div className="mt-6">
        <SmcGenerator
          locale={locale}
          ui={ui}
          checkLabels={checkLabels(locale)}
          telegramUrl={telegramUrl}
          copyUrl={copyUrl}
          botUrl={botUrl}
          lotCalcHref={lotCalcHref}
          loginHref={loginHref}
        />
      </div>

      <section className="card mt-8 border-amber-500/40 bg-amber-500/5 p-5">
        <h2 className="mb-2 font-semibold">{ui.disclaimerTitle}</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
          <li>{ui.disclaimer1}</li>
          <li>{ui.disclaimer2}</li>
          <li>{ui.disclaimer3}</li>
        </ul>
      </section>

      <div className="my-8">
        <AdSlot slot="9191919191" className="min-h-[100px]" />
      </div>

      <section>
        <h2 className="mb-3 text-xl font-semibold">{ui.methodTitle}</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-muted">
          {SMC_METHOD[locale].map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-semibold">{ui.faqTitle}</h2>
        <div className="space-y-3">
          {faq.map((f) => (
            <div key={f.q} className="card p-4">
              <h3 className="font-medium">{f.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-semibold">{ui.learnTitle}</h2>
        <div className="grid gap-2">
          <Link href={lotCalcHref} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnRisk}</Link>
          <Link href={coursePath("ict", locale, "order-block")} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnOb}</Link>
          <Link href={coursePath("ict", locale, "fair-value-gap")} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnFvg}</Link>
          <Link href={coursePath("ict", locale, "liquidita-e-stop-hunt")} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnLiq}</Link>
          <Link href={coursePath("ict", locale)} className="card p-3 text-sm transition hover:border-accent-2">{ui.learnCourse}</Link>
        </div>
      </section>
    </article>
  );
}

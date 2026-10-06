import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates } from "@/i18n/routes";
import { TERMS, LEGAL_UPDATED } from "@/data/legal";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = TERMS[locale];
  return { title: t.title, description: t.intro, alternates: alternates("termini", locale), robots: { index: true, follow: true } };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = TERMS[locale];
  const updatedLabel = locale === "it" ? "Ultimo aggiornamento" : "Last updated";

  return (
    <article className="mx-auto max-w-2xl px-4 py-12">
      <BreadcrumbLd locale={locale} routeKey="termini" />
      <h1 className="mb-1 text-2xl font-bold">{t.title}</h1>
      <p className="mb-6 text-xs text-muted">
        {updatedLabel}: {LEGAL_UPDATED}
      </p>
      <p className="mb-8 text-sm leading-relaxed text-muted">{t.intro}</p>
      <div className="space-y-6">
        {t.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-2 font-semibold">{s.heading}</h2>
            <div className="space-y-2 text-sm leading-relaxed text-muted">
              {s.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

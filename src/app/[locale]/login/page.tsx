import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import LoginForm from "@/components/LoginForm";
import { alternates } from "@/i18n/routes";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? { title: "Log in", description: "Log in to GoForexHub to post in the community and vote on trade ideas." }
      : { title: "Accedi", description: "Accedi a GoForexHub per pubblicare nella community e votare le trade idea." };

  return { ...meta, alternates: alternates("login", locale), robots: { index: false, follow: true } };
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { error, next } = await searchParams;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-2 text-2xl font-bold">{dict.login.title}</h1>
      <p className="mb-6 text-sm text-muted">{dict.login.subtitle}</p>
      {error === "link" && (
        <p className="mb-4 rounded-lg border border-danger/40 bg-danger/10 p-3 text-sm text-danger">
          {dict.login.linkError}
        </p>
      )}
      <LoginForm locale={locale} dict={dict} next={next ?? ""} />
    </div>
  );
}

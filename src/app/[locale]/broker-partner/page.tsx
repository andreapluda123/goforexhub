import { ShieldCheck, Zap, BarChart3, Headset } from "lucide-react";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/i18n/routes";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? {
          title: "Recommended Broker Partner",
          description: "Discover the forex broker we recommend to our community: trading conditions, platforms and how to open an account.",
        }
      : {
          title: "Broker Partner Consigliato",
          description: "Scopri il broker forex che consigliamo alla nostra community: condizioni di trading, piattaforme e come aprire un conto.",
        };

  return { ...meta, alternates: alternates("broker-partner", locale) };
}

export default async function BrokerPartnerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || "Broker Partner";
  const brokerUrl = process.env.NEXT_PUBLIC_BROKER_VANTAGE_URL || process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL || "#";

  const FEATURES = [
    { icon: ShieldCheck, title: dict.broker.featureRegulatedTitle, text: dict.broker.featureRegulatedText },
    { icon: Zap, title: dict.broker.featureFastTitle, text: dict.broker.featureFastText },
    { icon: BarChart3, title: dict.broker.featurePlatformsTitle, text: dict.broker.featurePlatformsText },
    { icon: Headset, title: dict.broker.featureSupportTitle, text: dict.broker.featureSupportText },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <BreadcrumbLd locale={locale} routeKey="broker-partner" />
      <div className="text-center">
        <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          {dict.broker.badge}
        </p>
        <h1 className="text-3xl font-bold">{brokerName}</h1>
        <p className="mt-3 text-muted">{dict.broker.description}</p>
        <a
          href={brokerUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-6 inline-block rounded-lg bg-brand px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          {dict.broker.cta}
        </a>
        <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-muted">
          {locale === "en"
            ? "If the page doesn't open, use the Opera browser with its built-in VPN switched on. You only need this once, to register: after that you trade from the Vantage app on your phone."
            : "Se la pagina non si apre, usa il browser Opera con la VPN integrata attiva. Serve solo una volta, per registrarti: dopo operi dall'app Vantage sul telefono."}
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="card p-5">
            <f.icon size={22} className="mb-2 text-accent-2" />
            <p className="font-semibold">{f.title}</p>
            <p className="mt-1 text-sm text-muted">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 card p-5 text-sm text-muted">
        <p className="mb-2 font-semibold text-foreground">{dict.broker.transparencyTitle}</p>
        <p>{dict.broker.transparencyText}</p>
      </div>
    </div>
  );
}

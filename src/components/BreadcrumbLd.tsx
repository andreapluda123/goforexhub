import { Locale } from "@/i18n/config";
import { path, RouteKey } from "@/i18n/routes";

// Dati strutturati "BreadcrumbList" (Home > pagina) per le pagine indice e statiche, che non ne avevano.
const NAMES: Partial<Record<RouteKey, Record<Locale, string>>> = {
  news: { it: "News Forex", en: "Forex News" },
  guide: { it: "Guide", en: "Guides" },
  strumenti: { it: "Strumenti", en: "Tools" },
  analisi: { it: "Analisi", en: "Analysis" },
  indicatori: { it: "Indicatori", en: "Indicators" },
  community: { it: "Community", en: "Community" },
  "broker-partner": { it: "Broker Partner", en: "Broker Partner" },
  "carta-crypto": { it: "Carta crypto", en: "Crypto card" },
  "segnali-telegram": { it: "Segnali Telegram", en: "Telegram Signals" },
  "chi-siamo": { it: "Chi siamo", en: "About us" },
  disclaimer: { it: "Disclaimer sul rischio", en: "Risk disclaimer" },
  privacy: { it: "Informativa sulla privacy", en: "Privacy policy" },
  termini: { it: "Termini e condizioni", en: "Terms and conditions" },
};

export default function BreadcrumbLd({ locale, routeKey }: { locale: Locale; routeKey: RouteKey }) {
  const name = NAMES[routeKey]?.[locale];
  if (!name) return null;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${siteUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path(routeKey, locale)}` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

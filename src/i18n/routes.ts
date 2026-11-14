import { Locale } from "./config";

// Le pagine di community (categorie/thread) restano con slug italiani: sono
// identificativi interni del database, non testo da tradurre per la SEO.
export const ROUTE_KEYS = [
  "calendario",
  "news",
  "community",
  "guide",
  "strumenti",
  "indicatori",
  "analisi",
  "progressi",
  "broker-partner",
  "carta-crypto",
  "segnali-telegram",
  "chi-siamo",
  "disclaimer",
  "privacy",
  "termini",
  "login",
  "sale-segnali",
  "profilo",
  "accademia",
] as const;
export type RouteKey = (typeof ROUTE_KEYS)[number];

// Slug reale (nome cartella su disco) -> slug pubblico per lingua.
export const SLUGS: Record<RouteKey, Record<Locale, string>> = {
  calendario: { it: "calendario", en: "calendar" },
  news: { it: "news", en: "news" },
  community: { it: "community", en: "community" },
  guide: { it: "guide", en: "guides" },
  strumenti: { it: "strumenti", en: "tools" },
  indicatori: { it: "indicatori", en: "indicators" },
  analisi: { it: "analisi", en: "analysis" },
  progressi: { it: "progressi", en: "progress" },
  "broker-partner": { it: "broker-partner", en: "broker" },
  "carta-crypto": { it: "carta-crypto", en: "crypto-card" },
  "segnali-telegram": { it: "segnali-telegram", en: "telegram-signals" },
  "chi-siamo": { it: "chi-siamo", en: "about" },
  disclaimer: { it: "disclaimer", en: "disclaimer" },
  privacy: { it: "privacy", en: "privacy-policy" },
  termini: { it: "termini-e-condizioni", en: "terms" },
  login: { it: "login", en: "login" },
  "sale-segnali": { it: "sale-segnali", en: "signal-rooms" },
  profilo: { it: "profilo", en: "profile" },
  accademia: { it: "accademia", en: "academy" },
};

export function path(key: RouteKey, locale: Locale, suffix: string = ""): string {
  return `/${locale}/${SLUGS[key][locale]}${suffix}`;
}

// Alternates completi (canonical + hreflang) per generateMetadata di una pagina statica.
// Nota: sovrascrive del tutto l'oggetto "alternates" del layout padre (Next.js non fa
// deep-merge), quindi ogni pagina deve fornire sia canonical sia languages.
export function alternates(key: RouteKey, locale: Locale) {
  return {
    canonical: path(key, locale),
    languages: { it: path(key, "it"), en: path(key, "en"), "x-default": path(key, "it") },
  };
}

// Dato uno slug (in una lingua qualsiasi), trova la RouteKey corrispondente.
// Usato dal LocaleSwitcher per ricostruire l'URL corretto nell'altra lingua.
export function findRouteKeyBySlug(slug: string): RouteKey | undefined {
  return ROUTE_KEYS.find((key) => SLUGS[key].it === slug || SLUGS[key].en === slug);
}

// Mappe usate dal middleware per il rewrite/redirect degli slug alias in inglese.
export const ALIAS_TO_REAL: Record<string, string> = {};
export const REAL_TO_ALIAS: Record<string, string> = {};
for (const key of ROUTE_KEYS) {
  const real = SLUGS[key].it;
  const alias = SLUGS[key].en;
  if (alias !== real) {
    ALIAS_TO_REAL[alias] = real;
    REAL_TO_ALIAS[real] = alias;
  }
}

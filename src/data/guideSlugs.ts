// Slug pubblici per lingua di ogni guida. File volutamente piccolo: è usato
// anche dal LocaleSwitcher (client) senza portarsi dietro tutti i contenuti.
export const GUIDE_KEYS = [
  "what-is-forex",
  "pips-lots-leverage",
  "economic-calendar",
  "nfp",
  "sessions",
  "position-size",
  "forex-factory-alternative",
  "glossary",
] as const;
export type GuideKey = (typeof GUIDE_KEYS)[number];

export const GUIDE_SLUGS: Record<GuideKey, { it: string; en: string }> = {
  "what-is-forex": { it: "cos-e-il-forex", en: "what-is-forex" },
  "pips-lots-leverage": { it: "pip-lotti-leva", en: "pips-lots-leverage" },
  "economic-calendar": { it: "come-leggere-il-calendario-economico", en: "how-to-read-the-economic-calendar" },
  nfp: { it: "nfp-non-farm-payrolls", en: "nfp-non-farm-payrolls-explained" },
  sessions: { it: "sessioni-di-mercato-forex", en: "forex-trading-sessions" },
  "position-size": { it: "calcolo-size-posizione", en: "position-size-calculator" },
  "forex-factory-alternative": { it: "alternativa-a-forex-factory", en: "forex-factory-alternative" },
  glossary: { it: "glossario-forex", en: "forex-glossary" },
};

export function findGuideKeyBySlug(slug: string): GuideKey | undefined {
  return GUIDE_KEYS.find((k) => GUIDE_SLUGS[k].it === slug || GUIDE_SLUGS[k].en === slug);
}

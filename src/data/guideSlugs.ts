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
  "events",
  "instruments",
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
  events: { it: "eventi-economici", en: "economic-events-explained" },
  instruments: { it: "coppie-e-strumenti", en: "pairs-and-instruments" },
};

export function findGuideKeyBySlug(slug: string): GuideKey | undefined {
  return GUIDE_KEYS.find((k) => GUIDE_SLUGS[k].it === slug || GUIDE_SLUGS[k].en === slug);
}

// Le guide-indice che elencano voci di approfondimento (una pagina per termine, evento o strumento).
export const HUB_KEYS = ["glossary", "events", "instruments"] as const;
export type HubKey = (typeof HUB_KEYS)[number];
export type PlainGuideKey = Exclude<GuideKey, HubKey>;
export function isHubKey(k: string): k is HubKey {
  return (HUB_KEYS as readonly string[]).includes(k);
}

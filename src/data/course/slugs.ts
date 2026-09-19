// Slug dei corsi e delle lezioni, nello stesso ordine in entrambe le lingue.
// Le route interne usano gli slug italiani; gli URL inglesi vengono riscritti dal middleware.
export type CourseId = "beginner" | "ict";
export const COURSE_IDS: CourseId[] = ["beginner", "ict"];

const ICT_LESSONS: { it: string; en: string }[] = [
  { it: "struttura-di-mercato", en: "market-structure" },
  { it: "bos-e-choch", en: "bos-and-choch" },
  { it: "analisi-multi-timeframe", en: "multi-timeframe-analysis" },
  { it: "trend-range-e-fasi-di-mercato", en: "trend-range-market-phases" },
  { it: "liquidita-e-stop-hunt", en: "liquidity-and-stop-hunts" },
  { it: "order-block", en: "order-block" },
  { it: "fair-value-gap", en: "fair-value-gap" },
  { it: "premium-discount-ote", en: "premium-discount-ote" },
  { it: "breaker-e-mitigation-block", en: "breaker-and-mitigation-block" },
  { it: "sessioni-e-killzone", en: "sessions-and-killzones" },
  { it: "power-of-3", en: "power-of-3" },
  { it: "daily-bias", en: "daily-bias" },
  { it: "modello-sweep-mss-fvg", en: "sweep-mss-fvg-model" },
  { it: "gestione-del-trade", en: "trade-management" },
  { it: "piano-di-trading-e-checklist", en: "trading-plan-and-checklist" },
  { it: "backtest-manuale", en: "manual-backtesting" },
  { it: "statistiche-del-trader", en: "trader-statistics" },
  { it: "evidenze-e-limiti-di-ict-smc", en: "ict-smc-evidence-and-limits" },
  { it: "introduzione-al-trading-algoritmico", en: "intro-to-algorithmic-trading" },
  { it: "dall-idea-alle-regole", en: "from-idea-to-rules" },
  { it: "codificare-swing-e-fvg-in-python", en: "coding-swings-and-fvg-in-python" },
  { it: "backtest-senza-illusioni", en: "backtesting-without-illusions" },
  { it: "esecuzione-e-rischio-degli-algoritmi", en: "execution-and-algo-risk" },
];


const BEGINNER_LESSONS: { it: string; en: string }[] = [
  { it: "come-funziona-il-forex", en: "how-forex-works" },
  { it: "coppie-di-valute-e-quotazioni", en: "currency-pairs-and-quotes" },
  { it: "pip-lotti-e-leva", en: "pips-lots-and-leverage" },
  { it: "broker-conti-e-piattaforme", en: "brokers-accounts-and-platforms" },
  { it: "tipi-di-ordine", en: "order-types" },
  { it: "leggere-i-grafici-e-le-candele", en: "reading-charts-and-candlesticks" },
  { it: "analisi-tecnica-di-base", en: "basic-technical-analysis" },
  { it: "pattern-di-candele-e-di-prezzo", en: "candlestick-and-price-patterns" },
  { it: "indicatori-tecnici", en: "technical-indicators" },
  { it: "analisi-fondamentale-e-calendario", en: "fundamental-analysis-and-calendar" },
  { it: "correlazioni-e-sessioni-di-mercato", en: "correlations-and-market-sessions" },
  { it: "gestione-del-rischio-per-principianti", en: "risk-management-for-beginners" },
  { it: "rischio-rendimento-e-aspettativa", en: "risk-reward-and-expectancy" },
  { it: "psicologia-del-trading", en: "trading-psychology" },
  { it: "il-diario-di-trading", en: "the-trading-journal" },
  { it: "costruire-una-strategia", en: "building-a-strategy" },
  { it: "backtest-e-validazione", en: "backtesting-and-validation" },
  { it: "primo-trade-in-demo-e-piano", en: "first-demo-trade-and-plan" },
];

export const COURSE_META: Record<CourseId, { slugs: { it: string; en: string }; lessons: { it: string; en: string }[] }> = {
  ict: { slugs: { it: "corso-trading-ict-smc-algo", en: "trading-course-ict-smc-algo" }, lessons: ICT_LESSONS },
  beginner: { slugs: { it: "corso-forex-principianti", en: "forex-beginner-course" }, lessons: BEGINNER_LESSONS },
};

export function courseIdFromSlug(slug: string): CourseId | undefined {
  return COURSE_IDS.find((id) => COURSE_META[id].slugs.it === slug || COURSE_META[id].slugs.en === slug);
}

// Slug di una lezione (in qualsiasi lingua) -> chiave stabile (slug italiano).
export function lessonKeyFromSlug(course: CourseId, slug: string): string {
  return COURSE_META[course].lessons.find((l) => l.it === slug || l.en === slug)?.it ?? slug;
}

export function lessonSlug(course: CourseId, key: string, locale: "it" | "en"): string {
  return COURSE_META[course].lessons.find((l) => l.it === key)?.[locale] ?? key;
}

// Slug delle lezioni, nello stesso ordine in entrambe le lingue.
// Le route interne usano gli slug italiani; gli URL inglesi vengono riscritti dal middleware.
export const COURSE_SLUGS = { it: "corso-trading-ict-smc-algo", en: "trading-course-ict-smc-algo" } as const;

export const LESSON_SLUGS: { it: string; en: string }[] = [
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

export const EN_TO_IT_LESSON: Record<string, string> = Object.fromEntries(LESSON_SLUGS.map((l) => [l.en, l.it]));
export const IT_TO_EN_LESSON: Record<string, string> = Object.fromEntries(LESSON_SLUGS.map((l) => [l.it, l.en]));

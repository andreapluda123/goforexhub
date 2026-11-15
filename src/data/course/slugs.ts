// Slug dei corsi e delle lezioni, nello stesso ordine in entrambe le lingue.
// Le route interne usano gli slug italiani; gli URL inglesi vengono riscritti dal middleware.
export type CourseId = "beginner" | "risk" | "ict" | "signals" | "gold" | "premium";
// Nell'ordine del percorso dell'accademia (sezioni I, II, III-V, VI, VII, VIII).
export const COURSE_IDS: CourseId[] = ["beginner", "risk", "ict", "signals", "gold", "premium"];

// Livello di accesso richiesto (0 = aperto a tutti; 1/2/3 = si sblocca con la sala corrispondente: vedi src/lib/rooms/access.ts).
export const COURSE_LEVEL: Record<CourseId, 0 | 1 | 2 | 3> = { beginner: 0, risk: 0, ict: 0, signals: 1, gold: 2, premium: 3 };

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

const RISK_LESSONS: { it: string; en: string }[] = [
  { it: "il-rischio-per-trade-e-la-size", en: "risk-per-trade-and-position-size" },
  { it: "drawdown-e-matematica-del-recupero", en: "drawdown-and-the-math-of-recovery" },
  { it: "serie-di-perdite-e-rischio-di-rovina", en: "losing-streaks-and-risk-of-ruin" },
  { it: "leva-margine-ed-esposizione-totale", en: "leverage-margin-and-total-exposure" },
  { it: "stop-loss-gap-e-slippage", en: "stop-loss-gaps-and-slippage" },
  { it: "uscite-parziali-e-multipli-di-r", en: "exits-partials-and-r-multiples" },
  { it: "i-bias-che-ti-costano-denaro", en: "the-biases-that-cost-you-money" },
  { it: "revenge-trading-fomo-e-overtrading", en: "revenge-trading-fomo-and-overtrading" },
  { it: "routine-limiti-e-regole-di-disciplina", en: "routines-limits-and-discipline-rules" },
  { it: "il-diario-avanzato-e-la-revisione-settimanale", en: "the-advanced-journal-and-weekly-review" },
];

const SIGNALS_LESSONS: { it: string; en: string }[] = [
  { it: "anatomia-di-un-segnale", en: "anatomy-of-a-signal" },
  { it: "prima-di-entrare-la-checklist", en: "before-you-enter-the-checklist" },
  { it: "calcolare-il-lotto-di-un-segnale", en: "sizing-a-signal" },
  { it: "entrare-limit-market-e-zone", en: "entering-limit-market-and-zones" },
  { it: "take-profit-multipli-e-break-even", en: "multiple-take-profits-and-breakeven" },
  { it: "leggere-gli-aggiornamenti", en: "reading-the-updates" },
  { it: "arrivare-in-ritardo-e-piu-segnali", en: "arriving-late-and-multiple-signals" },
  { it: "verificare-i-risultati-con-onesta", en: "checking-results-honestly" },
];

const GOLD_LESSONS: { it: string; en: string }[] = [
  { it: "cos-e-xauusd-e-come-si-calcola", en: "what-xauusd-is-and-how-to-size-it" },
  { it: "cosa-muove-l-oro", en: "what-moves-gold" },
  { it: "sessioni-e-orari-dell-oro", en: "gold-sessions-and-hours" },
  { it: "le-notizie-che-spostano-l-oro", en: "the-news-that-move-gold" },
  { it: "volatilita-e-atr-sull-oro", en: "gold-volatility-and-atr" },
  { it: "spread-slippage-e-gap-sull-oro", en: "gold-spread-slippage-and-gaps" },
  { it: "gli-errori-tipici-sull-oro", en: "typical-gold-mistakes" },
  { it: "scalping-sull-oro", en: "gold-scalping" },
  { it: "il-tuo-piano-per-l-oro", en: "your-gold-plan" },
];

const PREMIUM_LESSONS: { it: string; en: string }[] = [
  { it: "come-usare-la-zona-premium", en: "how-to-use-the-premium-zone" },
  { it: "il-protocollo-di-revisione-di-un-trade", en: "the-trade-review-protocol" },
  { it: "playbook-trend-giornaliero", en: "playbook-clean-daily-trend" },
  { it: "playbook-range-e-falsi-breakout", en: "playbook-range-and-false-breakouts" },
  { it: "playbook-giornata-di-news", en: "playbook-news-day" },
  { it: "playbook-apertura-di-londra", en: "playbook-london-open" },
  { it: "playbook-apertura-di-new-york", en: "playbook-new-york-open" },
  { it: "playbook-dopo-una-serie-di-perdite", en: "playbook-after-a-losing-streak" },
  { it: "playbook-dopo-una-grande-vincita", en: "playbook-after-a-big-win" },
  { it: "esercizi-sul-grafico-struttura-e-liquidita", en: "chart-exercises-structure-and-liquidity" },
  { it: "esercizi-sul-grafico-pianificare-il-trade", en: "chart-exercises-planning-the-trade" },
  { it: "il-piano-trimestrale-e-la-revisione-mensile", en: "quarterly-plan-and-monthly-review" },
];

export const COURSE_META: Record<CourseId, { slugs: { it: string; en: string }; lessons: { it: string; en: string }[] }> = {
  ict: { slugs: { it: "corso-trading-ict-smc-algo", en: "trading-course-ict-smc-algo" }, lessons: ICT_LESSONS },
  beginner: { slugs: { it: "corso-forex-principianti", en: "forex-beginner-course" }, lessons: BEGINNER_LESSONS },
  risk: { slugs: { it: "corso-rischio-e-psicologia", en: "risk-and-psychology-course" }, lessons: RISK_LESSONS },
  signals: { slugs: { it: "corso-come-seguire-i-segnali", en: "how-to-follow-signals-course" }, lessons: SIGNALS_LESSONS },
  gold: { slugs: { it: "corso-oro-in-profondita", en: "gold-in-depth-course" }, lessons: GOLD_LESSONS },
  premium: { slugs: { it: "corso-zona-premium", en: "premium-zone-course" }, lessons: PREMIUM_LESSONS },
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

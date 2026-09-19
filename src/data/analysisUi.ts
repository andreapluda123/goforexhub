import type { Locale } from "@/i18n/config";
import type { Bias } from "@/lib/articles/types";

export const ANALYSIS_UI: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    breadcrumb: string;
    empty: string;
    takeaways: string;
    impact: string;
    watch: string;
    scenarios: string;
    glossary: string;
    learn: string;
    learnFundamentals: string;
    learnRisk: string;
    learnCourse: string;
    reading: string;
    source: string;
    readSource: string;
    researchSources: string;
    published: string;
    aiNote: string;
    disclaimer: string;
    ctaTitle: string;
    ctaText: string;
    ctaCalendar: string;
    ctaTools: string;
    ctaTelegram: string;
    latest: string;
    all: string;
    bias: Record<Bias, string>;
  }
> = {
  it: {
    title: "Analisi di mercato: come le notizie muovono valute, oro e indici",
    subtitle: "Ogni giorno le notizie macroeconomiche e geopolitiche più importanti, spiegate in termini di impatto possibile su forex, oro, petrolio e indici.",
    breadcrumb: "Analisi",
    empty: "Le prime analisi arriveranno a breve.",
    takeaways: "In sintesi",
    impact: "Impatto possibile sugli asset",
    watch: "Cosa monitorare",
    scenarios: "Scenari possibili",
    glossary: "Termini spiegati",
    learn: "Per capire meglio",
    learnFundamentals: "Analisi fondamentale e calendario economico (lezione del corso)",
    learnRisk: "Gestione del rischio: come dimensionare una posizione",
    learnCourse: "Corso completo di forex per principianti",
    reading: "di lettura",
    source: "Fonte della notizia",
    readSource: "Leggi la notizia originale",
    researchSources: "Fonti consultate nella ricerca",
    published: "Pubblicato il",
    aiNote: "Analisi redatta da un agente di intelligenza artificiale che ricerca fonti pubbliche online e ne verifica i fatti prima della pubblicazione. Gli scenari sono ipotesi, non previsioni.",
    disclaimer: "Contenuto informativo ed educativo, non è consulenza finanziaria né un invito a operare. Il trading comporta rischi.",
    ctaTitle: "Vuoi seguire il mercato in tempo reale?",
    ctaText: "Consulta il calendario economico, i calcolatori di rischio o la sala segnali gratuita su Telegram.",
    ctaCalendar: "Calendario economico",
    ctaTools: "Calcolatori",
    ctaTelegram: "Sala Segnali Telegram",
    latest: "Ultime analisi",
    all: "Tutte le analisi",
    bias: { bullish: "Rialzista", bearish: "Ribassista", mixed: "Misto", neutral: "Neutrale" },
  },
  en: {
    title: "Market analysis: how the news moves currencies, gold and indices",
    subtitle: "Every day the most important macroeconomic and geopolitical news, explained in terms of possible impact on forex, gold, oil and indices.",
    breadcrumb: "Analysis",
    empty: "The first analyses are coming soon.",
    takeaways: "Key takeaways",
    impact: "Possible impact on assets",
    watch: "What to watch",
    scenarios: "Possible scenarios",
    glossary: "Terms explained",
    learn: "To understand more",
    learnFundamentals: "Fundamental analysis and the economic calendar (course lesson)",
    learnRisk: "Risk management: how to size a position",
    learnCourse: "Complete forex beginner course",
    reading: "read",
    source: "News source",
    readSource: "Read the original story",
    researchSources: "Sources consulted in the research",
    published: "Published",
    aiNote: "Analysis written by an artificial-intelligence agent that researches public sources online and fact-checks them before publication. Scenarios are hypotheses, not forecasts.",
    disclaimer: "Informational and educational content, not financial advice or an invitation to trade. Trading involves risk.",
    ctaTitle: "Want to follow the market in real time?",
    ctaText: "Check the economic calendar, the risk calculators or the free Telegram signals room.",
    ctaCalendar: "Economic calendar",
    ctaTools: "Calculators",
    ctaTelegram: "Telegram Signals Room",
    latest: "Latest analysis",
    all: "All analysis",
    bias: { bullish: "Bullish", bearish: "Bearish", mixed: "Mixed", neutral: "Neutral" },
  },
};

export const BIAS_CLASS: Record<Bias, string> = {
  bullish: "bg-emerald-500/15 text-emerald-500",
  bearish: "bg-red-500/15 text-red-500",
  mixed: "bg-amber-500/15 text-amber-500",
  neutral: "bg-slate-500/15 text-muted",
};

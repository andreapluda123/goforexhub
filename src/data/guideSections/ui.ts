import type { Locale } from "@/i18n/config";
import type { HubKey } from "../guideSlugs";

export const HUB_TEXT: Record<HubKey, Record<Locale, { title: string; desc: string; intro: string }>> = {
  glossary: {
    it: {
      title: "Glossario forex: tutti i termini del trading spiegati",
      desc: "Glossario forex A-Z con definizione, esempio pratico e collegamenti ai corsi: pip, lotto, leva, spread, order block, liquidità e molto altro.",
      intro: "Ogni termine ha la sua pagina con definizione, spiegazione ed esempio numerico. Clicca per approfondire.",
    },
    en: {
      title: "Forex glossary: every trading term explained",
      desc: "A-Z forex glossary with definition, practical example and links to the courses: pip, lot, leverage, spread, order block, liquidity and more.",
      intro: "Every term has its own page with a definition, an explanation and a numeric example. Click to learn more.",
    },
  },
  events: {
    it: {
      title: "Eventi economici che muovono i mercati: guida completa",
      desc: "NFP, CPI, decisioni di Fed, BCE, BoE e BoJ, PIL, PMI: cosa sono, quando escono e come reagiscono dollaro, oro e indici.",
      intro: "Gli annunci macroeconomici sono i momenti più volatili della settimana. Qui trovi cosa sono e come comportarti; gli orari esatti e le previsioni sono nel calendario economico.",
    },
    en: {
      title: "Economic events that move the markets: a complete guide",
      desc: "NFP, CPI, Fed, ECB, BoE and BoJ decisions, GDP, PMI: what they are, when they come out and how the dollar, gold and indices react.",
      intro: "Macroeconomic announcements are the most volatile moments of the week. Here you'll find what they are and how to behave; exact times and forecasts are in the economic calendar.",
    },
  },
  instruments: {
    it: {
      title: "Coppie di valute e oro: guida agli strumenti più scambiati",
      desc: "EUR/USD, GBP/USD, USD/JPY, XAU/USD e le altre principali: cosa le muove, orari migliori, costi, valore del pip e correlazioni.",
      intro: "Ogni strumento ha caratteristiche diverse: volatilità, orari migliori, costi e fattori che lo muovono. Scegli quello che vuoi conoscere.",
    },
    en: {
      title: "Currency pairs and gold: a guide to the most traded instruments",
      desc: "EUR/USD, GBP/USD, USD/JPY, XAU/USD and the other main ones: what moves them, best hours, costs, pip value and correlations.",
      intro: "Each instrument has different characteristics: volatility, best hours, costs and drivers. Pick the one you want to know about.",
    },
  },
};

export const ITEM_UI = {
  it: {
    back: { glossary: "Tutto il glossario", events: "Tutti gli eventi economici", instruments: "Tutte le coppie e strumenti" },
    definition: "Definizione",
    why: "Perché è importante",
    example: "Esempio pratico",
    faq: "Domande frequenti",
    related: "Voci correlate",
    learnTitle: "Approfondisci",
    learnLesson: "Lezione del corso",
    learnTool: "Strumento gratuito",
    learnEvent: "Vedi anche l'evento",
    liveChart: "Grafico in tempo reale",
    chartCredit: "Grafico fornito da TradingView.",
    calendarCta: "Orari e previsioni nel calendario economico",
    calendarText: "Consulta il calendario per l'orario esatto, la previsione e il dato effettivo appena pubblicato.",
    calendarBtn: "Apri il calendario",
    smcTitle: "Vuoi un'analisi tecnica sull'oro?",
    smcText: "Prova il generatore di analisi SMC su XAU/USD H1: livelli, zone e piano di trade con regole oggettive.",
    smcBtn: "Vai al generatore",
    letter: "Vai alla lettera",
    updated: "Aggiornato il",
    disclaimer: "Contenuto educativo, non è consulenza finanziaria. Il trading comporta rischi.",
    terms: "termini",
  },
  en: {
    back: { glossary: "Full glossary", events: "All economic events", instruments: "All pairs and instruments" },
    definition: "Definition",
    why: "Why it matters",
    example: "Practical example",
    faq: "Frequently asked questions",
    related: "Related entries",
    learnTitle: "Learn more",
    learnLesson: "Course lesson",
    learnTool: "Free tool",
    learnEvent: "See also the event",
    liveChart: "Live chart",
    chartCredit: "Chart provided by TradingView.",
    calendarCta: "Times and forecasts in the economic calendar",
    calendarText: "Check the calendar for the exact time, the forecast and the actual figure as soon as it is published.",
    calendarBtn: "Open the calendar",
    smcTitle: "Want a technical analysis on gold?",
    smcText: "Try the SMC analysis generator on XAU/USD H1: levels, zones and a trade plan with objective rules.",
    smcBtn: "Go to the generator",
    letter: "Jump to letter",
    updated: "Updated",
    disclaimer: "Educational content, not financial advice. Trading involves risk.",
    terms: "terms",
  },
} as const;

export const SECTIONS_UPDATED = "2026-09-20";

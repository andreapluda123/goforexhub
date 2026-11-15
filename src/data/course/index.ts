import type { CourseModule, Lesson } from "./types";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { modules as advancedIt } from "./advanced/it";
import { modules as advancedEn } from "./advanced/en";
import { modules as beginnerIt } from "./beginner/it";
import { modules as beginnerEn } from "./beginner/en";
import { modules as riskIt } from "./risk/it";
import { modules as riskEn } from "./risk/en";
import { modules as signalsIt } from "./signals/it";
import { modules as signalsEn } from "./signals/en";
import { modules as goldIt } from "./gold/it";
import { modules as goldEn } from "./gold/en";
import { modules as premiumIt } from "./premium/it";
import { modules as premiumEn } from "./premium/en";
import { COURSE_META, COURSE_IDS, COURSE_LEVEL, lessonSlug, type CourseId } from "./slugs";

export { COURSE_IDS, COURSE_LEVEL };
export type { CourseId };
export const COURSE_UPDATED = "2026-11-15";

export interface CourseText {
  title: string;
  description: string;
  badge: string;
  homeLink: string;
  courseName: string;
}

export const COURSE_TEXT: Record<CourseId, Record<Locale, CourseText>> = {
  ict: {
    it: {
      title: "Corso completo di trading: struttura di mercato, ICT, SMC e trading algoritmico",
      description:
        "Una formazione avanzata gratuita in 23 lezioni approfondite: struttura di mercato, liquidità, order block, fair value gap, killzone e Power of 3, un modello operativo con regole sì/no, gestione, backtest con statistiche e margini di errore, una lezione critica sulle prove reali di ICT/SMC e trading algoritmico in Python con codice completo.",
      badge: "CORSO AVANZATO GRATUITO",
      homeLink: "Corso avanzato: struttura di mercato, ICT, SMC e trading algoritmico (23 lezioni)",
      courseName: "Corso completo di trading",
    },
    en: {
      title: "Complete trading course: market structure, ICT, SMC and algorithmic trading",
      description:
        "A free, in-depth 23-lesson advanced training: market structure, liquidity, order blocks, fair value gaps, killzones and Power of 3, a trading model with yes/no rules, management, backtesting with statistics and error margins, a critical lesson on the real evidence behind ICT/SMC, and algorithmic trading in Python with complete code.",
      badge: "FREE ADVANCED COURSE",
      homeLink: "Advanced course: market structure, ICT, SMC and algorithmic trading (23 lessons)",
      courseName: "Complete trading course",
    },
  },
  beginner: {
    it: {
      title: "Corso di forex per principianti: da zero al primo trade in demo",
      description:
        "Una vera formazione gratuita in 18 lezioni approfondite: come funziona il forex, pip, lotti e leva, broker e ordini, grafici, pattern e indicatori, analisi fondamentale, gestione del rischio, psicologia, diario, strategia, backtest e piano di trading. Con esempi numerici, grafici reali TradingView e quiz.",
      badge: "CORSO GRATUITO PER PRINCIPIANTI",
      homeLink: "Corso forex per principianti: 18 lezioni approfondite, dai concetti base al piano di trading",
      courseName: "Corso di forex per principianti",
    },
    en: {
      title: "Forex course for beginners: from zero to your first demo trade",
      description:
        "A complete, free 18-lesson training: how forex works, pips, lots and leverage, brokers and orders, charts, patterns and indicators, fundamental analysis, risk management, psychology, journaling, strategy, backtesting and your trading plan. With worked numbers, real TradingView charts and quizzes.",
      badge: "FREE BEGINNER COURSE",
      homeLink: "Forex beginner course: 18 in-depth lessons, from the basics to a trading plan",
      courseName: "Forex course for beginners",
    },
  },
  risk: {
    it: {
      title: "Rischio e psicologia del trading: il corso che decide se sopravvivi",
      description:
        "Dieci lezioni gratuite per gestire il rischio come si deve: size e rischio per trade, drawdown e matematica del recupero, serie di perdite e rischio di rovina, leva e margine, stop, gap e slippage, multipli di R. Poi la parte mentale: bias cognitivi, revenge trading, FOMO, routine e limiti, diario avanzato. Con esempi numerici e quiz.",
      badge: "CORSO GRATUITO",
      homeLink: "Rischio e psicologia: 10 lezioni su size, drawdown, bias e disciplina",
      courseName: "Corso di rischio e psicologia",
    },
    en: {
      title: "Risk and psychology in trading: the course that decides whether you last",
      description:
        "Ten free lessons on managing risk properly: position size and risk per trade, drawdown and the maths of recovery, losing streaks and risk of ruin, leverage and margin, stops, gaps and slippage, R-multiples. Then the mental side: cognitive biases, revenge trading, FOMO, routines and limits, the advanced journal. With worked numbers and quizzes.",
      badge: "FREE COURSE",
      homeLink: "Risk and psychology: 10 lessons on sizing, drawdown, biases and discipline",
      courseName: "Risk and psychology course",
    },
  },
  signals: {
    it: {
      title: "Come seguire i segnali delle sale: dal messaggio all'operazione, passo per passo",
      description:
        "Il manuale d'uso delle sale segnali: anatomia di un segnale, la checklist prima di entrare, il calcolo del lotto, ordini limit e a mercato, take profit multipli e break even, come leggere gli aggiornamenti, ritardi e segnali multipli, verifica onesta dei risultati.",
      badge: "RISERVATO ALLE SALE · LIVELLO 1",
      homeLink: "Come seguire i segnali: 8 lezioni, dal messaggio all'operazione",
      courseName: "Come seguire i segnali",
    },
    en: {
      title: "How to follow the room signals: from message to trade, step by step",
      description:
        "The signal rooms' user manual: the anatomy of a signal, the checklist before you enter, sizing the lot, limit and market orders, multiple take profits and breakeven, reading the updates, arriving late and multiple signals, checking your results honestly.",
      badge: "SIGNAL ROOMS ONLY · LEVEL 1",
      homeLink: "How to follow signals: 8 lessons, from message to trade",
      courseName: "How to follow signals",
    },
  },
  gold: {
    it: {
      title: "L'oro in profondità: come si muove XAUUSD e come operarlo con metodo",
      description:
        "Cos'è XAUUSD e come si calcola, cosa muove l'oro, sessioni e orari, le notizie che lo spostano, volatilità e ATR, spread, slippage e gap, gli errori tipici, lo scalping sull'oro e un piano di trading per l'oro.",
      badge: "RISERVATO ALLE SALE · LIVELLO 2",
      homeLink: "L'oro in profondità: 9 lezioni su XAUUSD",
      courseName: "L'oro in profondità",
    },
    en: {
      title: "Gold in depth: how XAUUSD moves and how to trade it with a method",
      description:
        "What XAUUSD is and how to size it, what moves gold, sessions and hours, the news that shifts it, volatility and ATR, spread, slippage and gaps, the typical mistakes, gold scalping and a trading plan for gold.",
      badge: "SIGNAL ROOMS ONLY · LEVEL 2",
      homeLink: "Gold in depth: 9 lessons on XAUUSD",
      courseName: "Gold in depth",
    },
  },
  premium: {
    it: {
      title: "Zona premium: playbook per scenario, esercizi sul grafico e revisione dei trade",
      description:
        "Il metodo di revisione di un trade, nove playbook per scenario (trend, range, news, aperture di Londra e New York, dopo una serie di perdite, dopo una grande vincita), esercizi sul grafico e il piano trimestrale con la revisione mensile.",
      badge: "RISERVATO ALLE SALE · LIVELLO 3",
      homeLink: "Zona premium: 12 lezioni tra playbook, esercizi e revisioni",
      courseName: "Zona premium",
    },
    en: {
      title: "Premium zone: scenario playbooks, chart exercises and trade reviews",
      description:
        "The trade-review method, nine scenario playbooks (trend, range, news, London and New York opens, after a losing streak, after a big win), chart exercises and the quarterly plan with the monthly review.",
      badge: "SIGNAL ROOMS ONLY · LEVEL 3",
      homeLink: "Premium zone: 12 lessons of playbooks, exercises and reviews",
      courseName: "Premium zone",
    },
  },
};

export const COURSE_UI = {
  it: {
    lessons: "lezioni",
    modules: "moduli",
    readingHours: "ore di lettura circa",
    updated: "aggiornato il",
    howTitle: "Come si usa questo corso",
    how: "Ogni lezione finisce con un esercizio pratico: fallo prima di passare alla successiva. Contenuto educativo, non consulenza finanziaria.",
    guides: "Guide",
    course: "Corso",
    lesson: "Lezione",
    of: "di",
    prev: "Precedente",
    next: "Successiva",
    min: "min",
    ctaTitle: "Hai una domanda o vuoi condividere il tuo esercizio?",
    ctaText: "Scrivi nella community, oppure entra nella sala segnali gratuita su Telegram.",
    ctaCommunity: "Vai alla Community",
    ctaTelegram: "Sala Segnali Telegram",
    disclaimer: "Contenuto educativo, non è consulenza finanziaria. Il trading comporta rischi.",
    ictNote: "ICT è un termine riferito ai materiali di Michael Huddleston: questo corso è indipendente e non affiliato.",
    ictHow: "I concetti ICT e SMC sono presentati come ipotesi da verificare, non come metodi garantiti: il modulo 4 ti insegna a misurare se funzionano davvero.",
    otherCourse: "Altro corso",
    lessonSuffix: "Corso di trading",
    inThisLesson: "In questa lezione",
    lockedTitle: "Corso riservato a chi ha sbloccato le sale",
    lockedLead: "Le lezioni di questo corso si aprono con l'accesso alle sale segnali.",
    unlockCta: "Come sbloccare",
    loginCta: "Accedi",
  },
  en: {
    lessons: "lessons",
    modules: "modules",
    readingHours: "hours of reading, approx.",
    updated: "updated",
    howTitle: "How to use this course",
    how: "Every lesson ends with a practical exercise: do it before moving to the next. Educational content, not financial advice.",
    guides: "Guides",
    course: "Course",
    lesson: "Lesson",
    of: "of",
    prev: "Previous",
    next: "Next",
    min: "min",
    ctaTitle: "Have a question or want to share your exercise?",
    ctaText: "Post in the community, or join the free signals room on Telegram.",
    ctaCommunity: "Go to the Community",
    ctaTelegram: "Telegram Signals Room",
    disclaimer: "Educational content, not financial advice. Trading involves risk.",
    ictNote: "ICT is a term referring to the materials of Michael Huddleston: this course is independent and not affiliated.",
    ictHow: "ICT and SMC concepts are presented as hypotheses to verify, not guaranteed methods: module 4 teaches you to measure whether they really work.",
    otherCourse: "Another course",
    lessonSuffix: "Trading course",
    inThisLesson: "In this lesson",
    lockedTitle: "A course for members who have unlocked the rooms",
    lockedLead: "The lessons in this course open with access to the signal rooms.",
    unlockCta: "How to unlock",
    loginCta: "Log in",
  },
} as const;

const MODULES_BY_COURSE: Record<CourseId, Record<Locale, CourseModule[]>> = {
  ict: { it: advancedIt, en: advancedEn },
  beginner: { it: beginnerIt, en: beginnerEn },
  risk: { it: riskIt, en: riskEn },
  signals: { it: signalsIt, en: signalsEn },
  gold: { it: goldIt, en: goldEn },
  premium: { it: premiumIt, en: premiumEn },
};

export function getModules(course: CourseId, locale: Locale): CourseModule[] {
  return MODULES_BY_COURSE[course][locale];
}

export type FlatLesson = Lesson & { moduleIndex: number; key: string };

// `key` = slug italiano (chiave stabile della lezione, uguale in entrambe le lingue).
export function getLessons(course: CourseId, locale: Locale): FlatLesson[] {
  const keys = COURSE_META[course].lessons.map((l) => l.it);
  let i = 0;
  return getModules(course, locale).flatMap((m, moduleIndex) =>
    m.lessons.map((l) => ({ ...l, moduleIndex, key: keys[i++] }))
  );
}

// Solo le lezioni che hanno davvero un contenuto (la lista degli slug può essere più lunga durante i lavori).
export function lessonKeys(course: CourseId) {
  const n = getModules(course, "it").reduce((c, m) => c + m.lessons.length, 0);
  return COURSE_META[course].lessons.slice(0, n).map((l) => l.it);
}

export function courseTotalMinutes(course: CourseId, locale: Locale) {
  return getLessons(course, locale).reduce((n, l) => n + l.minutes, 0);
}

export function findLesson(course: CourseId, key: string, locale: Locale) {
  const all = getLessons(course, locale);
  const idx = all.findIndex((l) => l.key === key);
  if (idx === -1) return null;
  return { lesson: all[idx], prev: all[idx - 1] ?? null, next: all[idx + 1] ?? null, index: idx, total: all.length };
}

export function coursePath(course: CourseId, locale: Locale, key?: string) {
  const base = `/${COURSE_META[course].slugs[locale]}`;
  if (!key) return path("guide", locale, base);
  return path("guide", locale, `${base}/${lessonSlug(course, key, locale)}`);
}

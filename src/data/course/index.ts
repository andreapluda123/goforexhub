import type { CourseModule, Lesson } from "./types";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { module1 } from "./module1";
import { module2 } from "./module2";
import { module3 } from "./module3";
import { module4 } from "./module4";
import { module5 } from "./module5";
import { module1 as en1 } from "./en/module1";
import { module2 as en2 } from "./en/module2";
import { module3 as en3 } from "./en/module3";
import { module4 as en4 } from "./en/module4";
import { module5 as en5 } from "./en/module5";
import { modules as beginnerIt } from "./beginner/it";
import { modules as beginnerEn } from "./beginner/en";
import { COURSE_META, COURSE_IDS, lessonSlug, type CourseId } from "./slugs";

export { COURSE_IDS };
export type { CourseId };
export const COURSE_UPDATED = "2026-09-19";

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
        "Corso gratuito in 23 lezioni: dalla struttura di mercato a liquidità, order block e fair value gap, dal modello operativo al backtest, fino al trading algoritmico in Python. Con esercizi e una lezione critica sulle prove reali di ICT e SMC.",
      badge: "CORSO AVANZATO GRATUITO",
      homeLink: "Corso avanzato: struttura di mercato, ICT, SMC e trading algoritmico (23 lezioni)",
      courseName: "Corso completo di trading",
    },
    en: {
      title: "Complete trading course: market structure, ICT, SMC and algorithmic trading",
      description:
        "A free 23-lesson course: from market structure to liquidity, order blocks and fair value gaps, from a trading model to backtesting, all the way to algorithmic trading in Python. With exercises and a critical lesson on the real evidence behind ICT and SMC.",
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
  },
} as const;

const MODULES_BY_COURSE: Record<CourseId, Record<Locale, CourseModule[]>> = {
  ict: { it: [module1, module2, module3, module4, module5], en: [en1, en2, en3, en4, en5] },
  beginner: { it: beginnerIt, en: beginnerEn },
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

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
import { COURSE_SLUGS, LESSON_SLUGS } from "./slugs";

export { COURSE_SLUGS };
// Slug interno (cartella della route) = slug italiano.
export const COURSE_SLUG = COURSE_SLUGS.it;
export const COURSE_UPDATED = "2026-09-19";

const MODULES_BY_LOCALE: Record<Locale, CourseModule[]> = {
  it: [module1, module2, module3, module4, module5],
  en: [en1, en2, en3, en4, en5],
};

export const COURSE_TEXT = {
  it: {
    title: "Corso completo di trading: struttura di mercato, ICT, SMC e trading algoritmico",
    description:
      "Corso gratuito in 23 lezioni: dalla struttura di mercato a liquidità, order block e fair value gap, dal modello operativo al backtest, fino al trading algoritmico in Python. Con esercizi e una lezione critica sulle prove reali di ICT e SMC.",
    badge: "CORSO GRATUITO",
    lessons: "lezioni",
    modules: "moduli",
    readingHours: "ore di lettura circa",
    updated: "aggiornato il",
    howTitle: "Come si usa questo corso",
    how: "Ogni lezione finisce con un esercizio pratico: fallo sul grafico prima di passare alla successiva. I concetti ICT e SMC sono presentati come ipotesi da verificare, non come metodi garantiti: il modulo 4 ti insegna a misurare se funzionano davvero. Contenuto educativo, non consulenza finanziaria.",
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
    disclaimer:
      "Contenuto educativo, non è consulenza finanziaria. Il trading comporta rischi. ICT è un termine riferito ai materiali di Michael Huddleston: questo corso è indipendente e non affiliato.",
    homeLink: "Corso gratuito: struttura di mercato, ICT, SMC e trading algoritmico (23 lezioni)",
    lessonTitleSuffix: "Corso di trading",
    courseName: "Corso completo di trading",
  },
  en: {
    title: "Complete trading course: market structure, ICT, SMC and algorithmic trading",
    description:
      "A free 23-lesson course: from market structure to liquidity, order blocks and fair value gaps, from a trading model to backtesting, all the way to algorithmic trading in Python. With exercises and a critical lesson on the real evidence behind ICT and SMC.",
    badge: "FREE COURSE",
    lessons: "lessons",
    modules: "modules",
    readingHours: "hours of reading, approx.",
    updated: "updated",
    howTitle: "How to use this course",
    how: "Every lesson ends with a practical exercise: do it on the chart before moving to the next. ICT and SMC concepts are presented as hypotheses to verify, not guaranteed methods: module 4 teaches you to measure whether they really work. Educational content, not financial advice.",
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
    disclaimer:
      "Educational content, not financial advice. Trading involves risk. ICT is a term referring to the materials of Michael Huddleston: this course is independent and not affiliated.",
    homeLink: "Free course: market structure, ICT, SMC and algorithmic trading (23 lessons)",
    lessonTitleSuffix: "Trading course",
    courseName: "Complete trading course",
  },
} as const;

export function getModules(locale: Locale): CourseModule[] {
  return MODULES_BY_LOCALE[locale];
}

export type FlatLesson = Lesson & { moduleIndex: number; key: string };

// `key` = slug italiano (chiave stabile della lezione, uguale in entrambe le lingue).
export function getLessons(locale: Locale): FlatLesson[] {
  const keys = LESSON_SLUGS.map((l) => l.it);
  let i = 0;
  return getModules(locale).flatMap((m, moduleIndex) =>
    m.lessons.map((l) => ({ ...l, moduleIndex, key: keys[i++] }))
  );
}

export function courseTotalMinutes(locale: Locale) {
  return getLessons(locale).reduce((n, l) => n + l.minutes, 0);
}

export function findLesson(key: string, locale: Locale) {
  const all = getLessons(locale);
  const idx = all.findIndex((l) => l.key === key);
  if (idx === -1) return null;
  return { lesson: all[idx], prev: all[idx - 1] ?? null, next: all[idx + 1] ?? null, index: idx, total: all.length };
}

export function coursePath(locale: Locale, key?: string) {
  const base = `/${COURSE_SLUGS[locale]}`;
  if (!key) return path("guide", locale, base);
  const slug = locale === "it" ? key : LESSON_SLUGS.find((l) => l.it === key)?.en ?? key;
  return path("guide", locale, `${base}/${slug}`);
}

export const LESSON_KEYS = LESSON_SLUGS.map((l) => l.it);

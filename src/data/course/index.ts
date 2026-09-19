import type { CourseModule, Lesson } from "./types";
import { module1 } from "./module1";
import { module2 } from "./module2";
import { module3 } from "./module3";
import { module4 } from "./module4";
import { module5 } from "./module5";

export const COURSE_SLUG = "corso-trading-ict-smc-algo";
export const COURSE_TITLE = "Corso completo di trading: struttura di mercato, ICT, SMC e trading algoritmico";
export const COURSE_DESCRIPTION =
  "Corso gratuito in 23 lezioni: dalla struttura di mercato a liquidità, order block e fair value gap, dal modello operativo al backtest, fino al trading algoritmico in Python. Con esercizi e una lezione critica sulle prove reali di ICT e SMC.";
export const COURSE_UPDATED = "2026-09-19";

export const MODULES: CourseModule[] = [module1, module2, module3, module4, module5];

export const LESSONS: (Lesson & { moduleIndex: number })[] = MODULES.flatMap((m, moduleIndex) =>
  m.lessons.map((l) => ({ ...l, moduleIndex }))
);

export function findLesson(slug: string) {
  const idx = LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) return null;
  return { lesson: LESSONS[idx], prev: LESSONS[idx - 1] ?? null, next: LESSONS[idx + 1] ?? null, index: idx };
}

export const TOTAL_MINUTES = LESSONS.reduce((n, l) => n + l.minutes, 0);

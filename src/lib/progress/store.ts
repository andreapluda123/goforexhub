import { COURSE_IDS, COURSE_TEXT, findLesson, getLessons, lessonKeys, type CourseId } from "@/data/course";
import { parseBody } from "@/lib/course/parse";
import type { Locale } from "@/i18n/config";

export const PASS_RATIO = 0.75;

export interface LessonResult {
  s: number; // risposte corrette (miglior risultato)
  t: number; // domande totali
  at: string; // data ISO (yyyy-mm-dd) del primo superamento
}

export type ProgressMap = Partial<Record<CourseId, Record<string, LessonResult>>>;

export interface Meta {
  progress?: ProgressMap;
  certs?: Partial<Record<CourseId, string>>;
  [k: string]: unknown;
}

export function isCourse(x: unknown): x is CourseId {
  return typeof x === "string" && (COURSE_IDS as string[]).includes(x);
}

export function summarize(meta: Meta | undefined, course: CourseId) {
  const done = Object.keys(meta?.progress?.[course] ?? {}).filter((k) => lessonKeys(course).includes(k));
  const total = lessonKeys(course).length;
  return { done, count: done.length, total, complete: done.length >= total, certDate: meta?.certs?.[course] ?? null };
}

// Corregge le risposte sul server, usando il quiz vero della lezione: il client non decide l'esito.
export function scoreQuiz(course: CourseId, lessonKey: string, locale: Locale, answers: unknown): { score: number; total: number; passed: boolean } | null {
  const found = findLesson(course, lessonKey, locale);
  if (!found?.lesson.body) return null;
  const quiz = parseBody(found.lesson.body).quiz;
  if (!quiz.length || !Array.isArray(answers) || answers.length !== quiz.length) return null;
  const score = quiz.filter((q, i) => answers[i] === q.answer).length;
  return { score, total: quiz.length, passed: score / quiz.length >= PASS_RATIO };
}

export function courseHours(course: CourseId, locale: Locale) {
  return Math.max(1, Math.round(getLessons(course, locale).reduce((n, l) => n + l.minutes, 0) / 60));
}

export function courseTitle(course: CourseId, locale: Locale) {
  return COURSE_TEXT[course][locale].courseName;
}

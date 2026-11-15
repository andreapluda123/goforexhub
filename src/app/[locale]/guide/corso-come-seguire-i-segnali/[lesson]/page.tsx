import type { Metadata } from "next";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { LessonView, lessonMetadata } from "@/components/course/CoursePages";
import LockedLesson from "@/components/course/LockedLesson";
import { COURSE_LEVEL } from "@/data/course";
import { getViewer } from "@/lib/rooms/viewer";

const COURSE = "signals";
type Params = Promise<{ locale: string; lesson: string }>;

// Corso riservato: le pagine non sono pre-generate, si calcolano a ogni richiesta in base a chi guarda (il testo non viene mai inviato a chi non ha il livello).
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, lesson } = await params;
  return lessonMetadata(COURSE, isLocale(locale) ? locale : DEFAULT_LOCALE, lesson);
}

export default async function Page({ params }: { params: Params }) {
  const { locale: raw, lesson } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const viewer = await getViewer();
  if (viewer.level < COURSE_LEVEL[COURSE]) return <LockedLesson course={COURSE} locale={locale} lessonKey={lesson} signedIn={viewer.signedIn} />;
  return <LessonView course={COURSE} locale={locale} lessonKey={lesson} />;
}

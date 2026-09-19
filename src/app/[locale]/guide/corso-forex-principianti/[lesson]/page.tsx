import type { Metadata } from "next";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { LessonView, lessonMetadata, lessonStaticParams } from "@/components/course/CoursePages";

const COURSE = "beginner";
type Params = Promise<{ locale: string; lesson: string }>;

export function generateStaticParams() {
  return lessonStaticParams(COURSE);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, lesson } = await params;
  return lessonMetadata(COURSE, isLocale(locale) ? locale : DEFAULT_LOCALE, lesson);
}

export default async function Page({ params }: { params: Params }) {
  const { locale, lesson } = await params;
  return <LessonView course={COURSE} locale={isLocale(locale) ? locale : DEFAULT_LOCALE} lessonKey={lesson} />;
}

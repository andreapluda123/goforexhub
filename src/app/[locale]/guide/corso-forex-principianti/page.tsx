import type { Metadata } from "next";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { CourseLanding, courseMetadata } from "@/components/course/CoursePages";

const COURSE = "beginner";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return courseMetadata(COURSE, isLocale(locale) ? locale : DEFAULT_LOCALE);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <CourseLanding course={COURSE} locale={isLocale(locale) ? locale : DEFAULT_LOCALE} />;
}

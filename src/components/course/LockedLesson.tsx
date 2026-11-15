import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_LEVEL, COURSE_TEXT, COURSE_UI, coursePath, findLesson, type CourseId } from "@/data/course";
import { LEVELS, euro } from "@/lib/rooms/access";

// Lezione di un corso riservato alle sale: chi non ha il livello richiesto vede titolo e sintesi, non il testo.
export default function LockedLesson({ course, locale, lessonKey, signedIn }: { course: CourseId; locale: Locale; lessonKey: string; signedIn: boolean }) {
  const ui = COURSE_UI[locale];
  const t = COURSE_TEXT[course][locale];
  const found = findLesson(course, lessonKey, locale);
  if (!found) notFound();
  const need = COURSE_LEVEL[course];
  const it = locale === "it";
  const loginHref = `${path("login", locale)}?next=${encodeURIComponent(coursePath(course, locale, lessonKey))}`;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 text-sm text-muted">
        <Link href={path("guide", locale)} className="hover:text-foreground">{ui.guides}</Link> /{" "}
        <Link href={coursePath(course, locale)} className="hover:text-foreground">{t.courseName}</Link>
      </nav>
      <p className="text-sm font-medium text-gold">{ui.lesson} {found.index + 1} {ui.of} {found.total}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{found.lesson.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{found.lesson.summary}</p>
      <div className="card mt-8 p-8 text-center">
        <Lock size={24} className="mx-auto mb-3 text-gold" />
        <p className="font-semibold">{ui.lockedTitle}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {it
            ? `Serve il livello ${need}: un deposito di ${euro(LEVELS[need].deposit, "it")} sul tuo conto presso Vantage. Il deposito resta tuo, sul tuo conto.`
            : `You need level ${need}: a ${euro(LEVELS[need].deposit, "en")} deposit in your own account at Vantage. The deposit stays yours, in your account.`}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href={path("profilo", locale)} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">{ui.unlockCta}</Link>
          {!signedIn && <Link href={loginHref} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-accent-2">{ui.loginCta}</Link>}
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ACADEMY_SECTIONS } from "@/data/rooms";
import PageHero from "@/components/cinema/PageHero";
import SectionPoster from "@/components/cinema/SectionPoster";
import Reveal from "@/components/cinema/Reveal";
import { COURSE_IDS, coursePath, courseTotalMinutes, lessonKeys } from "@/data/course";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return {
    title: locale === "it" ? "Corso di trading online gratuito: forex, oro e gestione del rischio" : "Free online trading course: forex, gold and risk management",
    description:
      locale === "it"
        ? "Impara il trading online da zero con un corso gratuito in italiano: forex, oro (XAUUSD), gestione del rischio, psicologia e Smart Money Concepts. Lezioni, esercizi e test."
        : "Learn online trading from scratch with a free course: forex, gold (XAUUSD), risk management, psychology and Smart Money Concepts. Lessons, exercises and quizzes.",
    alternates: alternates("accademia", locale),
  };
}

export default async function AcademyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const lessonsOnline = COURSE_IDS.reduce((n, c) => n + lessonKeys(c).length, 0);
  const hours = Math.round(COURSE_IDS.reduce((n, c) => n + courseTotalMinutes(c, locale), 0) / 60);

  return (
    <>
      <PageHero
        eyebrow={t("Accademia", "Academy")}
        seed={41}
        title={
          <>
            {t("Un'accademia di trading completa. ", "A complete trading academy. ")}
            <span className="font-display text-gold-grad" style={{ fontWeight: 400, letterSpacing: "-0.02em" }}>{t("Gratis.", "Free.")}</span>
          </>
        }
        sub={t(
          "Otto sezioni con lezioni, esercizi e un test alla fine di ognuna. Le basi sono aperte a tutti, senza conto: ci finanzia il broker partner, non tu. Il trading comporta un rischio elevato di perdita.",
          "Eight sections with lessons, exercises and a quiz at the end of each. The basics are open to everyone, no account needed: the partner broker funds us, not you. Trading carries a high level of risk."
        )}
      >
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {[
            { v: String(lessonsOnline), l: t("lezioni già online", "lessons online") },
            { v: "8", l: t("sezioni", "sections") },
            { v: `${hours}+`, l: t("ore di lettura", "hours of reading") },
          ].map((x) => (
            <div key={x.l}>
              <p className="display-lg text-gradient">{x.v}</p>
              <p className="eyebrow mt-1 text-[10px] text-muted">{x.l}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <div className="lux-bg">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ACADEMY_SECTIONS.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) * 90} className="h-full">
                <SectionPoster s={s} index={i} locale={locale} wide href={s.course ? coursePath(s.course, locale) : path("accademia", locale)} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-14 max-w-2xl text-center text-xs leading-relaxed text-muted">
            {t("Le sezioni I-V sono aperte a tutti. Le sezioni VI, VII e VIII si aprono con l'accesso alle sale.", "Sections I-V are open to everyone. Sections VI, VII and VIII open with access to the signal rooms.")}{" "}
            <Link href={path("progressi", locale)} className="text-accent-2 hover:underline">{t("I tuoi progressi", "Your progress")}</Link>
          </p>
        </div>
      </div>
    </>
  );
}

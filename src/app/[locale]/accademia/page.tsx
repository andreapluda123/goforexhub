import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Lock, PlayCircle, Wrench } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, path } from "@/i18n/routes";
import { ACADEMY_SECTIONS } from "@/data/rooms";
import { coursePath } from "@/data/course";
import { LEVELS } from "@/lib/rooms/access";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return {
    title: locale === "it" ? "Accademia di trading: lezioni, video e test" : "Trading academy: lessons, videos and tests",
    description:
      locale === "it"
        ? "Un percorso completo per imparare a fare trading: dalle basi al rischio, alla psicologia, alla struttura di mercato. Lezioni, video, esercizi e test."
        : "A complete path to learn trading: from the basics to risk, psychology and market structure. Lessons, videos, exercises and tests.",
    alternates: alternates("accademia", locale),
  };
}

export default async function AcademyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const totalLessons = ACADEMY_SECTIONS.reduce((n, s) => n + s.lessons, 0);
  const totalVideos = ACADEMY_SECTIONS.reduce((n, s) => n + s.videos, 0);

  return (
    <>
      <section className="lux-bg relative overflow-hidden border-b border-border">
        <div className="lux-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <p className="eyebrow mb-5 flex items-center gap-2 text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {t("Accademia", "Academy")}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {t("Un'accademia di trading completa. ", "A complete trading academy. ")}
            <span className="text-gradient">{t("Gratis.", "Free.")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {t(
              "Otto sezioni con lezioni, video, esercizi e un test alla fine di ognuna. Le basi sono aperte a tutti, senza conto: ci finanzia il broker partner, non tu. Il trading comporta un rischio elevato di perdita.",
              "Eight sections with lessons, videos, exercises and a test at the end of each. The basics are open to everyone, no account needed: the partner broker funds us, not you. Trading carries a high risk of loss."
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-8 text-sm">
            <span><b className="text-3xl font-extrabold">8</b> <span className="text-muted">{t("sezioni", "sections")}</span></span>
            <span><b className="text-3xl font-extrabold">{totalLessons}</b> <span className="text-muted">{t("lezioni", "lessons")}</span></span>
            <span><b className="text-3xl font-extrabold">{totalVideos}</b> <span className="text-muted">{t("video previsti", "videos planned")}</span></span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-4 px-4 py-12">
        {ACADEMY_SECTIONS.map((s) => {
          const locked = s.level > 0;
          const href = s.course ? coursePath(s.course, locale) : null;
          const Body = (
            <div className={`card flex gap-4 p-5 transition ${href ? "hover:border-accent-2" : ""} ${s.status === "building" ? "border-dashed" : ""}`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-bold ${locked ? "bg-surface-2 text-muted" : "bg-brand/10 text-brand"}`}>{s.n}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{s.title[locale]}</h2>
                  {s.level === 0 ? (
                    <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">{t("GRATIS", "FREE")}</span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted"><Lock size={10} /> {t("da", "from")} {LEVELS[s.level].deposit.toLocaleString("it-IT")} $</span>
                  )}
                  {s.status === "building" && <span className="flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-semibold text-warning"><Wrench size={10} /> {t("In costruzione", "In the works")}</span>}
                </div>
                <p className="mt-1 text-sm text-muted">{s.text[locale]}</p>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span>{s.lessons} {t("lezioni", "lessons")}</span>
                  {s.videos > 0 && <span className="flex items-center gap-1"><PlayCircle size={12} /> {s.videos} video</span>}
                  <span>{t("test di sezione", "section test")}</span>
                </p>
              </div>
              {href && <ArrowRight size={18} className="mt-1 shrink-0 self-center text-accent-2" />}
            </div>
          );
          return href ? <Link key={s.n} href={href} className="block">{Body}</Link> : <div key={s.n}>{Body}</div>;
        })}
        <p className="pt-2 text-center text-xs text-muted">
          {t("Le sezioni I, III, IV e V sono le lezioni già online. Le altre sono in costruzione.", "Sections I, III, IV and V are the lessons already online. The others are being built.")}{" "}
          <Link href={path("progressi", locale)} className="text-accent-2 hover:underline">{t("I tuoi progressi", "Your progress")}</Link>
        </p>
      </div>
    </>
  );
}

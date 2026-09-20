import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { COURSE_TEXT, lessonKeys } from "@/data/course";
import { PROGRESS_UI } from "@/data/progressUi";
import { createClient } from "@/lib/supabase/server";
import { courseHours, isCourse, summarize, type Meta } from "@/lib/progress/store";
import { makeToken, shortId } from "@/lib/progress/certificate";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function CertificatePage({ params }: { params: Promise<{ locale: string; course: string }> }) {
  const { locale: raw, course } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!isCourse(course)) notFound();
  const ui = PROGRESS_UI[locale];

  const supabase = await createClient();
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const user = data?.user ?? null;
  if (!supabase || !user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-muted">{ui.loginText}</p>
        <Link href={`${path("login", locale)}?next=${encodeURIComponent(`${path("progressi", locale)}/certificate/${course}`)}`} className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black">
          {ui.loginCta}
        </Link>
      </div>
    );
  }

  const meta = (user.app_metadata ?? {}) as Meta;
  const s = summarize(meta, course);
  if (!s.complete || !s.certDate) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p>{ui.notEligible}</p>
        <Link href={path("progressi", locale)} className="mt-4 inline-block text-accent-2 underline">{ui.certBack}</Link>
      </div>
    );
  }

  const { data: profile } = await supabase.from("profiles").select("username").eq("id", user.id).single();
  const name = profile?.username ?? user.email?.split("@")[0] ?? "user";
  const token = makeToken({ u: name, c: course, d: s.certDate, n: lessonKeys(course).length });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
  const verifyUrl = `${siteUrl}${path("progressi", locale, `/verify?t=${token}`)}`;
  const dateFmt = new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(s.certDate));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="no-print mb-4 flex flex-wrap items-center gap-3">
        <PrintButton label={ui.certPrint} />
        <Link href={path("progressi", locale)} className="text-sm text-accent-2 underline">{ui.certBack}</Link>
      </div>

      <div className="rounded-2xl border-4 border-double border-accent/60 bg-surface p-8 text-center sm:p-12" id="certificate">
        <p className="text-sm font-semibold tracking-widest text-accent-2">GO<span className="text-foreground">FOREX</span>HUB</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{ui.certTitle}</h1>
        <p className="mt-8 text-sm text-muted">{ui.certGranted}</p>
        <p className="mt-2 text-3xl font-bold text-accent">@{name}</p>
        <p className="mt-6 text-sm text-muted">{ui.certBody}</p>
        <p className="mx-auto mt-2 max-w-xl text-xl font-semibold leading-snug">{COURSE_TEXT[course][locale].title}</p>
        <p className="mt-3 text-sm text-muted">
          {lessonKeys(course).length} {ui.certMeta} {courseHours(course, locale)} {ui.certHours}
        </p>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 text-left text-sm">
          <div>
            <p className="text-xs text-muted">{ui.certDate}</p>
            <p className="font-semibold">{dateFmt}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted">{ui.certId}</p>
            <p className="font-mono font-semibold">{shortId(token)}</p>
          </div>
        </div>

        <p className="mt-8 break-all text-xs text-muted">
          {ui.certVerify}: {verifyUrl}
        </p>
        <p className="mt-4 text-xs leading-relaxed text-muted">{ui.certNote}</p>
      </div>
    </div>
  );
}

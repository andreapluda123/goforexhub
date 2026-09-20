import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { COURSE_TEXT } from "@/data/course";
import { PROGRESS_UI } from "@/data/progressUi";
import { verifyToken } from "@/lib/progress/certificate";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function VerifyPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ t?: string }> }) {
  const { locale: raw } = await params;
  const { t } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const ui = PROGRESS_UI[locale];
  const data = t ? verifyToken(t) : null;
  const dateFmt = data
    ? new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(data.d))
    : "";

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-2xl font-bold">{ui.verifyTitle}</h1>
      {!t && <p className="mt-4 text-sm text-muted">{ui.verifyHint}</p>}
      {t && !data && <p className="card mt-6 border-red-500/50 bg-red-500/5 p-4 text-sm">{ui.verifyInvalid}</p>}
      {data && (
        <div className="card mt-6 border-emerald-500/50 bg-emerald-500/5 p-5">
          <p className="font-semibold text-emerald-500">✓ {ui.verifyValid}</p>
          <p className="mt-3 text-sm">
            {ui.verifyIssued} <strong>@{data.u}</strong> {ui.verifyFor} <strong>{COURSE_TEXT[data.c][locale].title}</strong> ({data.n} {ui.certMeta.split(" · ")[0]}) {ui.verifyOn} {dateFmt}.
          </p>
          <p className="mt-3 text-xs text-muted">{ui.certNote}</p>
        </div>
      )}
    </div>
  );
}

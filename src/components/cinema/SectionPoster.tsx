import Link from "next/link";
import { Lock, PlayCircle, Wrench } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { AcademySection } from "@/data/rooms";
import { euro, LEVELS } from "@/lib/rooms/access";

const HUES = ["var(--accent-2)", "var(--brand)", "var(--accent)", "var(--gold)", "var(--accent-2)", "var(--brand)", "var(--gold)", "var(--accent)"];

// Una sezione dell'accademia come "episodio": numero romano gigante, colore proprio, stato e blocco.
export default function SectionPoster({ s, index, locale, href, wide = false }: { s: AcademySection; index: number; locale: Locale; href: string; wide?: boolean }) {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  const color = HUES[index % HUES.length];
  return (
    <Link href={href} className={`poster group flex flex-col p-6 ${wide ? "min-h-[17rem]" : "min-h-[19rem] w-[17rem] sm:w-[19rem]"}`} style={{ ["--poster" as string]: color }}>
      <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-2 select-none font-display text-[10rem] leading-none opacity-[0.11] transition duration-500 group-hover:opacity-20" style={{ color }}>{s.n}</span>
      <div className="relative flex items-center justify-between">
        <span className="eyebrow text-[10px]" style={{ color }}>{t("Sezione", "Section")} {s.n}</span>
        {s.level > 0 ? (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-muted"><Lock size={11} className="text-gold" /> {euro(LEVELS[s.level].deposit, locale)}</span>
        ) : (
          <span className="eyebrow rounded-full bg-accent/15 px-2 py-0.5 text-[10px] text-accent">{t("Gratis", "Free")}</span>
        )}
      </div>
      <h3 className="relative mt-5 text-xl font-extrabold leading-tight tracking-tight">{s.title[locale]}</h3>
      <p className="relative mt-3 line-clamp-4 text-sm leading-relaxed text-muted">{s.text[locale]}</p>
      <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5 text-xs text-muted">
        <span>{s.lessons} {t("lezioni", "lessons")}</span>
        {s.videos > 0 && <span className="flex items-center gap-1"><PlayCircle size={12} /> {s.videos} {s.videos === 1 ? "video" : locale === "it" ? "video" : "videos"}</span>}
        {s.status === "building" && <span className="flex items-center gap-1 text-warning"><Wrench size={11} /> {t("in costruzione", "in the works")}</span>}
      </div>
    </Link>
  );
}

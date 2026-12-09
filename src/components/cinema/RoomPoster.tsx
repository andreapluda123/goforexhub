import Link from "next/link";
import { ArrowUpRight, Lock, Unlock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { ROOM_META } from "@/data/rooms";
import { depositFor, euro } from "@/lib/rooms/access";

// Ogni sala ha il suo "colore di pellicola" e la sua scritta gigante sullo sfondo.
export const ROOM_LOOK: Record<RoomId, { color: string; mark: string; line: string }> = {
  forex: { color: "var(--accent-2)", mark: "FX", line: "M0 70 L30 58 L60 64 L90 40 L120 48 L150 26 L180 34 L210 12" },
  smc: { color: "var(--brand)", mark: "SMC", line: "M0 30 L25 52 L50 40 L80 66 L110 44 L140 58 L170 22 L210 16" },
  levels: { color: "var(--gold)", mark: "LVL", line: "M0 56 L40 56 L45 30 L90 30 L96 62 L140 62 L146 20 L210 20" },
  asia: { color: "var(--gold)", mark: "ASIA", line: "M0 50 L30 44 L60 52 L90 36 L120 42 L150 28 L180 34 L210 18" },
  crypto: { color: "var(--accent-2)", mark: "BTC", line: "M0 64 L30 40 L55 58 L85 20 L115 48 L145 30 L175 54 L210 14" },
  indices: { color: "var(--brand)", mark: "IDX", line: "M0 60 L35 52 L70 56 L105 38 L140 44 L175 26 L210 22" },
};

export default function RoomPoster({ id, locale, unlocked = false, href, size = "md" }: { id: RoomId; locale: Locale; unlocked?: boolean; href?: string; size?: "md" | "lg" }) {
  const m = ROOM_META[id];
  const look = ROOM_LOOK[id];
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  return (
    <Link href={href ?? path("sale-segnali", locale, `/${id}`)} className={`poster group flex h-full flex-col p-6 ${size === "lg" ? "min-h-[24rem]" : "min-h-[20rem]"}`} style={{ ["--poster" as string]: look.color }}>
      <span aria-hidden className="pointer-events-none absolute -right-3 -top-6 select-none font-display text-[9rem] leading-none opacity-[0.09] transition duration-500 group-hover:opacity-[0.16]" style={{ color: look.color }}>{look.mark}</span>
      <div className="relative flex items-center justify-between">
        <span className="eyebrow rounded-full border px-2.5 py-1 text-[10px]" style={{ color: look.color, borderColor: `color-mix(in srgb, ${look.color} 45%, transparent)` }}>{m.instruments.split(" ")[0]}</span>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
          {unlocked ? <Unlock size={13} className="text-accent" /> : <Lock size={13} style={{ color: look.color }} />}
          {unlocked ? t("Aperta", "Open") : t("Bloccata", "Locked")}
        </span>
      </div>
      <svg viewBox="0 0 210 80" className="relative mt-6 h-16 w-full" aria-hidden>
        <path d={look.line} fill="none" stroke={look.color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${look.color})` }} />
      </svg>
      <h3 className="relative mt-5 text-xl font-extrabold leading-tight tracking-tight">{ROOM_NAMES[id].replace("ANDREA PLUDA ", "")}</h3>
      <p className="eyebrow relative mt-1 text-[10px] text-muted">Andrea Pluda</p>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">{m.tagline[locale]}</p>
      <div className="relative mt-auto flex items-end justify-between pt-6">
        <div>
          <p className="eyebrow text-[10px] text-muted">{t("Si sblocca da", "Unlocks from")}</p>
          <p className="text-3xl font-extrabold tracking-tight" style={{ color: look.color }}>{euro(depositFor(id), locale)}</p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 transition group-hover:bg-foreground group-hover:text-background"><ArrowUpRight size={18} /></span>
      </div>
    </Link>
  );
}

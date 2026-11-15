import type { ReactNode } from "react";
import ChartScene from "./ChartScene";

// Testata delle pagine interne: scena di grafico, luce dall'alto, grana. Il titolo si passa gia' composto.
export default function PageHero({ eyebrow, title, sub, children, seed = 11, tint, compact = false }: { eyebrow: string; title: ReactNode; sub?: ReactNode; children?: ReactNode; seed?: number; tint?: string; compact?: boolean }) {
  return (
    <section className="lux-bg grain vignette relative overflow-hidden border-b border-border">
      <ChartScene seed={seed} levels={false} className="opacity-60" />
      <div className="spotlight left-1/2 top-0 h-[34rem] w-[60rem] -translate-x-1/2" style={tint ? { background: `radial-gradient(ellipse at 50% 0%, color-mix(in srgb, ${tint} 40%, transparent), transparent 62%)` } : undefined} />
      <div className={`relative z-[2] mx-auto max-w-7xl px-4 ${compact ? "py-14 sm:py-16" : "py-20 sm:py-28"}`}>
        <p className="eyebrow mb-6 flex items-center gap-3 text-gold"><span className="h-px w-10 bg-gold/60" /> {eyebrow}</p>
        <h1 className="display-lg max-w-4xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{sub}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}

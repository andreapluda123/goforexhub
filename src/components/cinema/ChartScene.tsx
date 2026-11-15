// Sfondo: candele giapponesi generate con un numero casuale "fisso" (sempre uguali), che scorrono lentamente,
// piu' le linee tratteggiate di ingresso, stop e take profit. E' solo scenografia, non rappresenta dati reali.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Candles({ seed, n, trend }: { seed: number; n: number; trend: number }) {
  const r = rng(seed);
  const W = 1600;
  const H = 600;
  const step = W / n;
  let price = 300;
  const raw: { o: number; c: number; h: number; l: number }[] = [];
  for (let i = 0; i < n; i++) {
    const o = price;
    const move = (r() - 0.5 + trend) * 34;
    const c = o + move;
    const h = Math.max(o, c) + r() * 16;
    const l = Math.min(o, c) - r() * 16;
    raw.push({ o, c, h, l });
    price = c;
  }
  const lo = Math.min(...raw.map((x) => x.l));
  const hi = Math.max(...raw.map((x) => x.h));
  const y = (v: number) => H - 60 - ((v - lo) / (hi - lo)) * (H - 140);
  const line = raw.map((x, i) => `${i === 0 ? "M" : "L"}${(i * step + step / 2).toFixed(1)} ${y(x.c).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`area-${seed}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--accent-2)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--accent-2)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${W} ${H} L0 ${H} Z`} fill={`url(#area-${seed})`} />
      {raw.map((x, i) => {
        const up = x.c >= x.o;
        const cx = i * step + step / 2;
        const col = up ? "var(--accent)" : "var(--danger)";
        const top = y(Math.max(x.o, x.c));
        const bot = y(Math.min(x.o, x.c));
        return (
          <g key={i} opacity={0.5}>
            <line x1={cx} x2={cx} y1={y(x.h)} y2={y(x.l)} stroke={col} strokeWidth="1.5" />
            <rect x={cx - step * 0.28} y={top} width={step * 0.56} height={Math.max(2, bot - top)} fill={col} rx="1.5" />
          </g>
        );
      })}
      <path d={line} fill="none" stroke="var(--accent-2)" strokeWidth="2.4" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 10px var(--accent-2))" }} />
    </svg>
  );
}

export default function ChartScene({ seed = 7, n = 54, trend = 0.04, levels = true, className = "" }: { seed?: number; n?: number; trend?: number; levels?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="anim-drift absolute inset-y-0 left-0 flex w-[200%]">
        <div className="h-full w-1/2"><Candles seed={seed} n={n} trend={trend} /></div>
        <div className="h-full w-1/2"><Candles seed={seed} n={n} trend={trend} /></div>
      </div>
      {levels && (
        <>
          {[
            { top: "34%", color: "var(--accent)", label: "TP" },
            { top: "52%", color: "var(--accent-2)", label: "ENTRY" },
            { top: "70%", color: "var(--danger)", label: "SL" },
          ].map((l) => (
            <div key={l.label} className="absolute inset-x-0 flex items-center" style={{ top: l.top }}>
              <div className="h-px flex-1" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${l.color} 0 8px, transparent 8px 16px)`, opacity: 0.45 }} />
              <span className="eyebrow mr-4 rounded px-1.5 py-0.5 text-[10px]" style={{ color: l.color, border: `1px solid ${l.color}`, opacity: 0.7 }}>{l.label}</span>
            </div>
          ))}
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-transparent to-transparent" />
    </div>
  );
}

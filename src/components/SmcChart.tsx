import type { SmcResult } from "@/lib/smc/engine";
import { SYMBOLS, type SymbolId } from "@/lib/smc/symbols";

// Grafico a candele SVG con area d'interesse e livelli di ingresso, stop e take profit.
export default function SmcChart({ r, symbol = "XAUUSD" }: { r: SmcResult; symbol?: SymbolId }) {
  const sym = SYMBOLS[symbol];
  const cs = r.chart.candles;
  const W = 760;
  const H = 340;
  const padL = 8;
  const padR = 86;
  const padY = 14;
  const vals = [...cs.flatMap((c) => [c.h, c.l]), r.plan.entry, r.plan.sl, r.plan.tp, r.zone.lo, r.zone.hi];
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const y = (p: number) => padY + ((max - p) / (max - min)) * (H - 2 * padY);
  const cw = (W - padL - padR) / cs.length;
  const x = (i: number) => padL + i * cw + cw / 2;
  const line = (p: number, color: string, label: string, dash?: string) => (
    <g key={label}>
      <line x1={padL} x2={W - padR} y1={y(p)} y2={y(p)} stroke={color} strokeWidth={1.4} strokeDasharray={dash} />
      <text x={W - padR + 6} y={y(p) + 4} fontSize={11} fill={color} fontWeight={600}>
        {label} {p.toFixed(sym.decimals)}
      </text>
    </g>
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-border bg-surface" role="img" aria-label={`${sym.name} H4 chart with entry, stop loss and take profit`}>
      <rect x={padL} y={y(r.zone.hi)} width={W - padL - padR} height={Math.max(2, y(r.zone.lo) - y(r.zone.hi))} fill="#38bdf8" opacity={0.16} />
      {r.chart.pdh && r.chart.pdh <= max && r.chart.pdh >= min && line(r.chart.pdh, "#94a3b8", "PDH", "4 4")}
      {r.chart.pdl && r.chart.pdl <= max && r.chart.pdl >= min && line(r.chart.pdl, "#94a3b8", "PDL", "4 4")}
      {cs.map((c, i) => {
        const up = c.c >= c.o;
        const col = up ? "#22c55e" : "#ef4444";
        const top = y(Math.max(c.o, c.c));
        const bot = y(Math.min(c.o, c.c));
        return (
          <g key={c.t}>
            <line x1={x(i)} x2={x(i)} y1={y(c.h)} y2={y(c.l)} stroke={col} strokeWidth={1} />
            <rect x={x(i) - cw * 0.32} y={top} width={cw * 0.64} height={Math.max(1, bot - top)} fill={col} />
          </g>
        );
      })}
      {line(r.plan.tp, "#22c55e", "TP")}
      {line(r.plan.entry, "#38bdf8", "Entry")}
      {line(r.plan.sl, "#ef4444", "SL")}
    </svg>
  );
}

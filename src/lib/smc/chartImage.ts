import sharp from "sharp";
import type { SmcResult } from "./engine";
import { ROBOTO_BOLD_WOFF_BASE64 } from "./robotoFont";

// Grafico in stile "fasce etichettate" (sfondo chiaro, resistenza/supporto come bande orizzontali
// con etichetta centrata) per allinearsi allo stile della community, invece delle sottili linee
// tratteggiate con etichetta a margine usate sul sito (src/components/SmcChart.tsx).
function buildSmcChartSvg(r: SmcResult): string {
  const cs = r.chart.candles;
  const W = 1200;
  const H = 560;
  const padX = 14;
  const padY = 20;
  const bandHalf = (H - 2 * padY) * 0.018; // spessore delle fasce, proporzionale all'altezza del grafico

  const vals = [...cs.flatMap((c) => [c.h, c.l]), r.plan.entry, r.plan.sl, r.plan.tp, r.zone.lo, r.zone.hi];
  if (r.chart.pdh) vals.push(r.chart.pdh);
  if (r.chart.pdl) vals.push(r.chart.pdl);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const y = (p: number) => padY + ((max - p) / (max - min)) * (H - 2 * padY);
  const cw = (W - 2 * padX) / cs.length;
  const x = (i: number) => padX + i * cw + cw / 2;

  const band = (p: number, color: string, textColor: string, label: string) => `
    <rect x="${padX}" y="${y(p) - bandHalf}" width="${W - 2 * padX}" height="${bandHalf * 2}" fill="${color}" />
    <text x="${W / 2}" y="${y(p) + 5}" font-size="20" font-weight="700" fill="${textColor}" text-anchor="middle">${label}</text>
  `;

  const inlineLevel = (p: number, color: string, label: string) => `
    <line x1="${padX}" x2="${W - padX}" y1="${y(p)}" y2="${y(p)}" stroke="${color}" stroke-width="2.5" />
    <rect x="${padX + 10}" y="${y(p) - 22}" width="${14 + label.length * 10.5}" height="24" fill="${color}" rx="4" />
    <text x="${padX + 17}" y="${y(p) - 5}" font-size="16" font-weight="700" fill="#ffffff">${label}</text>
  `;

  const candles = cs
    .map((c, i) => {
      const up = c.c >= c.o;
      const col = up ? "#16a34a" : "#dc2626";
      const top = y(Math.max(c.o, c.c));
      const bot = y(Math.min(c.o, c.c));
      return `
        <line x1="${x(i)}" x2="${x(i)}" y1="${y(c.h)}" y2="${y(c.l)}" stroke="${col}" stroke-width="1.6" />
        <rect x="${x(i) - cw * 0.32}" y="${top}" width="${cw * 0.64}" height="${Math.max(1.5, bot - top)}" fill="${col}" />
      `;
    })
    .join("");

  const pdhBand = r.chart.pdh && r.chart.pdh <= max && r.chart.pdh >= min ? band(r.chart.pdh, "#fecaca", "#991b1b", `Resistenza ${r.chart.pdh.toFixed(0)}`) : "";
  const pdlBand = r.chart.pdl && r.chart.pdl <= max && r.chart.pdl >= min ? band(r.chart.pdl, "#bbf7d0", "#166534", `Supporto ${r.chart.pdl.toFixed(0)}`) : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Roboto, sans-serif">
    <defs>
      <style>
        @font-face {
          font-family: "Roboto";
          font-weight: 700;
          src: url("data:font/woff;base64,${ROBOTO_BOLD_WOFF_BASE64}") format("woff");
        }
      </style>
    </defs>
    <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" />
    <rect x="${padX}" y="${y(r.zone.hi)}" width="${W - 2 * padX}" height="${Math.max(3, y(r.zone.lo) - y(r.zone.hi))}" fill="#93c5fd" opacity="0.35" />
    ${pdhBand}
    ${pdlBand}
    ${candles}
    ${inlineLevel(r.plan.entry, "#2563eb", `Entry ${r.plan.entry.toFixed(0)}`)}
    ${inlineLevel(r.plan.sl, "#dc2626", `SL ${r.plan.sl.toFixed(0)}`)}
    ${inlineLevel(r.plan.tp, "#16a34a", `TP ${r.plan.tp.toFixed(0)}`)}
  </svg>`;
}

// Rasterizza il grafico in PNG per allegarlo a un messaggio Telegram. "density" alza la
// risoluzione (l'SVG è dichiarato a 1200x560, che a density 1 sarebbe leggermente morbido).
export async function renderSmcChartPng(r: SmcResult): Promise<Buffer> {
  const svg = buildSmcChartSvg(r);
  return sharp(Buffer.from(svg), { density: 150 }).png().toBuffer();
}

import sharp from "sharp";
import * as opentype from "opentype.js";
import type { SmcResult } from "./engine";
import { ROBOTO_BOLD_WOFF_BASE64 } from "./robotoFont";
import { SYMBOLS, type SmcSymbol } from "./symbols";

// librsvg (usato da sharp per rasterizzare l'SVG) non ha nessun font di sistema disponibile sul
// runtime serverless di Vercel, e non renderizza nemmeno un font incorporato via @font-face/WOFF
// (provato: le etichette uscivano come quadratini). L'unica strada affidabile è convertire ogni
// etichetta di testo in percorsi vettoriali (path) con il font già in mano, cosi' il PNG non
// dipende da NESSUN font a runtime.
let fontCache: opentype.Font | null = null;
function getFont(): opentype.Font {
  if (!fontCache) {
    const buf = Buffer.from(ROBOTO_BOLD_WOFF_BASE64, "base64");
    fontCache = opentype.parse(new Uint8Array(buf).buffer);
  }
  return fontCache;
}

// Costruito glifo per glifo (non con il metodo font.getPath/getAdvanceWidth di alto livello):
// quelli passano dalla tabella GSUB del font per legature/sostituzioni, e Roboto usa una regola
// (lookupType 6, substFormat 2) che opentype.js non supporta ancora, facendoli fallire sempre.
// Per delle semplici etichette numeriche non serve nessuna legatura, quindi si aggira il problema
// prendendo ogni carattere singolarmente.
function textPath(text: string, x: number, y: number, size: number, color: string, anchor: "start" | "middle" | "end" = "start"): string {
  const font = getFont();
  const scale = size / font.unitsPerEm;
  let width = 0;
  for (const ch of text) width += (font.charToGlyph(ch).advanceWidth ?? 0) * scale;
  let cx = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
  let d = "";
  for (const ch of text) {
    const glyph = font.charToGlyph(ch);
    d += glyph.getPath(cx, y, size).toPathData(2);
    cx += (glyph.advanceWidth ?? 0) * scale;
  }
  return `<path d="${d}" fill="${color}" />`;
}

// Intervallo "pulito" (1/2/5 × 10^n) per le linee della griglia prezzi, come fa TradingView:
// con un range di 150 e 6 tick target non propone "25.00" ma "20.00" o "50.00".
function niceStep(range: number, targetTicks: number): number {
  const rough = range / targetTicks;
  const mag = 10 ** Math.floor(Math.log10(rough));
  const norm = rough / mag;
  const step = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
  return step * mag;
}

const MONTHS_IT = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

// Grafico in stile "TradingView": sfondo chiaro, griglia sottile, asse prezzi a destra e asse
// tempo in basso, fasce di supporto/resistenza etichettate in stile community sovrapposte.
function buildSmcChartSvg(r: SmcResult, tfLabel: string, sym: SmcSymbol): string {
  const dp = sym.axisDecimals;
  const cs = r.chart.candles;
  const W = 1200;
  const H = 620;
  const padL = 14;
  const padT = 20;
  const padR = 92; // spazio per l'asse prezzi
  const padB = 34; // spazio per l'asse tempo
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const bandHalf = plotH * 0.016;

  const vals = [...cs.flatMap((c) => [c.h, c.l]), r.plan.entry, r.plan.sl, r.plan.tp, r.zone.lo, r.zone.hi];
  if (r.chart.pdh) vals.push(r.chart.pdh);
  if (r.chart.pdl) vals.push(r.chart.pdl);
  const dataMax = Math.max(...vals);
  const dataMin = Math.min(...vals);
  // Un po' di margine sopra/sotto cosi' le candele/livelli non toccano mai il bordo del grafico.
  const margin = (dataMax - dataMin) * 0.06;
  const max = dataMax + margin;
  const min = dataMin - margin;
  const y = (p: number) => padT + ((max - p) / (max - min)) * plotH;
  const cw = plotW / cs.length;
  const x = (i: number) => padL + i * cw + cw / 2;

  // ---- griglia + asse prezzi (destra) ----
  const step = niceStep(max - min, 7);
  const firstTick = Math.ceil(min / step) * step;
  const priceTicks: number[] = [];
  for (let p = firstTick; p <= max; p += step) priceTicks.push(p);
  const priceAxis = priceTicks
    .map(
      (p) => `
        <line x1="${padL}" x2="${W - padR}" y1="${y(p)}" y2="${y(p)}" stroke="#eef0f2" stroke-width="1" />
        ${textPath(p.toFixed(dp), W - padR + 10, y(p) + 5, 15, "#5b6572")}
      `
    )
    .join("");

  // ---- asse tempo (sotto), ~6 etichette equidistanti con la data UTC ----
  const tickCount = Math.min(6, cs.length);
  const timeAxis = Array.from({ length: tickCount }, (_, k) => {
    const idx = Math.round((k / (tickCount - 1)) * (cs.length - 1));
    const d = new Date(cs[idx].t);
    // Su periodi lunghi (grafico settimanale, ~1,5 anni) giorno+mese non bastano: si aggiunge l'anno.
    const long = cs[cs.length - 1].t - cs[0].t > 200 * 86400000;
    const label = long ? `${MONTHS_IT[d.getUTCMonth()]} ${String(d.getUTCFullYear()).slice(2)}` : `${d.getUTCDate()} ${MONTHS_IT[d.getUTCMonth()]}`;
    return `
      <line x1="${x(idx)}" x2="${x(idx)}" y1="${padT}" y2="${H - padB}" stroke="#f4f5f6" stroke-width="1" />
      ${textPath(label, x(idx), H - padB + 20, 14, "#5b6572", "middle")}
    `;
  }).join("");

  const band = (p: number, color: string, textColor: string, label: string) => `
    <rect x="${padL}" y="${y(p) - bandHalf}" width="${plotW}" height="${bandHalf * 2}" fill="${color}" />
    ${textPath(label, padL + plotW / 2, y(p) + 7, 19, textColor, "middle")}
  `;

  const inlineLevel = (p: number, color: string, label: string) => `
    <line x1="${padL}" x2="${W - padR}" y1="${y(p)}" y2="${y(p)}" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4" />
    <rect x="${padL + 8}" y="${y(p) - 21}" width="${14 + label.length * 10}" height="23" fill="${color}" rx="4" />
    ${textPath(label, padL + 15, y(p) - 4, 15, "#ffffff")}
    <rect x="${W - padR}" y="${y(p) - 11}" width="${padR}" height="22" fill="${color}" />
    ${textPath(p.toFixed(dp), W - padR + 10, y(p) + 5, 15, "#ffffff")}
  `;

  const candles = cs
    .map((c, i) => {
      const up = c.c >= c.o;
      const col = up ? "#089981" : "#f23645"; // stessi colori di default di TradingView
      const top = y(Math.max(c.o, c.c));
      const bot = y(Math.min(c.o, c.c));
      return `
        <line x1="${x(i)}" x2="${x(i)}" y1="${y(c.h)}" y2="${y(c.l)}" stroke="${col}" stroke-width="1.4" />
        <rect x="${x(i) - cw * 0.34}" y="${top}" width="${cw * 0.68}" height="${Math.max(1.5, bot - top)}" fill="${col}" />
      `;
    })
    .join("");

  const pdhBand = r.chart.pdh && r.chart.pdh <= max && r.chart.pdh >= min ? band(r.chart.pdh, "#fecaca", "#991b1b", `Resistenza ${r.chart.pdh.toFixed(dp)}`) : "";
  const pdlBand = r.chart.pdl && r.chart.pdl <= max && r.chart.pdl >= min ? band(r.chart.pdl, "#bbf7d0", "#166534", `Supporto ${r.chart.pdl.toFixed(dp)}`) : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" />
    ${priceAxis}
    ${timeAxis}
    <rect x="${padL}" y="${y(r.zone.hi)}" width="${plotW}" height="${Math.max(3, y(r.zone.lo) - y(r.zone.hi))}" fill="#93c5fd" opacity="0.3" />
    ${pdhBand}
    ${pdlBand}
    ${candles}
    ${inlineLevel(r.plan.entry, "#2563eb", `Entry ${r.plan.entry.toFixed(dp)}`)}
    ${inlineLevel(r.plan.sl, "#dc2626", `SL ${r.plan.sl.toFixed(dp)}`)}
    ${inlineLevel(r.plan.tp, "#16a34a", `TP ${r.plan.tp.toFixed(dp)}`)}
    <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#e4e6e8" stroke-width="1" />
    <rect x="12" y="10" width="150" height="26" fill="#ffffff" opacity="0.85" />
    ${textPath(`${sym.name} · ${tfLabel}`, 16, 28, 16, "#1f2937")}
  </svg>`;
}

// Grafico disegnato da noi in SVG e rasterizzato con sharp (libreria + font vettoriale): piu' semplice
// del browser headless e sempre disponibile, quindi e' la riserva se il grafico "vero" non si genera.
async function renderSvgChartPng(r: SmcResult, tfLabel: string, sym: SmcSymbol): Promise<Buffer> {
  // "density" alza la risoluzione (l'SVG è dichiarato a 1200x620, che a density 1 sarebbe leggermente morbido).
  return sharp(Buffer.from(buildSmcChartSvg(r, tfLabel, sym)), { density: 150 }).png().toBuffer();
}

// Grafico per il messaggio Telegram: prima il grafico "vero" (Lightweight Charts di TradingView in un
// browser headless); se per qualunque motivo non parte, si ripiega sul grafico SVG, cosi' il post esce comunque.
export async function renderSmcChartPng(r: SmcResult, tfLabel = "H4", sym: SmcSymbol = SYMBOLS.XAUUSD): Promise<Buffer> {
  try {
    const { renderTradingViewPng, specFromResult } = await import("./tvChart");
    return await renderTradingViewPng(specFromResult(r, tfLabel, sym));
  } catch (e) {
    console.error("TradingView-style chart failed, falling back to SVG:", e);
    return renderSvgChartPng(r, tfLabel, sym);
  }
}

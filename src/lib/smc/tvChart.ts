import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import type { Candle, SmcResult } from "./engine";
import { LIGHTWEIGHT_CHARTS_JS } from "./lwcSource";
import { ROBOTO_BOLD_WOFF_BASE64 } from "./robotoFont";
import { SYMBOLS, type SmcSymbol } from "./symbols";

// Grafico "vero": Lightweight Charts (la libreria open source di TradingView) renderizzata in un
// browser headless e fotografata. Stessa grafica delle candele di TradingView, con sopra i nostri
// livelli (zone, resistenza/supporto, entry/SL/TP). In sviluppo usa il Chrome installato sul Mac,
// su Vercel il Chromium serverless di @sparticuz/chromium.

export interface TvZone {
  lo: number;
  hi: number;
  fill: string;
  textColor: string;
  label: string; // vuoto = nessuna etichetta
  at: number; // posizione orizzontale dell'etichetta (0-1)
}

export interface TvLine {
  price: number;
  color: string;
  title: string;
}

export interface TvChartSpec {
  candles: Candle[];
  tfLabel: string;
  name: string; // simbolo mostrato nel titolo
  decimals: number; // decimali dell'asse prezzi
  zones: TvZone[];
  lines: TvLine[];
}

const WIDTH = 1200;
const HEIGHT = 620;
const LOCAL_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Dal risultato del motore SMC: zona d'interesse, resistenza/supporto del periodo precedente, entry/SL/TP.
export function specFromResult(r: SmcResult, tfLabel: string, sym: SmcSymbol = SYMBOLS.XAUUSD): TvChartSpec {
  const d = sym.axisDecimals;
  const zones: TvZone[] = [{ lo: r.zone.lo, hi: r.zone.hi, fill: "rgba(147,197,253,0.30)", textColor: "#1e40af", label: "", at: 0.5 }];
  if (r.chart.pdh) zones.push({ lo: r.chart.pdh, hi: r.chart.pdh, fill: "#fecaca", textColor: "#991b1b", label: `Resistenza ${r.chart.pdh.toFixed(d)}`, at: 0.5 });
  if (r.chart.pdl) zones.push({ lo: r.chart.pdl, hi: r.chart.pdl, fill: "#bbf7d0", textColor: "#166534", label: `Supporto ${r.chart.pdl.toFixed(d)}`, at: 0.5 });
  const lines: TvLine[] = [
    { price: r.plan.entry, color: "#2563eb", title: "Entry" },
    { price: r.plan.sl, color: "#dc2626", title: "SL" },
    { price: r.plan.tp, color: "#16a34a", title: "TP" },
  ];
  if (r.volumeProfile) lines.push({ price: r.volumeProfile.poc, color: "#d97706", title: "POC" });
  return { candles: r.chart.candles, tfLabel, name: sym.name, decimals: d, zones, lines };
}

async function launch() {
  if (process.env.CHROME_PATH || process.platform === "darwin") {
    return puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? LOCAL_CHROME, headless: true });
  }
  chromium.setGraphicsMode = false; // niente WebGL: il grafico usa solo canvas 2D
  return puppeteer.launch({
    args: await puppeteer.defaultArgs({ args: chromium.args, headless: "shell" }),
    executablePath: await chromium.executablePath(),
    headless: "shell",
  });
}

function buildHtml(spec: TvChartSpec): string {
  const data = {
    candles: spec.candles.map((c) => ({ time: Math.floor(c.t / 1000), open: c.o, high: c.h, low: c.l, close: c.c })),
    zones: spec.zones,
    lines: spec.lines,
    tfLabel: spec.tfLabel,
    name: spec.name,
    decimals: spec.decimals,
    extra: [...spec.zones.flatMap((z) => [z.lo, z.hi]), ...spec.lines.map((l) => l.price)],
  };
  // "<" escapato: i dati finiscono dentro un tag <script> e non devono poter chiudere il tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"EmbeddedRoboto";font-weight:100 900;src:url(data:font/woff;base64,${ROBOTO_BOLD_WOFF_BASE64}) format("woff");}
html,body{margin:0;background:#fff}
#c{width:${WIDTH}px;height:${HEIGHT}px;position:relative;font-family:EmbeddedRoboto,sans-serif}
#t{position:absolute;left:16px;top:10px;z-index:5;font:700 17px EmbeddedRoboto,sans-serif;color:#1f2937}
</style></head><body><div id="c"><div id="t"></div></div>
<script>${LIGHTWEIGHT_CHARTS_JS}</script>
<script type="application/json" id="spec">${json}</script>
<script>
(async () => {
  const spec = JSON.parse(document.getElementById("spec").textContent);
  await document.fonts.load("15px EmbeddedRoboto");
  document.getElementById("t").textContent = spec.name + " · " + spec.tfLabel;
  const { createChart, CandlestickSeries, LineStyle, ColorType, CrosshairMode } = LightweightCharts;
  const chart = createChart(document.getElementById("c"), {
    width: ${WIDTH}, height: ${HEIGHT},
    layout: { background: { type: ColorType.Solid, color: "#ffffff" }, textColor: "#5b6572", fontFamily: "EmbeddedRoboto, sans-serif", fontSize: 14 },
    grid: { vertLines: { color: "#f4f5f6" }, horzLines: { color: "#eef0f2" } },
    rightPriceScale: { borderColor: "#e4e6e8", scaleMargins: { top: 0.1, bottom: 0.1 } },
    timeScale: { borderColor: "#e4e6e8", timeVisible: false, rightOffset: 4 },
    localization: { locale: "it-IT" },
    crosshair: { mode: CrosshairMode.Hidden },
    handleScroll: false, handleScale: false,
  });
  const lo = Math.min(...spec.extra), hi = Math.max(...spec.extra);
  const series = chart.addSeries(CandlestickSeries, {
    upColor: "#089981", downColor: "#f23645", wickUpColor: "#089981", wickDownColor: "#f23645", borderVisible: false,
    priceFormat: { type: "price", precision: spec.decimals, minMove: Math.pow(10, -spec.decimals) },
    // I livelli (entry, stop, target, zone) devono stare nella scala anche se fuori dalle candele.
    autoscaleInfoProvider: (orig) => {
      const r = orig();
      if (!r) return r;
      return { priceRange: { minValue: Math.min(r.priceRange.minValue, lo), maxValue: Math.max(r.priceRange.maxValue, hi) }, margins: r.margins };
    },
  });
  series.setData(spec.candles);

  class Zone {
    constructor(z) { this.z = z; }
    attached(p) { this.series = p.series; }
    detached() {}
    paneViews() {
      const self = this;
      return [{
        zOrder() { return "bottom"; },
        renderer() {
          return { draw(target) {
            target.useBitmapCoordinateSpace(({ context: ctx, bitmapSize, verticalPixelRatio: vr }) => {
              const a = self.series.priceToCoordinate(self.z.hi), b = self.series.priceToCoordinate(self.z.lo);
              if (a === null || b === null) return;
              const h = Math.max(Math.abs(b - a), 18), cy = (a + b) / 2;
              ctx.fillStyle = self.z.fill;
              ctx.fillRect(0, (cy - h / 2) * vr, bitmapSize.width, h * vr);
              if (self.z.label) {
                ctx.fillStyle = self.z.textColor;
                ctx.font = "bold " + Math.round(19 * vr) + "px EmbeddedRoboto, sans-serif";
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillText(self.z.label, bitmapSize.width * self.z.at, cy * vr);
              }
            });
          } };
        },
      }];
    }
  }
  for (const z of spec.zones) series.attachPrimitive(new Zone(z));
  for (const l of spec.lines) series.createPriceLine({ price: l.price, color: l.color, lineWidth: 2, lineStyle: LineStyle.Dashed, axisLabelVisible: true, title: l.title });

  chart.timeScale().fitContent();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  window.__ready = true;
})().catch((e) => { window.__error = String(e && e.stack || e); });
</script></body></html>`;
}

export async function renderTradingViewPng(spec: TvChartSpec): Promise<Buffer> {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 2 });
    await page.setContent(buildHtml(spec), { waitUntil: "load" });
    await page.waitForFunction("window.__ready === true || window.__error", { timeout: 20000 });
    const err = await page.evaluate("window.__error");
    if (err) throw new Error(`chart page error: ${err}`);
    const shot = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
    return Buffer.from(shot);
  } finally {
    await browser.close();
  }
}

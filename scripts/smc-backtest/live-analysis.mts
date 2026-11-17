// Analisi H4 "adesso" con candele Binance XAUUSDT (al posto di TwelveData, che qui non ha la chiave) e profilo di volume reale.
import { analyze } from "../../src/lib/smc/engine";
import { volumeProfile } from "../../src/lib/smc/volumeProfile";
import { confluenceBlock } from "../../src/lib/smc/confluence";
import { describe } from "../../src/lib/smc/describe";
import { SYMBOLS } from "../../src/lib/smc/symbols";
const rows: string[][] = await (await fetch("https://fapi.binance.com/fapi/v1/klines?symbol=XAUUSDT&interval=4h&limit=320")).json();
const cs = rows.map((r) => ({ t: +r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4] }));
console.log("ultima candela", new Date(cs[cs.length - 1].t).toISOString(), "prezzo", cs[cs.length - 1].c);
const res = analyze(cs, "H4");
if ("error" in res) { console.log("ERRORE", res.error); process.exit(0); }
res.volumeProfile = await volumeProfile(SYMBOLS.XAUUSD, "daily", cs, res.atr);
console.log(JSON.stringify({ dir: res.dir, quality: res.quality, score: res.score, checks: res.checks, atr: res.atr, structure: res.structure, liquidity: res.liquidity, sweep: res.sweep, range: res.range, zone: res.zone, plan: res.plan, target: res.target, ict: res.ict, vp: res.volumeProfile }, null, 1));
console.log(confluenceBlock(res, SYMBOLS.XAUUSD));
console.log(describe(res, "it", "H4", SYMBOLS.XAUUSD).steps.map((s) => s.h + ": " + s.p).join("\n"));
if (process.env.PNG) {
  const { renderSmcChartPng } = await import("../../src/lib/smc/chartImage");
  const { writeFileSync } = await import("fs");
  writeFileSync(process.env.PNG, await renderSmcChartPng(res, "H4", SYMBOLS.XAUUSD));
}

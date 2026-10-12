// Prova del blocco "perche' qui": ultima analisi H4 dai dati locali + profilo di volume reale da Binance.
import { readFileSync } from "fs";
import { analyze } from "../../src/lib/smc/engine";
import { aggregate } from "../../src/lib/smc/sequence";
import { volumeProfile } from "../../src/lib/smc/volumeProfile";
import { confluenceBlock } from "../../src/lib/smc/confluence";
import { SYMBOLS } from "../../src/lib/smc/symbols";
const raw: number[][] = JSON.parse(readFileSync(new URL("./xau5m.json", import.meta.url), "utf8"));
const c5 = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4] }));
const h4 = aggregate(c5, 4 * 3600e3);
const res = analyze(h4, "H4");
console.log("ultima candela dati:", new Date(h4[h4.length - 1].t).toISOString());
if ("error" in res) { console.log(res.error); process.exit(0); }
const spot = h4[h4.length - 1].c;
res.volumeProfile = await volumeProfile(SYMBOLS.XAUUSD, "daily", h4, res.atr);
console.log(res.dir, "zona", res.zone, "ict", res.ict, "vp", res.volumeProfile, "spot", spot);
const b = confluenceBlock(res, SYMBOLS.XAUUSD); console.log("\n" + b + "\n\nlunghezza blocco:", b.length);
const t = await volumeProfile(SYMBOLS.GBPUSD, "daily", h4, res.atr); console.log("GBPUSD (profilo per tempo):", t);
if (process.env.PNG) {
  const { renderSmcChartPng } = await import("../../src/lib/smc/chartImage");
  const { writeFileSync } = await import("fs");
  // POC riportato nel range dei dati locali (vecchi): solo per vedere come appare la linea
  res.volumeProfile = { poc: res.zone.lo + 5, vah: res.zone.hi, val: res.zone.lo, source: "volume" };
  writeFileSync(process.env.PNG, await renderSmcChartPng(res, "H4", SYMBOLS.XAUUSD));
}

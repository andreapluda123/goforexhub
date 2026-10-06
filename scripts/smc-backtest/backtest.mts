import { readFileSync } from "fs";
import { analyze } from "../../src/lib/smc/engine";
import { aggregate, runSequence, SEQ } from "../../src/lib/smc/sequence";

const raw: number[][] = JSON.parse(readFileSync(new URL("./xau5m.json", import.meta.url), "utf8"));
const c5 = raw.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4] }));
const closed = (t: number) => { const d = new Date(t); const w = d.getUTCDay(), h = d.getUTCHours(); return w === 6 || (w === 5 && h >= 21) || (w === 0 && h < 22); };
const days = (c5[c5.length - 1].t - c5[0].t) / 86400e3;

type R = { t: number; dir: string; r: number; tag?: string };
function stats(label: string, rs: R[], extra = "") {
  const n = rs.length;
  if (!n) { console.log(label.padEnd(34), "nessun trade", extra); return; }
  const wins = rs.filter((x) => x.r > 0).length;
  const tot = rs.reduce((a, x) => a + x.r, 0);
  const gp = rs.filter((x) => x.r > 0).reduce((a, x) => a + x.r, 0), gl = -rs.filter((x) => x.r < 0).reduce((a, x) => a + x.r, 0);
  let eq = 0, peak = 0, dd = 0, streak = 0, ms = 0;
  for (const x of rs) { eq += x.r; peak = Math.max(peak, eq); dd = Math.max(dd, peak - eq); streak = x.r < 0 ? streak + 1 : 0; ms = Math.max(ms, streak); }
  console.log(label.padEnd(34), `trade ${String(n).padStart(3)} | win ${(100 * wins / n).toFixed(0).padStart(3)}% | R medio ${(tot / n).toFixed(2).padStart(6)} | R totale ${tot.toFixed(1).padStart(6)} | PF ${gl ? (gp / gl).toFixed(2) : "inf"} | maxDD ${dd.toFixed(1)}R | serie neg. max ${ms}`, extra);
}

// ---------------- nuovo modello ----------------
const seq = runSequence(c5);
const filled = seq.filter((t) => t.filledAt !== null && !closed(t.filledAt));
console.log(`Dati: ${c5.length} candele 5M, ${days.toFixed(0)} giorni (${new Date(c5[0].t).toISOString().slice(0,10)} -> ${new Date(c5[c5.length-1].t).toISOString().slice(0,10)})`);
console.log(`\n== NUOVO MODELLO H4/H1/5M ==`);
console.log(`ordini piazzati: ${seq.length} | eseguiti: ${filled.length} | non eseguiti (annullati/scaduti): ${seq.length - seq.filter(t => t.filledAt !== null).length}`);
const oc: Record<string, number> = {}; filled.forEach((t) => (oc[t.outcome] = (oc[t.outcome] || 0) + 1)); console.log("esiti:", JSON.stringify(oc));
stats("lordo (senza spread)", filled.map((t) => ({ t: t.filledAt!, dir: t.dir, r: t.rGross })));
stats("netto (spread 0,30$)", filled.map((t) => ({ t: t.filledAt!, dir: t.dir, r: t.rNet })));
stats("  solo BUY (netto)", filled.filter((t) => t.dir === "long").map((t) => ({ t: t.filledAt!, dir: t.dir, r: t.rNet })));
stats("  solo SELL (netto)", filled.filter((t) => t.dir === "short").map((t) => ({ t: t.filledAt!, dir: t.dir, r: t.rNet })));
const risks = filled.map((t) => t.risk).sort((a, b) => a - b); if (risks.length) console.log(`rischio per trade (\$): min ${risks[0].toFixed(1)} | mediana ${risks[risks.length >> 1].toFixed(1)} | max ${risks[risks.length - 1].toFixed(1)}`);
const byMonth: Record<string, number[]> = {}; filled.forEach((t) => { const m = new Date(t.filledAt!).toISOString().slice(0, 7); (byMonth[m] ||= []).push(t.rNet); });
console.log("per mese (n, R netto):", Object.entries(byMonth).map(([m, a]) => `${m}: ${a.length}, ${a.reduce((x, y) => x + y, 0).toFixed(1)}R`).join(" | "));
console.log("ultimi 5 trade:"); filled.slice(-5).forEach((t) => console.log("  ", new Date(t.filledAt!).toISOString().slice(0, 16), t.dir, "entry", t.entry.toFixed(2), "sl", t.sl.toFixed(2), "tp1", t.tp1.toFixed(2), "->", t.outcome, t.rNet.toFixed(2) + "R"));

// ---------------- baseline: motore attuale ----------------
const h4all = aggregate(c5, 4 * 3600e3);
function h4At(t: number) {
  const bucket = Math.floor(t / (4 * 3600e3)) * 4 * 3600e3;
  const done = h4all.filter((c) => c.t + 4 * 3600e3 <= t);
  const part = c5.filter((c) => c.t >= bucket && c.t < t + 300e3);
  const arr = done.slice(-299);
  if (part.length) arr.push({ t: bucket, o: part[0].o, h: Math.max(...part.map((c) => c.h)), l: Math.min(...part.map((c) => c.l)), c: part[part.length - 1].c });
  return arr;
}
function baseline(minScore: number) {
  const out: R[] = [];
  let busyUntil = 0; let lastKey = "";
  const start = c5.findIndex((c) => c.t >= c5[0].t + 20 * 86400e3);
  let startIdx = start;
  // indice veloce: candele H4 completate in anticipo
  const idxByT = new Map<number, number>(); c5.forEach((c, i) => idxByT.set(c.t, i));
  for (let i = startIdx; i < c5.length; i += 6) { // ogni 30 minuti
    const c = c5[i]; const now = c.t + 300e3;
    if (now < busyUntil || closed(now)) continue;
    const res: any = analyze(h4At(now - 300e3 + 300e3 - 1) as any, "H4");
    if ("error" in res || res.atr < 2 || res.score < minScore) continue;
    const key = `${res.plan.type}|${res.dir}|${res.plan.entry.toFixed(2)}|${res.plan.sl.toFixed(2)}|${res.plan.tp.toFixed(2)}`;
    if (key === lastKey) continue;
    lastKey = key;
    const long = res.dir === "long"; const entry = res.plan.entry, sl = res.plan.sl, tp = res.plan.tp, risk = Math.abs(entry - sl);
    const ttl = now + 9 * 3600e3; let filled = res.plan.type === "market"; let j = i + 1; let result: number | null = null; let end = now;
    for (; j < c5.length; j++) {
      const k = c5[j];
      if (!filled) {
        if (k.t >= ttl) { end = k.t; break; }
        if (long ? k.l <= sl || k.h >= tp : k.h >= sl || k.l <= tp) { end = k.t; break; }
        if (long ? k.l <= entry : k.h >= entry) filled = true; else continue;
      }
      if (long ? k.l <= sl : k.h >= sl) { result = -1; end = k.t + 300e3; break; }
      if (long ? k.h >= tp : k.l <= tp) { result = 2; end = k.t + 300e3; break; }
      if (k.t - now > 72 * 3600e3) { result = (long ? k.c - entry : entry - k.c) / risk; end = k.t + 300e3; break; }
    }
    busyUntil = end;
    if (result !== null) out.push({ t: now, dir: res.dir, r: result - 0.3 / risk, tag: String(res.score) });
  }
  return out;
}
console.log(`\n== MOTORE ATTUALE (H4, TP 1:2, spread 0,30$) ==`);
for (const m of [0, 3, 4, 5, 6]) stats(`punteggio >= ${m}`, baseline(m));

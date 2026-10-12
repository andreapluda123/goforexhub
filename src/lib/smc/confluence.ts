import type { Locale } from "@/i18n/config";
import type { SmcResult } from "./engine";
import { SYMBOLS, type SmcSymbol } from "./symbols";

// Le quattro letture dello stesso scenario (ICT, SMC, volume profile, liquidita'): ognuna ok = allineata al trade.
// Sono informazioni in piu' rispetto ai 6 controlli del motore e NON ne cambiano il punteggio.
export interface ConfluenceItem {
  key: "ict" | "smc" | "vp" | "liquidity";
  name: string;
  ok: boolean;
  text: string;
}

export function confluence(r: SmcResult, locale: Locale = "it", sym: SmcSymbol = SYMBOLS.XAUUSD): ConfluenceItem[] {
  const it = locale === "it";
  const f = (n: number) => n.toFixed(sym.decimals);
  const long = r.dir === "long";
  const dirTxt = it ? (long ? "rialzista" : "ribassista") : long ? "bullish" : "bearish";
  const items: ConfluenceItem[] = [];

  // ICT
  const { mss, displacement, ote } = r.ict;
  const ictParts: string[] = [];
  if (mss === "MSS") ictParts.push(it ? `Market Structure Shift ${dirTxt}` : `${dirTxt} Market Structure Shift`);
  else if (mss === "BOS") ictParts.push(it ? `rottura di struttura ${dirTxt} (continuazione)` : `${dirTxt} break of structure (continuation)`);
  if (mss) ictParts.push(displacement ? (it ? "con displacement forte" : "with strong displacement") : it ? "senza displacement netto" : "without clear displacement");
  if (ote) ictParts.push(it ? "zona nell'OTE 62-79%" : "zone inside the 62-79% OTE");
  items.push({
    key: "ict",
    name: "ICT",
    ok: mss !== null,
    text: ictParts.length ? ictParts.join(", ") : it ? "nessuna rottura di struttura recente nella direzione del trade" : "no recent structure break in the trade direction",
  });

  // SMC
  const kind = it
    ? { FVG: "Fair Value Gap", OB: "order block", "FVG+OB": "order block + Fair Value Gap", OTE: "zona OTE dell'ultimo impulso" }[r.zone.kind]
    : { FVG: "Fair Value Gap", OB: "order block", "FVG+OB": "order block + Fair Value Gap", OTE: "OTE zone of the latest impulse" }[r.zone.kind];
  const side = r.range.zone === "discount" ? (it ? "discount" : "discount") : "premium";
  const proper = (long && r.range.zone === "discount") || (!long && r.range.zone === "premium");
  items.push({
    key: "smc",
    name: "SMC",
    ok: r.zone.kind !== "OTE",
    text: it
      ? `${long ? "zona di domanda" : "zona di offerta"} (${kind}) ${f(r.zone.lo)}–${f(r.zone.hi)}${proper ? `, in ${side}` : ""}`
      : `${long ? "demand zone" : "supply zone"} (${kind}) ${f(r.zone.lo)}–${f(r.zone.hi)}${proper ? `, in ${side}` : ""}`,
  });

  // Volume profile
  const vp = r.volumeProfile;
  if (vp) {
    const pad = 0.3 * r.atr;
    const aligned = vp.poc >= r.zone.lo - pad && vp.poc <= r.zone.hi + pad;
    const src = vp.source === "time" ? (it ? " (profilo per tempo, senza volumi)" : " (time profile, no volume)") : "";
    items.push({
      key: "vp",
      name: "Volume Profile",
      ok: aligned,
      text: aligned
        ? it ? `POC a ${f(vp.poc)} allineato alla zona${src}` : `POC at ${f(vp.poc)} lines up with the zone${src}`
        : it ? `POC a ${f(vp.poc)}, fuori dalla zona${src}` : `POC at ${f(vp.poc)}, outside the zone${src}`,
    });
  }

  // Liquidita'
  const sweepOk = r.sweep && ((long && r.sweep.side === "sell-side") || (!long && r.sweep.side === "buy-side"));
  const liqParts: string[] = [];
  if (sweepOk && r.sweep) liqParts.push(it ? `liquidità ${r.sweep.side === "sell-side" ? "sotto" : "sopra"} ${f(r.sweep.level)} già presa` : `liquidity ${r.sweep.side === "sell-side" ? "below" : "above"} ${f(r.sweep.level)} already taken`);
  if (r.target) liqParts.push(it ? `obiettivo ${r.target.label} a ${f(r.target.level)}` : `target ${r.target.label} at ${f(r.target.level)}`);
  items.push({
    key: "liquidity",
    name: it ? "Liquidità" : "Liquidity",
    ok: liqParts.length > 0,
    text: liqParts.length ? liqParts.join(", ") : it ? "nessun obiettivo di liquidità chiaro" : "no clear liquidity target",
  });
  return items;
}

// Blocco per il post Telegram (testo semplice, da passare per escapeHtml).
export function confluenceBlock(r: SmcResult, sym: SmcSymbol): string {
  const items = confluence(r, "it", sym);
  const n = items.filter((i) => i.ok).length;
  return `🧩 PERCHÉ QUI (${n}/${items.length} confluenze)\n` + items.map((i) => `${i.ok ? "✅" : "▫️"} ${i.name}: ${i.text}`).join("\n");
}

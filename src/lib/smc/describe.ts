import type { Locale } from "@/i18n/config";
import type { SmcResult } from "./engine";
import { SYMBOLS, type SmcSymbol } from "./symbols";
import { confluence } from "./confluence";

const checkLabelsFor = (locale: Locale, tf: string): Record<Locale, Record<string, string>>["it"] =>
  locale === "it"
    ? {
        trend: `Struttura ${tf} chiara (massimi/minimi coerenti)`,
        event: "Ultima rottura di struttura nella direzione del trade",
        sweep: "Presa di liquidità recente a favore del trade",
        confluence: "Area con confluenza (FVG + order block)",
        zone: "Ingresso in discount (acquisti) o premium (vendite)",
        target: "Il target 1:2 coincide con un'area di liquidità",
      }
    : {
        trend: `Clear ${tf} structure (consistent highs/lows)`,
        event: "Latest break of structure in the trade direction",
        sweep: "Recent liquidity sweep in favour of the trade",
        confluence: "Area with confluence (FVG + order block)",
        zone: "Entry in discount (buys) or premium (sells)",
        target: "The 1:2 target lines up with a liquidity area",
      };

export function checkLabels(locale: Locale, timeframe: string = "H1") {
  return checkLabelsFor(locale, timeframe);
}

export interface Described {
  title: string;
  quality: string;
  steps: { h: string; p: string }[];
  plan: { label: string; value: string }[];
  sizeNote: string;
  invalidation: string;
}

export function describe(r: SmcResult, locale: Locale, timeframe: string = "H1", sym: SmcSymbol = SYMBOLS.XAUUSD): Described {
  const f = (n: number) => n.toFixed(sym.decimals);
  const it = locale === "it";
  const long = r.dir === "long";
  const s = r.structure;
  const trendTxt = it
    ? s.trend === "up" ? "rialzista (massimi e minimi crescenti)" : s.trend === "down" ? "ribassista (massimi e minimi decrescenti)" : "laterale/di transizione"
    : s.trend === "up" ? "bullish (higher highs and higher lows)" : s.trend === "down" ? "bearish (lower highs and lower lows)" : "sideways/transitional";
  const evt = s.lastEvent
    ? it
      ? `L'ultima rottura è un ${s.lastEvent.kind} ${s.lastEvent.dir === "up" ? "rialzista, con chiusura sopra" : "ribassista, con chiusura sotto"} ${f(s.lastEvent.level)}.`
      : `The latest break is a ${s.lastEvent.dir === "up" ? "bullish" : "bearish"} ${s.lastEvent.kind} through ${f(s.lastEvent.level)}.`
    : "";
  const prot = s.protectedLevel !== null
    ? it ? ` Il livello che invaliderebbe la lettura è ${f(s.protectedLevel)}.` : ` The level that would invalidate the reading is ${f(s.protectedLevel)}.`
    : "";

  const lq = r.liquidity;
  const levels: string[] = [];
  if (lq.pdh) levels.push(`${it ? "massimo di ieri" : "previous day high"} ${f(lq.pdh)}`);
  if (lq.pdl) levels.push(`${it ? "minimo di ieri" : "previous day low"} ${f(lq.pdl)}`);
  if (lq.asiaH && lq.asiaL) levels.push(`${it ? "range asiatico" : "Asian range"} ${f(lq.asiaL)}–${f(lq.asiaH)}`);
  const opposing = r.sweep && ((r.dir === "long" && r.sweep.side === "buy-side") || (r.dir === "short" && r.sweep.side === "sell-side"));
  const sweepTxt = r.sweep
    ? it
      ? ` Di recente il prezzo ha preso la liquidità ${r.sweep.side === "buy-side" ? "sopra" : "sotto"} ${f(r.sweep.level)} (${r.sweep.barsAgo === 0 ? "sull'ultima candela" : `${r.sweep.barsAgo} candele fa`}) e poi è rientrato.${opposing ? " Attenzione: è uno sweep in direzione opposta al trade, quindi la solidità del setup ne risente." : ""}`
      : ` Recently price took liquidity ${r.sweep.side === "buy-side" ? "above" : "below"} ${f(r.sweep.level)} (${r.sweep.barsAgo === 0 ? "on the last candle" : `${r.sweep.barsAgo} candles ago`}) and then returned.${opposing ? " Caution: this sweep points against the trade direction, which lowers the setup's strength." : ""}`
    : it ? " Non ci sono sweep recenti evidenti." : " There are no obvious recent sweeps.";

  const rg = r.range;
  const zoneKind: Record<string, string> = it
    ? { FVG: "un Fair Value Gap", OB: "un order block", "FVG+OB": "un Fair Value Gap sovrapposto a un order block", OTE: "una zona OTE (62-79%) dell'ultimo impulso" }
    : { FVG: "a Fair Value Gap", OB: "an order block", "FVG+OB": "a Fair Value Gap overlapping an order block", OTE: "an OTE zone (62-79%) of the latest impulse" };

  const steps = [
    {
      h: it ? `1. Struttura sull'${timeframe}` : `1. ${timeframe} structure`,
      p: it ? `La struttura è ${trendTxt}. ${evt}${prot}` : `Structure is ${trendTxt}. ${evt}${prot}`,
    },
    {
      h: it ? "2. Liquidità" : "2. Liquidity",
      p: `${levels.length ? (it ? "Livelli da tenere d'occhio: " : "Levels to watch: ") + levels.join("; ") + "." : ""}${sweepTxt}`,
    },
    {
      h: it ? "3. Premium e discount" : "3. Premium and discount",
      p: it
        ? `Il range di riferimento va da ${f(rg.lo)} a ${f(rg.hi)} (equilibrio ${f(rg.eq)}). Il prezzo (${f(r.price)}) è in ${rg.zone === "premium" ? "premium (zona cara)" : "discount (zona economica)"}.`
        : `The reference range runs from ${f(rg.lo)} to ${f(rg.hi)} (equilibrium ${f(rg.eq)}). Price (${f(r.price)}) is in ${rg.zone === "premium" ? "premium (expensive zone)" : "discount (cheap zone)"}.`,
    },
    {
      h: it ? "4. Area d'interesse" : "4. Area of interest",
      p: it
        ? `L'area scelta è ${zoneKind[r.zone.kind]} tra ${f(r.zone.lo)} e ${f(r.zone.hi)}, nella direzione del bias ${long ? "rialzista" : "ribassista"}.`
        : `The chosen area is ${zoneKind[r.zone.kind]} between ${f(r.zone.lo)} and ${f(r.zone.hi)}, in the direction of the ${long ? "bullish" : "bearish"} bias.`,
    },
    {
      h: it ? "5. Il trade" : "5. The trade",
      p: it
        ? `${r.plan.type === "market" ? "Il prezzo è già dentro l'area: ingresso a mercato." : `Si attende il ritorno del prezzo nell'area: ordine ${long ? "Buy Limit" : "Sell Limit"}.`} Stop loss oltre l'area${r.sweep ? " e oltre lo sweep" : ""}, con un margine di sicurezza; target a 2 volte il rischio.${r.target ? ` La prossima area di liquidità nella direzione del trade è ${r.target.label} a ${f(r.target.level)}.` : ""}`
        : `${r.plan.type === "market" ? "Price is already inside the area: market entry." : `Wait for price to return into the area: ${long ? "Buy Limit" : "Sell Limit"} order.`} Stop loss beyond the area${r.sweep ? " and the sweep" : ""}, with a safety margin; target at 2 times the risk.${r.target ? ` The next liquidity area in the trade direction is ${r.target.label} at ${f(r.target.level)}.` : ""}`,
    },
    {
      h: it ? "6. Confluenze: ICT, SMC, Volume Profile" : "6. Confluences: ICT, SMC, Volume Profile",
      p: confluence(r, locale, sym).map((c) => `${c.ok ? "✅" : "▫️"} ${c.name}: ${c.text}.`).join(" "),
    },
  ];

  const pl = r.plan;
  const risk$ = 1000 * 0.01;
  const lots = risk$ / (pl.risk * 100);
  const plan = [
    { label: it ? "Direzione" : "Direction", value: long ? (it ? "Acquisto (long)" : "Buy (long)") : (it ? "Vendita (short)" : "Sell (short)") },
    { label: it ? "Tipo di ordine" : "Order type", value: pl.type === "market" ? (it ? "A mercato" : "Market") : long ? "Buy Limit" : "Sell Limit" },
    { label: it ? "Ingresso" : "Entry", value: f(pl.entry) },
    { label: "Stop loss", value: `${f(pl.sl)} (${f(pl.risk)} $)` },
    { label: "Take profit", value: `${f(pl.tp)} (${f(pl.risk * 2)} $)` },
    { label: it ? "Rapporto rischio/rendimento" : "Risk/reward", value: "1 : 2" },
  ];
  const sizeNote = sym.id !== "XAUUSD"
    ? it
      ? "Dimensiona la posizione sul rischio, non sul guadagno sperato: con un conto da 1.000 $ e rischio 1% la perdita massima allo stop deve restare entro 10 $. Usa il calcolatore di lotti per il tuo caso."
      : "Size the position on risk, not on hoped-for profit: with a $1,000 account and 1% risk, the maximum loss at the stop should stay within $10. Use the lot size calculator for your case."
    : it
    ? `Esempio di dimensione: con un conto da 1.000 $ e rischio 1% (10 $), lo stop di ${f(pl.risk)} $ corrisponde a circa ${lots.toFixed(2)} lotti (contratto da 100 once; controlla le specifiche del tuo broker). Usa il calcolatore di lotti per il tuo caso.`
    : `Sizing example: with a $1,000 account and 1% risk ($10), a stop of $${f(pl.risk)} corresponds to about ${lots.toFixed(2)} lots (100-ounce contract; check your broker's specs). Use the lot size calculator for your case.`;
  const invalidation = it
    ? `Idea annullata se il prezzo chiude oltre ${f(pl.invalidation)} prima di essere entrato, o se l'ordine non viene eseguito entro le ${pl.validUntil}.`
    : `Idea cancelled if price closes beyond ${f(pl.invalidation)} before you're filled, or if the order isn't filled by ${pl.validUntil}.`;

  return {
    title: it ? `${sym.name} ${timeframe}: scenario ${long ? "rialzista" : "ribassista"}` : `${sym.name} ${timeframe}: ${long ? "bullish" : "bearish"} scenario`,
    quality: it ? { high: "Alta", medium: "Media", low: "Bassa" }[r.quality] : { high: "High", medium: "Medium", low: "Low" }[r.quality],
    steps,
    plan,
    sizeNote,
    invalidation,
  };
}

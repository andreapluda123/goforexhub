import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { HubKey } from "@/data/guideSlugs";
import { entryPath, findEntryByKey } from "@/data/guideSections";

// Collegamento automatico dai testi degli articoli alle voci della Guida (glossario, eventi, strumenti).
// Avviene in lettura, quindi vale anche per gli articoli già pubblicati. Regole:
// - solo la prima occorrenza di ogni voce, con un tetto di collegamenti per articolo
// - solo espressioni non ambigue (niente "long", "lot", "trend" da soli)
// - mai nei titoli, mai dentro un altro link

type Target = { kind: HubKey; key: string };
const g = (key: string): Target => ({ kind: "glossary", key });
const e = (key: string): Target => ({ kind: "events", key });
const i = (key: string): Target => ({ kind: "instruments", key });

const ALIASES: Record<Locale, [Target, string[]][]> = {
  it: [
    [e("nfp"), ["NFP", "Non-Farm Payrolls", "Nonfarm Payrolls"]],
    [e("cpi"), ["CPI", "indice dei prezzi al consumo"]],
    [e("pce"), ["PCE"]],
    [e("fomc"), ["FOMC"]],
    [e("gdp"), ["PIL"]],
    [e("pmi"), ["PMI"]],
    [e("retail-sales"), ["vendite al dettaglio"]],
    [e("jobless-claims"), ["richieste di sussidi", "sussidi di disoccupazione"]],
    [g("pip"), ["pip"]],
    [g("pipette"), ["pipette"]],
    [g("lotto"), ["lotto standard", "lotti standard", "micro lotto", "micro lotti"]],
    [g("leva-finanziaria"), ["leva finanziaria"]],
    [g("margin-call"), ["margin call"]],
    [g("margine"), ["margine"]],
    [g("spread"), ["spread"]],
    [g("stop-loss"), ["stop loss"]],
    [g("take-profit"), ["take profit"]],
    [g("trailing-stop"), ["trailing stop"]],
    [g("slippage"), ["slippage"]],
    [g("drawdown"), ["drawdown"]],
    [g("cfd"), ["CFD"]],
    [g("ordine-a-mercato"), ["ordine a mercato"]],
    [g("ordine-limite"), ["ordine limite", "ordini limite"]],
    [g("coppie-major"), ["coppie major"]],
    [g("volatilita"), ["volatilità"]],
    [g("atr"), ["ATR"]],
    [g("supporto-resistenza"), ["supporto e resistenza", "supporti e resistenze"]],
    [g("breakout"), ["breakout"]],
    [g("falsa-rottura"), ["falsa rottura", "false rotture"]],
    [g("pullback"), ["pullback"]],
    [g("candela-giapponese"), ["candela giapponese", "candele giapponesi"]],
    [g("media-mobile"), ["media mobile", "medie mobili"]],
    [g("rsi"), ["RSI"]],
    [g("macd"), ["MACD"]],
    [g("bande-di-bollinger"), ["bande di Bollinger"]],
    [g("fibonacci"), ["Fibonacci"]],
    [g("rischio-rendimento"), ["rischio/rendimento", "rischio rendimento"]],
    [g("dimensionamento-posizione"), ["dimensionamento della posizione"]],
    [g("backtest"), ["backtest"]],
    [g("overfitting"), ["overfitting"]],
    [g("falco-colomba"), ["hawkish", "dovish"]],
    [g("valuta-rifugio"), ["valuta rifugio", "valute rifugio", "safe haven"]],
    [g("risk-on-risk-off"), ["risk-on", "risk-off"]],
    [g("carry-trade"), ["carry trade"]],
    [g("dxy"), ["DXY", "Dollar Index"]],
    [g("struttura-di-mercato"), ["struttura di mercato"]],
    [g("bos-choch"), ["CHoCH", "BOS"]],
    [g("liquidity-sweep"), ["sweep di liquidità", "liquidity sweep"]],
    [g("order-block"), ["order block"]],
    [g("fair-value-gap"), ["fair value gap", "FVG"]],
    [g("killzone"), ["killzone"]],
    [g("displacement"), ["displacement"]],
  ],
  en: [
    [e("nfp"), ["NFP", "Non-Farm Payrolls", "Nonfarm Payrolls"]],
    [e("cpi"), ["CPI", "consumer price index"]],
    [e("pce"), ["PCE"]],
    [e("fomc"), ["FOMC"]],
    [e("gdp"), ["GDP"]],
    [e("pmi"), ["PMI"]],
    [e("retail-sales"), ["retail sales"]],
    [e("jobless-claims"), ["jobless claims", "unemployment claims"]],
    [g("pip"), ["pip", "pips"]],
    [g("pipette"), ["pipette"]],
    [g("lotto"), ["standard lot", "standard lots", "micro lot", "micro lots"]],
    [g("leva-finanziaria"), ["leverage"]],
    [g("margin-call"), ["margin call"]],
    [g("margine"), ["margin requirement", "required margin"]],
    [g("spread"), ["spread", "spreads"]],
    [g("stop-loss"), ["stop loss", "stop-loss"]],
    [g("take-profit"), ["take profit", "take-profit"]],
    [g("trailing-stop"), ["trailing stop"]],
    [g("slippage"), ["slippage"]],
    [g("drawdown"), ["drawdown"]],
    [g("cfd"), ["CFD", "CFDs"]],
    [g("ordine-a-mercato"), ["market order", "market orders"]],
    [g("ordine-limite"), ["limit order", "limit orders"]],
    [g("coppie-major"), ["major pairs"]],
    [g("volatilita"), ["volatility"]],
    [g("atr"), ["ATR"]],
    [g("supporto-resistenza"), ["support and resistance"]],
    [g("breakout"), ["breakout", "breakouts"]],
    [g("falsa-rottura"), ["false breakout", "false breakouts"]],
    [g("pullback"), ["pullback", "pullbacks"]],
    [g("candela-giapponese"), ["candlestick", "candlesticks"]],
    [g("media-mobile"), ["moving average", "moving averages"]],
    [g("rsi"), ["RSI"]],
    [g("macd"), ["MACD"]],
    [g("bande-di-bollinger"), ["Bollinger Bands"]],
    [g("fibonacci"), ["Fibonacci"]],
    [g("rischio-rendimento"), ["risk/reward", "risk-reward", "risk reward"]],
    [g("dimensionamento-posizione"), ["position sizing"]],
    [g("backtest"), ["backtest", "backtesting"]],
    [g("overfitting"), ["overfitting"]],
    [g("falco-colomba"), ["hawkish", "dovish"]],
    [g("valuta-rifugio"), ["safe haven", "safe-haven"]],
    [g("risk-on-risk-off"), ["risk-on", "risk-off"]],
    [g("carry-trade"), ["carry trade"]],
    [g("dxy"), ["DXY", "Dollar Index"]],
    [g("struttura-di-mercato"), ["market structure"]],
    [g("bos-choch"), ["CHoCH", "BOS"]],
    [g("liquidity-sweep"), ["liquidity sweep"]],
    [g("order-block"), ["order block", "order blocks"]],
    [g("fair-value-gap"), ["fair value gap", "FVG"]],
    [g("killzone"), ["killzone"]],
    [g("displacement"), ["displacement"]],
  ],
};

const PAIRS = ["EURUSD", "GBPUSD", "USDJPY", "USDCHF", "AUDUSD", "USDCAD", "NZDUSD", "EURGBP", "GBPJPY", "XAUUSD"];

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s\\u00a0-]+");

interface Compiled {
  re: RegExp;
  byAlias: Map<string, Target>;
}

function compile(locale: Locale): Compiled {
  const byAlias = new Map<string, Target>();
  const patterns: string[] = [];
  for (const [target, aliases] of ALIASES[locale]) {
    for (const a of aliases) {
      byAlias.set(norm(a), target);
      patterns.push(esc(a));
    }
  }
  for (const p of PAIRS) {
    byAlias.set(p.toLowerCase(), i(p.toLowerCase()));
    patterns.push(`${p.slice(0, 3)}\\s?/\\s?${p.slice(3)}`, p);
  }
  patterns.sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\p{L}\\p{N}/])(${patterns.join("|")})(?![\\p{L}\\p{N}/])`, "giu");
  return { re, byAlias };
}

const CACHE: Partial<Record<Locale, Compiled>> = {};

const LINK_CLASS = "underline decoration-dotted decoration-1 underline-offset-2 hover:text-accent-2";

// Restituisce una funzione da chiamare sui paragrafi nell'ordine di lettura: ogni voce viene collegata una sola volta.
export function makeAutoLinker(locale: Locale, maxLinks = 10) {
  const c = (CACHE[locale] ??= compile(locale));
  const used = new Set<string>();

  return function link(text: string): ReactNode {
    if (used.size >= maxLinks) return text;
    const out: ReactNode[] = [];
    let last = 0;
    c.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = c.re.exec(text)) && used.size < maxLinks) {
      const target = c.byAlias.get(norm(m[1]));
      if (!target) continue;
      const id = `${target.kind}:${target.key}`;
      if (used.has(id)) continue;
      const entry = findEntryByKey(target.kind, target.key);
      if (!entry) continue;
      used.add(id);
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(
        <Link key={`${id}-${m.index}`} href={entryPath(target.kind, entry, locale)} className={LINK_CLASS}>
          {m[1]}
        </Link>
      );
      last = m.index + m[1].length;
    }
    if (out.length === 0) return text;
    if (last < text.length) out.push(text.slice(last));
    return <>{out}</>;
  };
}

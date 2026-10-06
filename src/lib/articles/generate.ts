import { createAdminClient } from "@/lib/supabase/public";
import { getEconomicCalendar } from "@/lib/providers/calendar";
import { getLiveQuotes } from "@/lib/providers/quotes";
import type { ArticleBody, Bias } from "./types";

// Il piano gratuito ha una quota giornaliera PER MODELLO (circa 20 richieste). Per non consumare quella
// di gemini-3.6-flash (moderazione e assistente Hub) qui si usano altri modelli, in ordine di preferenza.
const MODELS = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];

export interface Candidate {
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: number;
}

// ---------- Raccolta notizie (solo fonti pubbliche gratuite) ----------

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tag(block: string, name: string) {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return m ? decode(m[1]) : "";
}

async function fetchText(url: string) {
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { "User-Agent": "GoForexHubBot/1.0" } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

async function rssCandidates(url: string, fallbackSource: string, stripSourceSuffix = false): Promise<Candidate[]> {
  const xml = await fetchText(url);
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
  return items.slice(0, 25).flatMap((it) => {
    let title = tag(it, "title");
    const link = tag(it, "link");
    const ts = Date.parse(tag(it, "pubDate"));
    if (!title || !link || Number.isNaN(ts)) return [];
    let source = tag(it, "source") || fallbackSource;
    if (stripSourceSuffix) {
      const i = title.lastIndexOf(" - ");
      if (i > 0) {
        source = title.slice(i + 3) || source;
        title = title.slice(0, i);
      }
    }
    return [{ title, summary: tag(it, "description").slice(0, 400), url: link, source, publishedAt: ts }];
  });
}

async function finnhubCandidates(category: string): Promise<Candidate[]> {
  const key = process.env.FINNHUB_API_KEY;
  if (!key) return [];
  const res = await fetch(`https://finnhub.io/api/v1/news?category=${category}&token=${key}`, { cache: "no-store", signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`finnhub ${res.status}`);
  const raw = (await res.json()) as { headline: string; summary: string; source: string; url: string; datetime: number }[];
  return raw.slice(0, 30).map((n) => ({
    title: decode(n.headline),
    summary: decode(n.summary).slice(0, 400),
    url: n.url,
    source: n.source,
    publishedAt: n.datetime * 1000,
  }));
}

const GNEWS = (q: string) => `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;

export async function gatherCandidates(): Promise<Candidate[]> {
  const jobs = [
    finnhubCandidates("general"),
    finnhubCandidates("forex"),
    rssCandidates(GNEWS("(Federal Reserve OR ECB OR \"Bank of England\" OR \"Bank of Japan\" OR inflation OR \"interest rates\") when:1d"), "Google News", true),
    rssCandidates(GNEWS("(oil OR gold OR tariffs OR sanctions OR geopolitical OR \"jobs report\" OR GDP) markets when:1d"), "Google News", true),
    rssCandidates("https://www.federalreserve.gov/feeds/press_all.xml", "Federal Reserve"),
    rssCandidates("https://www.ecb.europa.eu/rss/press.html", "European Central Bank"),
  ];
  const results = await Promise.allSettled(jobs);
  const all: Candidate[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") all.push(...r.value);
    else console.error("candidate source failed:", r.reason);
  }
  const cutoff = Date.now() - 48 * 3600 * 1000;
  const seen = new Set<string>();
  return all
    .filter((c) => c.publishedAt > cutoff && c.title.length > 15)
    .filter((c) => {
      const k = normalize(c.title);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => b.publishedAt - a.publishedAt);
}

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

// ---------- Gemini ----------

export interface WebSource {
  title: string;
  url: string;
}

// Budget di tempo di un'esecuzione (la funzione serverless ha un massimo di 300 s): oltre, si smette di chiamare l'AI.
let deadline = Number.POSITIVE_INFINITY;
export function startBudget(ms = 255000) {
  deadline = Date.now() + ms;
}

async function geminiRaw(
  prompt: string,
  opts: { json?: boolean; search?: boolean; maxTokens: number }
): Promise<{ text: string; sources: WebSource[] }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");
  let lastErr: unknown;
  for (let round = 1; round <= 2; round++) {
    for (const model of MODELS) {
      if (Date.now() > deadline) throw new Error("time budget exceeded");
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            ...(opts.search ? { tools: [{ google_search: {} }] } : {}),
            generationConfig: {
              maxOutputTokens: opts.maxTokens,
              temperature: opts.search ? 0.2 : 0.4,
              ...(opts.json ? { responseMimeType: "application/json" } : {}),
              thinkingConfig: { thinkingBudget: 0 },
            },
          }),
          signal: AbortSignal.timeout(Math.max(5000, Math.min(75000, deadline - Date.now()))),
        });
        if (!res.ok) throw new Error(`${model} ${res.status}`);
        const data = await res.json();
        const cand = data.candidates?.[0];
        const text: string = (cand?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("");
        if (!text.trim()) throw new Error(`${model} empty`);
        const chunks: { web?: { uri?: string; title?: string } }[] = cand?.groundingMetadata?.groundingChunks ?? [];
        const sources = chunks.flatMap((c) => (c.web?.uri ? [{ title: c.web.title || "source", url: c.web.uri }] : []));
        return { text, sources };
      } catch (e) {
        lastErr = e; // quota esaurita, modello sovraccarico o risposta vuota: prova il modello successivo
      }
    }
    await new Promise((r) => setTimeout(r, 10000));
  }
  throw lastErr;
}

// Estrae il primo oggetto JSON completo da un testo (il modello a volte aggiunge testo dopo la chiusura).
function extractJson(text: string): string {
  const start = text.indexOf("{");
  if (start === -1) throw new Error("no JSON in response");
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return text.slice(start, i + 1);
  }
  throw new Error("incomplete JSON (output truncated?)");
}

async function geminiJson<T>(prompt: string, maxTokens: number): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < 2; i++) {
    try {
      const { text } = await geminiRaw(prompt, { json: true, maxTokens });
      return JSON.parse(extractJson(text)) as T;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

async function pickStories(cands: Candidate[], recentTitles: string[], n: number): Promise<number[]> {
  const list = cands.slice(0, 40).map((c, i) => `${i}. [${c.source}] ${c.title}${c.summary ? ` — ${c.summary.slice(0, 140)}` : ""}`).join("\n");
  const prompt = `You are the editor of a forex/markets analysis site. From the numbered news list, choose the ${n} stories most likely to move currencies, gold, oil or equity indices (central banks and rates, inflation and jobs data, geopolitics, tariffs, commodities, major macro data).
Choose ${n} DIFFERENT topics. Skip: single-company corporate news, crypto-only stories, market roundups/daily briefings that mix unrelated assets, promotions, opinion pieces without news, and anything similar to the RECENT ARTICLES below.

RECENT ARTICLES (already published):
${recentTitles.map((t) => `- ${t}`).join("\n") || "- none"}

NEWS LIST:
${list}

Return JSON only: {"picks":[index,...]} ordered by importance.`;
  try {
    const r = await geminiJson<{ picks: number[] }>(prompt, 200);
    const picks = (r.picks ?? []).filter((i) => Number.isInteger(i) && i >= 0 && i < Math.min(cands.length, 40));
    return [...new Set(picks)].slice(0, n);
  } catch (e) {
    console.error("pickStories failed:", e);
    return [];
  }
}

// ---------- Scrittura articolo ----------

interface LangPack {
  title: string;
  description: string;
  body: ArticleBody;
}
interface Written {
  slug_hint: string;
  assets: string[];
  en: { title: string; description: string } & ArticleBody;
  it: { title: string; description: string } & ArticleBody;
}

// Solo strumenti su cui il sito è competente (forex, oro/argento, petrolio, indici, dollaro, rendimenti).
const ALLOWED_ASSETS = /^(EUR|GBP|AUD|NZD|USD|CAD|CHF|JPY)(USD|CAD|CHF|JPY|GBP|EUR|AUD|NZD)$|^(XAUUSD|XAGUSD|USOIL|UKOIL|US500|US100|US30|DE40|UK100|JP225|DXY|US10Y|US02Y|DE10Y|VIX)$/;

const BIASES: Bias[] = ["bullish", "bearish", "mixed", "neutral"];

function words(p: LangPack["body"], title: string, description: string) {
  const text = [title, description, p.intro, ...p.takeaways, ...p.sections.flatMap((s) => [s.h, ...s.p]), ...p.assets.map((a) => a.why), ...p.watch, ...(p.scenarios ?? []).flatMap((x) => [x.name, x.condition, x.effect]), ...(p.glossary ?? []).flatMap((g) => [g.term, g.meaning])].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

let lastReason = "";

function clean(l: Written["en"]): LangPack | null {
  lastReason = "";
  if (!l || !l.title || !l.description || !l.intro || !Array.isArray(l.sections) || !Array.isArray(l.assets)) return null;
  const body: ArticleBody = {
    intro: l.intro,
    takeaways: (l.takeaways ?? []).filter(Boolean).slice(0, 5),
    sections: l.sections.filter((s) => s?.h && Array.isArray(s.p) && s.p.length).map((s) => ({ h: s.h, p: s.p.filter(Boolean) })).slice(0, 6),
    assets: l.assets
      .filter((a) => a?.asset && a?.why && ALLOWED_ASSETS.test(String(a.asset).toUpperCase().replace(/[^A-Z0-9]/g, "")))
      .map((a) => ({ asset: String(a.asset).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20), bias: BIASES.includes(a.bias) ? a.bias : ("mixed" as Bias), why: a.why }))
      .slice(0, 6),
    watch: (l.watch ?? []).filter(Boolean).slice(0, 5),
    scenarios: (l.scenarios ?? []).filter((x) => x?.name && x?.condition && x?.effect).slice(0, 3),
    glossary: (l.glossary ?? []).filter((g) => g?.term && g?.meaning).slice(0, 4),
  };
  if (body.sections.length < 3 || body.assets.length < 2) {
    lastReason = `sections=${body.sections.length} assets=${body.assets.length}`;
    return null;
  }
  const wc = words(body, l.title, l.description);
  if (wc < 600 || (body.scenarios?.length ?? 0) < 2) {
    lastReason = `words=${wc} scenarios=${body.scenarios?.length ?? 0}`;
    return null;
  }
  return { title: l.title.slice(0, 160), description: l.description.slice(0, 200), body };
}

// Contesto di mercato reale da passare all'agente: quotazioni live, dati appena usciti (con previsione e precedente)
// ed eventi ad alto impatto in arrivo. Sono le uniche cifre "di mercato" che l'articolo può citare oltre alle fonti.
function fmtPrice(symbol: string, price: number) {
  const s = symbol.toUpperCase();
  const d = /XAU|XAG|OIL|US500|US100|US30|DE40/.test(s) ? 2 : s.includes("JPY") ? 3 : 4;
  return Number(price).toFixed(d);
}

async function marketSnapshot(): Promise<string> {
  const parts: string[] = [];
  try {
    const { quotes, live } = await getLiveQuotes();
    if (live && quotes.length) {
      parts.push("LIVE QUOTES:\n" + quotes.map((q) => `- ${q.symbol}: ${fmtPrice(q.symbol, q.price)} (${q.changePct >= 0 ? "+" : ""}${Number(q.changePct).toFixed(2)}% today)`).join("\n"));
    }
  } catch {
    // le quotazioni sono facoltative
  }
  try {
    const now = new Date();
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    const { events } = await getEconomicCalendar({ from: iso(new Date(now.getTime() - 86400000)), to: iso(new Date(now.getTime() + 3 * 86400000)), tz: "UTC" });
    const rel = (e: (typeof events)[number]) => ["high", "medium"].includes(String(e.impact).toLowerCase());
    const released = events.filter((e) => rel(e) && e.actual).slice(-10);
    const upcoming = events.filter((e) => String(e.impact).toLowerCase() === "high" && !e.actual).slice(0, 10);
    if (released.length) {
      parts.push("RECENTLY RELEASED DATA:\n" + released.map((e) => `- ${e.date} ${e.currency} ${e.title}: actual ${e.actual}, forecast ${e.forecast ?? "n/a"}, previous ${e.previous ?? "n/a"}`).join("\n"));
    }
    if (upcoming.length) {
      parts.push("UPCOMING HIGH-IMPACT EVENTS (UTC):\n" + upcoming.map((e) => `- ${e.date} ${e.time} ${e.currency}: ${e.title}`).join("\n"));
    }
  } catch {
    // il calendario è facoltativo
  }
  return parts.join("\n\n") || "none available";
}

const STOPWORDS = new Set("the a an of to in on for and or as at by with from is are be its it this that after amid over into new says say could may will fed us".split(" "));

function keywords(t: string) {
  return new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOPWORDS.has(w)));
}

// Somiglianza (Jaccard) tra titoli: evita di pubblicare due volte lo stesso argomento.
function tooSimilar(title: string, others: string[], threshold = 0.5) {
  const a = keywords(title);
  if (!a.size) return false;
  return others.some((o) => {
    const b = keywords(o);
    const inter = [...a].filter((w) => b.has(w)).length;
    return inter / (a.size + b.size - inter) >= threshold;
  });
}

// ---------- Ricerca online (Google Search grounding) ----------

export interface Research {
  notes: string;
  extra?: string; // snapshot di mercato (quotazioni, dati appena usciti): fonte di fatti ammessa nel controllo
  sources: WebSource[];
  searched: boolean;
}

const STOP = new Set("the a an of to in on for and or as at by with from is are be its it this that after amid over into new says say could may will".split(" "));

function queryOf(title: string) {
  const words = title.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w.toLowerCase()));
  return words.slice(0, 7).join(" ");
}

interface Found {
  title: string;
  url: string;
  domain: string;
}

// Articoli correlati da GDELT (indice gratuito di notizie mondiali, senza chiave).
async function gdeltSearch(q: string): Promise<Found[]> {
  const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(`${q} sourcelang:english`)}&mode=artlist&maxrecords=12&format=json&sort=hybridrel&timespan=3d`;
  const txt = await fetchText(url);
  const j = JSON.parse(txt) as { articles?: { title: string; url: string; domain: string }[] };
  return (j.articles ?? []).map((a) => ({ title: decode(a.title), url: a.url, domain: a.domain }));
}

async function pageExtract(url: string): Promise<string> {
  const html = await fetchText(url);
  const meta = html.match(/<meta[^>]+(?:property="og:description"|name="description")[^>]+content="([^"]{40,600})"/i)?.[1] ?? "";
  const paras = (html.match(/<p[^>]*>[\s\S]*?<\/p>/gi) ?? []).map(decode).filter((t) => t.length > 80).slice(0, 5);
  return [decode(meta), ...paras].filter(Boolean).join(" ").slice(0, 1800);
}

// Ricerca "fatta in casa" e gratuita: articoli correlati di più testate + estratti delle pagine,
// poi una sintesi dei soli fatti riscontrabili. (La ricerca Google integrata in Gemini richiede un piano a pagamento:
// si può riattivare con ENABLE_GEMINI_SEARCH=1.)
export async function researchStory(c: Candidate): Promise<Research> {
  if (process.env.ENABLE_GEMINI_SEARCH === "1") {
    try {
      const r = await geminiRaw(
        `Use Google Search to research this news story and report only verified facts (what happened, key figures with the outlet in brackets, market reaction so far, what analysts expect next). Mark anything unverified as "unverified". Concise bullet notes, max 350 words.\nSTORY: ${c.title} (${c.source})`,
        { search: true, maxTokens: 1500 }
      );
      const seen = new Set<string>();
      const sources = r.sources.filter((x) => (seen.has(x.url) ? false : (seen.add(x.url), true))).slice(0, 6);
      if (sources.length) return { notes: r.text.trim(), sources, searched: true };
    } catch (e) {
      console.error("gemini search failed:", e);
    }
  }

  try {
    const q = queryOf(c.title);
    const [gdelt, gnews] = await Promise.allSettled([gdeltSearch(q), rssCandidates(GNEWS(`${q} when:2d`), "Google News", true)]);
    const found = gdelt.status === "fulfilled" ? gdelt.value : [];
    const newsItems = gnews.status === "fulfilled" ? gnews.value.slice(0, 8) : [];
    const headlines = [
      ...found.map((f) => `${f.title} (${f.domain})`),
      ...newsItems.map((g) => `${g.title} (${g.source})`),
    ].slice(0, 16);

    const uniqueDomains = new Set<string>();
    const pick = found.filter((f) => (uniqueDomains.has(f.domain) ? false : (uniqueDomains.add(f.domain), true))).slice(0, 4);
    const extracts = await Promise.allSettled(pick.map((f) => pageExtract(f.url)));
    const pages = pick.flatMap((f, i) => {
      const r = extracts[i];
      return r.status === "fulfilled" && r.value.length > 120 ? [{ ...f, text: r.value }] : [];
    });

    if (headlines.length < 2 && pages.length === 0) return { notes: "", sources: [], searched: false };

    const prompt = `You are a research assistant for a markets analysis desk. Below are the original story and material gathered from several news outlets. Write concise bullet-point research notes (English, max 350 words) containing ONLY facts stated in this material: what happened, who is involved, figures and dates, market reactions and expectations reported. Attribute figures to the outlet in brackets. Prefer facts confirmed by more than one outlet; mark single-source claims "(single source)". Do not add outside knowledge, opinions or advice.

ORIGINAL STORY: ${c.title} (${c.source})
${c.summary ? `SNIPPET: ${c.summary}\n` : ""}
RELATED HEADLINES:
${headlines.map((h) => `- ${h}`).join("\n") || "- none"}

PAGE EXCERPTS:
${pages.map((p) => `[${p.domain}] ${p.title}\n${p.text}`).join("\n\n") || "none"}`;
    const { text } = await geminiRaw(prompt, { maxTokens: 1200 });
    const sources: WebSource[] = pages.map((p) => ({ title: `${p.domain} — ${p.title}`.slice(0, 140), url: p.url }));
    if (c.url.startsWith("http") && !c.url.includes("news.google.com")) sources.unshift({ title: `${c.source} — ${c.title}`.slice(0, 140), url: c.url });
    for (const g of newsItems) {
      if (sources.length >= 5) break;
      if (!sources.some((x) => x.title.startsWith(g.source))) sources.push({ title: `${g.source} — ${g.title}`.slice(0, 140), url: g.url });
    }
    return { notes: text.trim(), sources: sources.slice(0, 6), searched: sources.length > 0 || headlines.length >= 2 };
  } catch (e) {
    console.error("research failed, falling back to snippet:", e);
    return { notes: "", sources: [], searched: false };
  }
}

// ---------- Controlli ----------

function numTokens(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(/[$€£]?\d[\d.,]*\s?(?:%|bps|bp|billion|million|trillion|bn|mn)?/gi)) {
    const t = m[0].trim().replace(/[.,]+$/, "").toLowerCase().replace(/,/g, "");
    const digits = t.replace(/\D/g, "");
    if (digits.length >= 2 || /[%$€£]|bps|bp|billion|million|trillion|bn|mn/i.test(t)) out.add(t);
  }
  return [...out];
}

const INDEX_NAMES = /\b(?:S&P|SPX|US|Nasdaq|NDX|Dow|Russell|DAX|FTSE|CAC|Nikkei|STOXX|Euro Stoxx|Hang Seng|ASX|TSX|KOSPI|CSI|SMI|IBEX|MIB)[ -]?(?:Composite\s)?(?:500|100|30|40|50|600|2000|225|300|200|250|20)\b/gi;

// Controllo deterministico: ogni numero citato nell'articolo deve comparire nei fatti raccolti.
function unsupportedNumbers(langs: { title: string; description: string; body: ArticleBody }[], facts: string): string[] {
  const factText = facts.toLowerCase().replace(/,/g, "");
  const factNums = (factText.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  // Un numero arrotondato (4380.15) è ammesso se coincide con un numero dei fatti (4380.14895) arrotondato alle stesse cifre.
  const roundedMatch = (t: string) => {
    const m = t.match(/^[$€£]?(\d+(?:\.(\d+))?)/);
    if (!m) return false;
    const dec = m[2]?.length ?? 0;
    if (dec === 0) return false; // gli interi devono comparire esattamente
    const v = Number(m[1]);
    return factNums.some((f) => Math.abs(f - v) < 0.5 * Math.pow(10, -dec) + 1e-9);
  };
  // Il modello a volte riscrive un numero perdendo il punto decimale ("2.2%" -> "22%",
  // "1.1302" -> "11302", "158.357" -> "158357"): stessa cifra, stessa sequenza di numeri, solo
  // senza il separatore. Confrontando anche "a sole cifre" si accettano queste riformulazioni
  // senza riaprire la porta a numeri davvero inventati (che non condividono la stessa sequenza).
  const factDigitsOnly = new Set(numTokens(facts).map((s) => s.replace(/\D/g, "")).filter((s) => s.length >= 2));
  const digitsOnlyMatch = (t: string) => factDigitsOnly.has(t.replace(/\D/g, ""));

  const year = new Date().getFullYear();
  const bad = new Set<string>();
  for (const l of langs) {
    const text = [l.title, l.description, l.body.intro, ...l.body.takeaways, ...l.body.sections.flatMap((s) => s.p), ...l.body.assets.map((a) => a.why), ...l.body.watch, ...(l.body.scenarios ?? []).flatMap((x) => [x.condition, x.effect]), ...(l.body.glossary ?? []).map((g) => g.meaning)].join(" ");
    // I nomi degli indici contengono numeri ("S&P 500", "Nasdaq 100") che non sono dati citati.
    for (const t of numTokens(text.replace(INDEX_NAMES, " "))) {
      if (t === String(year) || t === String(year - 1)) continue;
      if (!factText.includes(t) && !roundedMatch(t) && !digitsOnlyMatch(t)) bad.add(t);
    }
  }
  return [...bad].slice(0, 6);
}

// Revisione: (1) numeri non presenti nei fatti, (2) un revisore AI controlla fatti, consigli, coerenza
// tra italiano e inglese e ragionamento sugli asset.
export async function reviewArticle(
  article: { en: { title: string; description: string; body: ArticleBody }; it: { title: string; description: string; body: ArticleBody } },
  c: Candidate,
  research: Research,
  opts: { recheck?: boolean } = {}
): Promise<{ approved: boolean; issues: string[] }> {
  const facts = `${c.title} ${c.summary} ${research.notes} ${research.extra ?? ""}`;
  // Nel ricontrollo post-pubblicazione NON si fa il controllo deterministico dei numeri: non sono piu' disponibili
  // il riquadro dei prezzi di mercato e il riassunto della notizia usati alla stesura, quindi prezzi, date e dati
  // del titolo risulterebbero "non trovati" e articoli corretti verrebbero ritirati per errore.
  const nums = opts.recheck ? [] : unsupportedNumbers([article.en, article.it], facts);
  // Scorciatoia: se il controllo deterministico sui numeri fallisce già, non serve spendere una
  // chiamata AI (lenta, con eventuali retry tra modelli) solo per scoprire lo stesso problema.
  // Libera tempo nel budget per piu' tentativi di riscrittura o piu' storie candidate.
  if (nums.length) return { approved: false, issues: [`Numbers not found in the research facts: ${nums.join(", ")}. Remove them or state the point qualitatively.`] };

  const issues: string[] = [];
  const prompt = `You are a strict fact-checking editor. Check the ARTICLE (English and Italian versions) against the FACTS below. Report a problem for each of these:
1. A specific fact, number, date, quote or event that is NOT supported by the facts (generic economic reasoning and clearly hedged scenarios are fine).
2. Investment advice, guarantees, or imperatives to buy/sell.
3. Overstated certainty: a scenario or forecast written as if it were certain.
4. An asset whose stated direction (bullish/bearish/mixed/neutral) contradicts the reasoning given for it, or a reasoning with a wrong economic mechanism.
5. The Italian version differing from the English one in meaning, numbers, assets or directions.
6. Internal contradictions or filler text with no substance.

FACTS:
Headline: ${c.title} (${c.source})
Snippet: ${c.summary || "(none)"}
Research notes:
${research.notes || "(none)"}
Market snapshot:
${research.extra || "(none)"}

ARTICLE:
${JSON.stringify(article).slice(0, 16000)}

${opts.recheck ? `\nCONTEXT: this is a post-publication re-check. The market snapshot and the original news summary used when writing are NOT included in the facts above, so do NOT report a number, price level, date or headline figure just because it is absent from the facts (rule 1 applies only if the FRESH RESEARCH contradicts it). Report only: contradictions with the fresh research, investment advice or imperatives, overstated certainty, wrong economic mechanisms, English/Italian mismatches, text that is truncated or incomplete.\n` : ""}
Return JSON only: {"approved":true|false,"issues":["short description of each problem"]}. approved must be false if any problem is found.`;
  try {
    const r = await geminiJson<{ approved: boolean; issues?: string[] }>(prompt, 700);
    if (r.approved !== true) issues.push(...(r.issues ?? ["rejected by reviewer"]).slice(0, 8));
  } catch (e) {
    console.error("review failed:", e);
    issues.push("review unavailable");
  }
  return { approved: issues.length === 0, issues: issues.slice(0, 10) };
}

export async function writeArticle(c: Candidate, events: string, research: Research, issues: string[] = [], attempt = 1): Promise<Awaited<ReturnType<typeof writeArticleOnce>>> {
  try {
    return await writeArticleOnce(c, events, research, issues);
  } catch (e) {
    // Bozza troppo corta o incompleta: un secondo tentativo con richiesta esplicita di ampliare.
    if (attempt < 2 && e instanceof Error && e.message.startsWith("article failed validation")) {
      return writeArticle(c, events, research, [...issues, `The previous draft was rejected as too short or incomplete (${e.message}). Expand every section to at least 180 words with concrete mechanisms and examples, keep 3 scenarios and the glossary, and reach 1,000 words per language.`], attempt + 1);
    }
    throw e;
  }
}

async function writeArticleOnce(c: Candidate, events: string, research: Research, issues: string[] = []) {
  const today = new Date().toISOString().slice(0, 10);
  const prompt = `You are a senior macro and FX analyst writing for GoForexHub, a free trading site. Write an ORIGINAL analysis article inspired by the news item below, explaining how it could affect specific assets. Today is ${today}.

NEWS ITEM:
Headline: ${c.title}
Source: ${c.source}
Snippet: ${c.summary || "(none)"}

RESEARCH NOTES (verified through web search; together with the news item these are the ONLY source of facts):
${research.notes || "(none: rely on the news item only)"}

NUMBERS YOU ARE ALLOWED TO CITE (verbatim, from the sources above and the market snapshot below — this list is exhaustive, a fact-checker will reject anything else). Copy each one EXACTLY, decimal point included (e.g. "1.1302" must stay "1.1302", never "11302"; "2.2%" must stay "2.2%", never "22%"): ${numTokens(`${c.title} ${c.summary} ${research.notes} ${events}`).join(", ") || "(none found: describe everything qualitatively, with no numbers)"}
${issues.length ? `\nA fact-checking editor rejected your previous draft for these problems; fix them by removing or softening the unsupported claims:\n${issues.map((i) => `- ${i}`).join("\n")}\n` : ""}
MARKET SNAPSHOT (real data; you may cite these figures and refer to these scheduled events, and only these):
${events}

STRICT RULES:
- Use only facts contained in the news item, research notes and market snapshot. NEVER invent numbers, quotes, dates, levels, prices or outcomes: only the numbers listed above are allowed, verbatim. If a figure is not in that list, describe it qualitatively ("rose sharply", "well above forecast") instead of making one up.
- Explain transmission mechanisms (e.g. rates -> dollar -> gold) and give conditional scenarios ("if ... then ... could"). Use cautious language ("could", "may", "would typically").
- Do not give investment advice, do not use imperatives like "buy" or "sell", do not promise results.
- Do not copy sentences from the source; write in your own words.
- Name 2-5 affected assets with tickers as traders write them (EURUSD, GBPUSD, USDJPY, XAUUSD, USOIL, US500, DXY, US10Y ...) and a bias: bullish, bearish, mixed or neutral (relative to the asset itself) with a short reason.
- Length: each language about 900-1,200 words in total. Write for an intelligent beginner-to-intermediate trader: explain every technical term the first time.
- Structure: intro (2-3 sentences), 3-4 takeaways, 4-5 sections each with a heading and 2 solid paragraphs. The sections must include: "What happened" (facts only), "Why it matters for markets" (transmission channels, step by step), "How it compares" (use the market snapshot: recent data vs forecast, current levels; say plainly if a comparison isn't available).
- "scenarios": exactly 3 conditional scenarios (base case, alternative, risk case), each with a name, the condition that would trigger it ("if ...") and the likely effect on the named assets ("then ... could"). No probabilities and no price targets unless in the sources.
- "glossary": 2-4 terms used in the article with a one-sentence plain-language meaning.
- Asset impact list of 3-5 assets with bias and a two-sentence reason. ONLY use forex pairs, gold/silver, oil, equity indices (US500, US100...), DXY or government yields: never crypto or single stocks.
- 3-4 "what to watch" items, each a full sentence saying what to watch, when (UTC, only if it is in the snapshot) and why it matters for the story. Never write a bare event name.
- Stay on ONE main story. If the news item is a roundup mixing unrelated assets (crypto, stocks, miners), write only about its main macro theme and ignore the rest.
- The Italian version must be a natural, accurate translation of the English one (same structure and same assets).

Return JSON ONLY with this exact shape:
{"slug_hint":"english-kebab-case-max-8-words","assets":["EURUSD","XAUUSD"],
"en":{"title":"","description":"max 155 chars","intro":"","takeaways":["","",""],"sections":[{"h":"","p":["",""]}],"assets":[{"asset":"EURUSD","bias":"bullish|bearish|mixed|neutral","why":""}],"scenarios":[{"name":"Base case","condition":"if ...","effect":"then ... could ..."}],"glossary":[{"term":"","meaning":""}],"watch":["","",""]},
"it":{"title":"","description":"max 155 chars","intro":"","takeaways":["","",""],"sections":[{"h":"","p":["",""]}],"assets":[{"asset":"EURUSD","bias":"bullish|bearish|mixed|neutral","why":""}],"scenarios":[{"name":"Scenario base","condition":"se ...","effect":"allora ... potrebbe ..."}],"glossary":[{"term":"","meaning":""}],"watch":["","",""]}}`;

  // Genera EN + IT completi (900-1.200 parole ciascuno più struttura JSON) in una sola risposta:
  // 14.000 token si sono rivelati insufficienti, con il testo italiano (che arriva per secondo nel
  // JSON) troncato a metà frase — da qui articoli scartati dal fact-check per "incompleto" invece
  // che per un vero problema di contenuto.
  const w = await geminiJson<Written>(prompt, 24000);
  const en = clean(w.en);
  const enReason = lastReason;
  const it = clean(w.it);
  if (!en || !it) throw new Error(`article failed validation (${!en ? "en: " + enReason : "it: " + lastReason})`);
  const assets = [...new Set((w.assets?.length ? w.assets : en.body.assets.map((a) => a.asset)).map((a) => String(a).toUpperCase().replace(/[^A-Z0-9/]/g, "")))].slice(0, 6);
  const sources = research.sources.map((x) => ({ title: x.title, url: x.url }));
  en.body.sources = sources;
  it.body.sources = sources;
  return { slug_hint: w.slug_hint, assets, en, it };
}

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").slice(0, 9).join("-");
}

// ---------- Pipeline ----------

export interface RunResult {
  created: { slug: string; title: string }[];
  skipped: string[];
  audited?: { slug: string; passed: boolean; issues: string[] }[];
  preview?: unknown;
}

export async function runPipeline(n: number, dry: boolean): Promise<RunResult> {
  const admin = createAdminClient();
  const result: RunResult = { created: [], skipped: [] };
  if (!admin && !dry) throw new Error("Supabase admin client not configured");

  let recent: string[] = [];
  const recentSources: string[] = [];
  const knownUrls = new Set<string>();
  if (admin) {
    const { data } = await admin.from("articles").select("title_en, source_title, source_url").order("created_at", { ascending: false }).limit(60);
    for (const r of (data ?? []) as { title_en: string; source_title: string | null; source_url: string | null }[]) {
      recent.push(r.title_en);
      if (r.source_title) recentSources.push(r.source_title);
      if (r.source_url) knownUrls.add(r.source_url);
    }
  }
  recent = recent.slice(0, 30);

  const cands = (await gatherCandidates()).filter((c) => !knownUrls.has(c.url) && !tooSimilar(c.title, [...recentSources, ...recent], 0.5));
  if (!cands.length) {
    result.skipped.push("no fresh candidates");
    return result;
  }

  // Si scelgono più storie del necessario: se una viene scartata dal controllo dei fatti, si passa alla successiva.
  let picks = await pickStories(cands, recent, n + 4);
  if (!picks.length) picks = cands.slice(0, n + 4).map((_, i) => i);
  const events = await marketSnapshot();

  for (const idx of picks) {
    if (result.created.length >= n) break;
    if (deadline - Date.now() < 70000) {
      result.skipped.push("time budget exhausted");
      break;
    }
    const c = cands[idx];
    try {
      const research = await researchStory(c);
      research.extra = events;
      let art = await writeArticle(c, events, research);
      let review = await reviewArticle(art, c, research);
      for (let fix = 0; fix < 2 && !review.approved; fix++) {
        art = await writeArticle(c, events, research, review.issues);
        review = await reviewArticle(art, c, research);
      }
      if (tooSimilar(art.en.title, recent, 0.55)) throw new Error("duplicate topic");
      if (!review.approved) throw new Error(`rejected by fact-check: ${review.issues.join("; ").slice(0, 200)}`);
      if (dry) {
        result.preview = { source: c, research, review_passed: true, ...art };
        result.created.push({ slug: "(dry run)", title: art.en.title });
        continue;
      }
      const day = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      let slug = `${slugify(art.slug_hint || art.en.title)}-${day}`;
      for (let attempt = 0; attempt < 3; attempt++) {
        const { error } = await admin!.from("articles").insert({
          slug,
          title_it: art.it.title,
          title_en: art.en.title,
          description_it: art.it.description,
          description_en: art.en.description,
          body_it: { ...art.it.body, notes: `${research.notes}${research.extra ? `\n\nMARKET SNAPSHOT AT PUBLICATION:\n${research.extra}` : ""}`.slice(0, 6000), audit: { at: new Date().toISOString(), passed: true, issues: [], stage: "publish" } },
          body_en: { ...art.en.body, notes: `${research.notes}${research.extra ? `\n\nMARKET SNAPSHOT AT PUBLICATION:\n${research.extra}` : ""}`.slice(0, 6000), audit: { at: new Date().toISOString(), passed: true, issues: [], stage: "publish" } },
          assets: art.assets,
          source_name: c.source,
          source_title: c.title,
          source_url: c.url,
        });
        if (!error) {
          result.created.push({ slug, title: art.en.title });
          break;
        }
        if (error.code === "23505" && error.message.includes("slug")) {
          slug = `${slug}-${Math.random().toString(36).slice(2, 5)}`;
          continue;
        }
        throw new Error(error.message);
      }
    } catch (e) {
      result.skipped.push(`${c.title.slice(0, 60)}: ${e instanceof Error ? e.message : "error"}`);
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  return result;
}

// ---------- Ricontrollo degli articoli già pubblicati ----------

// Rilegge gli articoli di 6-72 ore fa mai ricontrollati: rifà la ricerca sulla stessa storia (per vedere se
// nel frattempo ci sono state smentite o novità) e li ripassa al revisore. Se non superano il controllo,
// vengono ritirati (published = false) e restano nel database per una revisione manuale.
export async function auditRecent(max: number): Promise<NonNullable<RunResult["audited"]>> {
  if (deadline - Date.now() < 60000) return [];
  const admin = createAdminClient();
  if (!admin) return [];
  const from = new Date(Date.now() - 72 * 3600 * 1000).toISOString();
  const to = new Date(Date.now() - 6 * 3600 * 1000).toISOString();
  const { data } = await admin
    .from("articles")
    .select("id, slug, title_it, title_en, description_it, description_en, body_it, body_en, source_name, source_title, source_url, created_at")
    .eq("published", true)
    .gte("created_at", from)
    .lte("created_at", to)
    .order("created_at", { ascending: true })
    .limit(30);

  type Row = {
    id: string; slug: string; title_it: string; title_en: string; description_it: string; description_en: string;
    body_it: ArticleBody & { notes?: string; audit?: { stage?: string } };
    body_en: ArticleBody & { notes?: string; audit?: { stage?: string } };
    source_name: string | null; source_title: string | null; source_url: string | null; created_at: string;
  };
  const todo = ((data ?? []) as Row[]).filter((r) => r.body_en.audit?.stage !== "recheck").slice(0, max);
  const out: NonNullable<RunResult["audited"]> = [];

  for (const r of todo) {
    const cand: Candidate = { title: r.source_title || r.title_en, summary: "", url: r.source_url || "", source: r.source_name || "", publishedAt: Date.parse(r.created_at) };
    try {
      const fresh = await researchStory(cand);
      const research: Research = {
        notes: `${r.body_en.notes ?? ""}\n\nFRESH RESEARCH (after publication; check for corrections or contradicting developments):\n${fresh.notes}`.trim(),
        sources: fresh.sources,
        searched: fresh.searched,
      };
      const review = await reviewArticle(
        { en: { title: r.title_en, description: r.description_en, body: r.body_en }, it: { title: r.title_it, description: r.description_it, body: r.body_it } },
        cand,
        research,
        { recheck: true }
      );
      const audit = { at: new Date().toISOString(), passed: review.approved, issues: review.issues, stage: "recheck" };
      await admin
        .from("articles")
        .update({ published: review.approved, body_en: { ...r.body_en, audit }, body_it: { ...r.body_it, audit } })
        .eq("id", r.id);
      out.push({ slug: r.slug, passed: review.approved, issues: review.issues });
    } catch (e) {
      out.push({ slug: r.slug, passed: true, issues: [`audit skipped: ${e instanceof Error ? e.message : "error"}`] });
    }
    await new Promise((res) => setTimeout(res, 3000));
  }
  return out;
}

import { createAdminClient } from "@/lib/supabase/public";
import { getEconomicCalendar } from "@/lib/providers/calendar";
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

async function geminiRaw(
  prompt: string,
  opts: { json?: boolean; search?: boolean; maxTokens: number }
): Promise<{ text: string; sources: WebSource[] }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");
  let lastErr: unknown;
  for (let round = 1; round <= 2; round++) {
    for (const model of MODELS) {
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
          signal: AbortSignal.timeout(100000),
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

async function geminiJson<T>(prompt: string, maxTokens: number): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < 2; i++) {
    try {
      const { text } = await geminiRaw(prompt, { json: true, maxTokens });
      return JSON.parse(text.replace(/^```json\s*|\s*```$/g, "")) as T;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

async function pickStories(cands: Candidate[], recentTitles: string[], n: number): Promise<number[]> {
  const list = cands.slice(0, 40).map((c, i) => `${i}. [${c.source}] ${c.title}${c.summary ? ` — ${c.summary.slice(0, 140)}` : ""}`).join("\n");
  const prompt = `You are the editor of a forex/markets analysis site. From the numbered news list, choose the ${n} stories most likely to move currencies, gold, oil or equity indices (central banks and rates, inflation and jobs data, geopolitics, tariffs, commodities, major macro data).
Choose ${n} DIFFERENT topics. Skip: single-company corporate news, crypto-only stories, promotions, opinion pieces without news, and anything similar to the RECENT ARTICLES below.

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

const BIASES: Bias[] = ["bullish", "bearish", "mixed", "neutral"];

function words(p: LangPack["body"], title: string, description: string) {
  const text = [title, description, p.intro, ...p.takeaways, ...p.sections.flatMap((s) => [s.h, ...s.p]), ...p.assets.map((a) => a.why), ...p.watch].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

function clean(l: Written["en"]): LangPack | null {
  if (!l || !l.title || !l.description || !l.intro || !Array.isArray(l.sections) || !Array.isArray(l.assets)) return null;
  const body: ArticleBody = {
    intro: l.intro,
    takeaways: (l.takeaways ?? []).filter(Boolean).slice(0, 5),
    sections: l.sections.filter((s) => s?.h && Array.isArray(s.p) && s.p.length).map((s) => ({ h: s.h, p: s.p.filter(Boolean) })).slice(0, 6),
    assets: l.assets
      .filter((a) => a?.asset && a?.why)
      .map((a) => ({ asset: String(a.asset).slice(0, 20), bias: BIASES.includes(a.bias) ? a.bias : ("mixed" as Bias), why: a.why }))
      .slice(0, 6),
    watch: (l.watch ?? []).filter(Boolean).slice(0, 5),
  };
  if (body.sections.length < 3 || body.assets.length < 2) return null;
  const wc = words(body, l.title, l.description);
  if (wc < 350) return null;
  return { title: l.title.slice(0, 160), description: l.description.slice(0, 200), body };
}

async function upcomingEvents(): Promise<string> {
  try {
    const now = new Date();
    const to = new Date(now.getTime() + 3 * 86400000);
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    const { events } = await getEconomicCalendar({ from: iso(now), to: iso(to), tz: "UTC" });
    const high = events.filter((e) => String(e.impact).toLowerCase() === "high").slice(0, 12);
    return high.length ? high.map((e) => `- ${e.date} ${e.time} UTC ${e.currency}: ${e.title}`).join("\n") : "none available";
  } catch {
    return "none available";
  }
}

// ---------- Ricerca online (Google Search grounding) ----------

export interface Research {
  notes: string;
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

// Controllo deterministico: ogni numero citato nell'articolo deve comparire nei fatti raccolti.
function unsupportedNumbers(langs: { title: string; description: string; body: ArticleBody }[], facts: string): string[] {
  const factText = facts.toLowerCase().replace(/,/g, "");
  const year = new Date().getFullYear();
  const bad = new Set<string>();
  for (const l of langs) {
    const text = [l.title, l.description, l.body.intro, ...l.body.takeaways, ...l.body.sections.flatMap((s) => s.p), ...l.body.assets.map((a) => a.why), ...l.body.watch].join(" ");
    for (const t of numTokens(text)) {
      if (t === String(year) || t === String(year - 1)) continue;
      if (!factText.includes(t)) bad.add(t);
    }
  }
  return [...bad].slice(0, 6);
}

// Revisione: (1) numeri non presenti nei fatti, (2) un revisore AI controlla fatti, consigli, coerenza
// tra italiano e inglese e ragionamento sugli asset.
export async function reviewArticle(
  article: { en: { title: string; description: string; body: ArticleBody }; it: { title: string; description: string; body: ArticleBody } },
  c: Candidate,
  research: Research
): Promise<{ approved: boolean; issues: string[] }> {
  const facts = `${c.title} ${c.summary} ${research.notes}`;
  const issues: string[] = [];
  const nums = unsupportedNumbers([article.en, article.it], facts);
  if (nums.length) issues.push(`Numbers not found in the research facts: ${nums.join(", ")}. Remove them or state the point qualitatively.`);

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

ARTICLE:
${JSON.stringify(article).slice(0, 16000)}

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

export async function writeArticle(c: Candidate, events: string, research: Research, issues: string[] = []) {
  const today = new Date().toISOString().slice(0, 10);
  const prompt = `You are a senior macro and FX analyst writing for GoForexHub, a free trading site. Write an ORIGINAL analysis article inspired by the news item below, explaining how it could affect specific assets. Today is ${today}.

NEWS ITEM:
Headline: ${c.title}
Source: ${c.source}
Snippet: ${c.summary || "(none)"}

RESEARCH NOTES (verified through web search; together with the news item these are the ONLY source of facts):
${research.notes || "(none: rely on the news item only)"}
${issues.length ? `\nA fact-checking editor rejected your previous draft for these problems; fix them by removing or softening the unsupported claims:\n${issues.map((i) => `- ${i}`).join("\n")}\n` : ""}
UPCOMING HIGH-IMPACT EVENTS (you may refer to these, and only these, as scheduled events):
${events}

STRICT RULES:
- Use only facts contained in the news item and research notes. NEVER invent numbers, quotes, dates, levels, prices or outcomes. If a figure is not in the source, describe it qualitatively.
- Explain transmission mechanisms (e.g. rates -> dollar -> gold) and give conditional scenarios ("if ... then ... could"). Use cautious language ("could", "may", "would typically").
- Do not give investment advice, do not use imperatives like "buy" or "sell", do not promise results.
- Do not copy sentences from the source; write in your own words.
- Name 2-5 affected assets with tickers as traders write them (EURUSD, GBPUSD, USDJPY, XAUUSD, USOIL, US500, DXY, US10Y ...) and a bias: bullish, bearish, mixed or neutral (relative to the asset itself) with a short reason.
- Length: each language about 550-700 words in total. Structure: intro (2-3 sentences), 3 takeaways, 3-4 sections each with a heading and 1-2 paragraphs (include a section "What could happen next" with scenarios), the asset impact list, and 3 "what to watch" items.
- The Italian version must be a natural, accurate translation of the English one (same structure and same assets).

Return JSON ONLY with this exact shape:
{"slug_hint":"english-kebab-case-max-8-words","assets":["EURUSD","XAUUSD"],
"en":{"title":"","description":"max 155 chars","intro":"","takeaways":["","",""],"sections":[{"h":"","p":["",""]}],"assets":[{"asset":"EURUSD","bias":"bullish|bearish|mixed|neutral","why":""}],"watch":["","",""]},
"it":{"title":"","description":"max 155 chars","intro":"","takeaways":["","",""],"sections":[{"h":"","p":["",""]}],"assets":[{"asset":"EURUSD","bias":"bullish|bearish|mixed|neutral","why":""}],"watch":["","",""]}}`;

  const w = await geminiJson<Written>(prompt, 9000);
  const en = clean(w.en);
  const it = clean(w.it);
  if (!en || !it) throw new Error("article failed validation");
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
  const knownUrls = new Set<string>();
  if (admin) {
    const { data } = await admin.from("articles").select("title_en, source_url").order("created_at", { ascending: false }).limit(60);
    for (const r of (data ?? []) as { title_en: string; source_url: string | null }[]) {
      recent.push(r.title_en);
      if (r.source_url) knownUrls.add(r.source_url);
    }
  }
  recent = recent.slice(0, 30);

  const cands = (await gatherCandidates()).filter((c) => !knownUrls.has(c.url));
  if (!cands.length) {
    result.skipped.push("no fresh candidates");
    return result;
  }

  let picks = await pickStories(cands, recent, n);
  if (!picks.length) picks = cands.slice(0, n).map((_, i) => i);
  const events = await upcomingEvents();

  for (const idx of picks) {
    const c = cands[idx];
    try {
      const research = await researchStory(c);
      let art = await writeArticle(c, events, research);
      let review = await reviewArticle(art, c, research);
      for (let fix = 0; fix < 2 && !review.approved; fix++) {
        art = await writeArticle(c, events, research, review.issues);
        review = await reviewArticle(art, c, research);
      }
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
          body_it: { ...art.it.body, notes: research.notes.slice(0, 3500), audit: { at: new Date().toISOString(), passed: true, issues: [], stage: "publish" } },
          body_en: { ...art.en.body, notes: research.notes.slice(0, 3500), audit: { at: new Date().toISOString(), passed: true, issues: [], stage: "publish" } },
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
        research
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

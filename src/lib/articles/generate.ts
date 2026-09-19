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

async function geminiJson<T>(prompt: string, maxTokens: number): Promise<T> {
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
            generationConfig: {
              maxOutputTokens: maxTokens,
              temperature: 0.4,
              responseMimeType: "application/json",
              thinkingConfig: { thinkingBudget: 0 },
            },
          }),
          signal: AbortSignal.timeout(90000),
        });
        if (!res.ok) throw new Error(`${model} ${res.status}`);
        const data = await res.json();
        const text: string = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        return JSON.parse(text.replace(/^```json\s*|\s*```$/g, "")) as T;
      } catch (e) {
        lastErr = e; // quota esaurita, modello sovraccarico o JSON non valido: prova il modello successivo
      }
    }
    await new Promise((r) => setTimeout(r, 10000));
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

export async function writeArticle(c: Candidate, events: string) {
  const today = new Date().toISOString().slice(0, 10);
  const prompt = `You are a senior macro and FX analyst writing for GoForexHub, a free trading site. Write an ORIGINAL analysis article inspired by the news item below, explaining how it could affect specific assets. Today is ${today}.

NEWS ITEM (the only source of facts):
Headline: ${c.title}
Source: ${c.source}
Snippet: ${c.summary || "(none)"}

UPCOMING HIGH-IMPACT EVENTS (you may refer to these, and only these, as scheduled events):
${events}

STRICT RULES:
- Use only facts contained in the headline and snippet. NEVER invent numbers, quotes, dates, levels, prices or outcomes. If a figure is not in the source, describe it qualitatively.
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
  return { slug_hint: w.slug_hint, assets, en, it };
}

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").slice(0, 9).join("-");
}

// ---------- Pipeline ----------

export interface RunResult {
  created: { slug: string; title: string }[];
  skipped: string[];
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
      const art = await writeArticle(c, events);
      if (dry) {
        result.preview = { source: c, ...art };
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
          body_it: art.it.body,
          body_en: art.en.body,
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

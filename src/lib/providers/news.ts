import { NewsItem } from "@/types";
import { FALLBACK_NEWS } from "@/data/fallback";

// Finnhub — piano free (60 richieste/minuto).
// Registrazione gratuita: https://finnhub.io/register
interface FinnhubNews {
  id: number;
  headline: string;
  summary: string;
  source: string;
  url: string;
  image: string;
  datetime: number;
  category: string;
  related: string;
}

function stripHtml(input: string): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getForexNews(): Promise<{ items: NewsItem[]; live: boolean }> {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    return { items: FALLBACK_NEWS, live: false };
  }

  try {
    const url = `https://finnhub.io/api/v1/news?category=forex&token=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 180 } });

    if (!res.ok) throw new Error(`Finnhub news error: ${res.status}`);

    const raw: FinnhubNews[] = await res.json();

    const items: NewsItem[] = raw.slice(0, 30).map((n) => ({
      id: String(n.id),
      headline: stripHtml(n.headline),
      summary: stripHtml(n.summary),
      source: n.source,
      url: n.url,
      imageUrl: n.image || null,
      publishedAt: new Date(n.datetime * 1000).toISOString(),
      related: n.related || "forex",
    }));

    return { items, live: true };
  } catch (err) {
    console.error("getForexNews fallback:", err);
    return { items: FALLBACK_NEWS, live: false };
  }
}

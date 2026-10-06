import { renderOg, OG_SIZE, OG_TYPE } from "@/lib/ogImage";
import { getArticleBySlug } from "@/lib/articles/store";

export const alt = "GoForexHub";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const en = locale === "en";
  const a = await getArticleBySlug(slug).catch(() => null);
  return renderOg({
    kicker: en ? "Market analysis" : "Analisi di mercato",
    title: a ? (en ? a.title_en : a.title_it) : en ? "Market analysis" : "Analisi di mercato",
  });
}

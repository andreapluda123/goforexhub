import { createPublicClient } from "@/lib/supabase/public";
import type { ArticleRow } from "./types";

export async function getLatestArticles(limit = 30): Promise<ArticleRow[]> {
  const sb = createPublicClient();
  if (!sb) return [];
  const { data, error } = await sb
    .from("articles")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("getLatestArticles:", error.message);
    return [];
  }
  return (data ?? []) as ArticleRow[];
}

export async function getArticleBySlug(slug: string): Promise<ArticleRow | null> {
  const sb = createPublicClient();
  if (!sb) return null;
  const { data } = await sb.from("articles").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as ArticleRow | null) ?? null;
}

export type Bias = "bullish" | "bearish" | "mixed" | "neutral";

export interface ArticleBody {
  intro: string;
  takeaways: string[];
  sections: { h: string; p: string[] }[];
  assets: { asset: string; bias: Bias; why: string }[];
  watch: string[];
  sources?: { title: string; url: string }[];
  scenarios?: { name: string; condition: string; effect: string }[];
  glossary?: { term: string; meaning: string }[];
  notes?: string;
  audit?: { at: string; passed: boolean; issues: string[]; stage: string };
}

export interface ArticleRow {
  id: string;
  slug: string;
  title_it: string;
  title_en: string;
  description_it: string;
  description_en: string;
  body_it: ArticleBody;
  body_en: ArticleBody;
  assets: string[];
  source_name: string | null;
  source_title: string | null;
  source_url: string | null;
  created_at: string;
}

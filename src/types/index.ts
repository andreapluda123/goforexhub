export type ImpactLevel = "high" | "medium" | "low" | "none";

export interface CalendarEvent {
  id: string;
  date: string; // ISO date
  time: string; // "14:30" or "All Day"
  currency: string; // USD, EUR, GBP...
  title: string;
  impact: ImpactLevel;
  actual: string | null;
  forecast: string | null;
  previous: string | null;
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  imageUrl: string | null;
  publishedAt: string; // ISO datetime
  related: string; // e.g. "EURUSD" or "forex"
}

export interface Quote {
  symbol: string; // EUR/USD
  price: number;
  changePct: number;
  changeAbs: number;
  updatedAt: string;
}

export type Bias = "long" | "short" | "neutral";

export interface ForumCategory {
  slug: string;
  name: string;
  description: string;
}

export interface ForumThread {
  id: string;
  category_slug: string;
  title: string;
  body: string;
  instrument: string | null;
  bias: Bias | null;
  author_id: string;
  author_name: string;
  created_at: string;
  reply_count: number;
  upvotes: number;
  last_reply_at: string | null;
}

export interface ForumReply {
  id: string;
  thread_id: string;
  body: string;
  author_id: string;
  author_name: string;
  created_at: string;
  upvotes: number;
}

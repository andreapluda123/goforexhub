import { createClient } from "@/lib/supabase/server";
import { ForumThread, ForumReply } from "@/types";
import type { Locale } from "@/i18n/config";
import { threadInLocale } from "@/lib/lang";
import { FALLBACK_THREADS, FALLBACK_REPLIES } from "@/data/fallbackThreads";

export type SortMode = "hot" | "new" | "top";

export async function isCommunityLive() {
  const supabase = await createClient();
  return supabase !== null;
}

// Con `locale` la lista mostra solo i thread scritti in quella lingua.
export async function getThreads(
  categorySlug?: string,
  sort: SortMode = "hot",
  locale?: Locale
): Promise<{ threads: ForumThread[]; live: boolean }> {
  const result = await fetchThreads(categorySlug, sort);
  if (!locale) return result;
  return { ...result, threads: result.threads.filter((t) => threadInLocale(t, locale)) };
}

async function fetchThreads(categorySlug: string | undefined, sort: SortMode): Promise<{ threads: ForumThread[]; live: boolean }> {
  const supabase = await createClient();

  if (!supabase) {
    let threads = [...FALLBACK_THREADS];
    if (categorySlug) threads = threads.filter((t) => t.category_slug === categorySlug);
    return { threads: sortThreads(threads, sort), live: false };
  }

  let query = supabase.from("threads_with_stats").select("*");
  if (categorySlug) query = query.eq("category_slug", categorySlug);

  const { data, error } = await query;
  if (error) {
    console.error("getThreads error:", error);
    let threads = [...FALLBACK_THREADS];
    if (categorySlug) threads = threads.filter((t) => t.category_slug === categorySlug);
    return { threads: sortThreads(threads, sort), live: false };
  }

  return { threads: sortThreads(data as ForumThread[], sort), live: true };
}

function sortThreads(threads: ForumThread[], sort: SortMode): ForumThread[] {
  const copy = [...threads];
  if (sort === "new") {
    return copy.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
  if (sort === "top") {
    return copy.sort((a, b) => b.upvotes - a.upvotes);
  }
  // hot: mix di recenza attività + engagement
  return copy.sort((a, b) => {
    const scoreA = a.upvotes * 2 + a.reply_count - hoursSince(a.last_reply_at ?? a.created_at);
    const scoreB = b.upvotes * 2 + b.reply_count - hoursSince(b.last_reply_at ?? b.created_at);
    return scoreB - scoreA;
  });
}

function hoursSince(iso: string) {
  return (Date.now() - new Date(iso).getTime()) / 3600000;
}

export async function getThread(id: string): Promise<{ thread: ForumThread | null; replies: ForumReply[]; live: boolean }> {
  const supabase = await createClient();

  if (!supabase) {
    const thread = FALLBACK_THREADS.find((t) => t.id === id) ?? null;
    return { thread, replies: FALLBACK_REPLIES[id] ?? [], live: false };
  }

  const { data: thread, error } = await supabase
    .from("threads_with_stats")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !thread) {
    return { thread: null, replies: [], live: true };
  }

  const { data: replies } = await supabase
    .from("replies")
    .select("*, profiles(username)")
    .eq("thread_id", id)
    .order("created_at", { ascending: true });

  const mappedReplies: ForumReply[] = (replies ?? []).map((r) => ({
    id: r.id,
    thread_id: r.thread_id,
    body: r.body,
    author_id: r.author_id,
    author_name: (r as unknown as { profiles: { username: string } }).profiles?.username ?? "Utente",
    created_at: r.created_at,
    upvotes: 0,
  }));

  return { thread: thread as ForumThread, replies: mappedReplies, live: true };
}

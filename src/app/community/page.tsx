import Link from "next/link";
import { MessageSquare, ArrowRight } from "lucide-react";
import { FORUM_CATEGORIES } from "@/data/forumCategories";
import { getThreads } from "@/lib/community";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community di Trading — Analisi, Segnali e Discussioni",
  description:
    "Unisciti alla community italiana di traders forex: condividi analisi, trade idea e segnali, vota il bias della community.",
  alternates: { canonical: "/community" },
};

export const revalidate = 60;

export default async function CommunityPage() {
  const { threads: allThreads, live } = await getThreads(undefined, "hot");

  const counts = FORUM_CATEGORIES.reduce<Record<string, number>>((acc, c) => {
    acc[c.slug] = allThreads.filter((t) => t.category_slug === c.slug).length;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Community</h1>
          <p className="mt-1 text-sm text-muted">
            {live ? "Discussioni in tempo reale" : "Community demo — configura Supabase (vedi SETUP.md) per attivare registrazione e pubblicazioni reali"}
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {FORUM_CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/community/${cat.slug}`} className="card flex items-center justify-between p-5 transition hover:border-accent-2">
            <div className="flex items-start gap-3">
              <MessageSquare size={20} className="mt-0.5 text-accent-2" />
              <div>
                <p className="font-semibold">{cat.name}</p>
                <p className="mt-0.5 text-sm text-muted">{cat.description}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm text-muted">
              {counts[cat.slug] ?? 0} thread <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-semibold">Thread più attivi ora</h2>
        <div className="card divide-y divide-border">
          {allThreads.slice(0, 8).map((t) => (
            <Link key={t.id} href={`/community/${t.category_slug}/${t.id}`} className="flex items-center justify-between p-4 text-sm hover:bg-surface-2">
              <span className="line-clamp-1 font-medium">{t.title}</span>
              <span className="shrink-0 text-xs text-muted">{t.reply_count} risposte</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

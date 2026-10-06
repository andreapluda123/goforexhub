import Link from "next/link";
import { MessageSquare, ArrowRight } from "lucide-react";
import { getForumCategories } from "@/data/forumCategories";
import { getThreads } from "@/lib/community";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/i18n/routes";
import { seoTitle, clipDesc } from "@/lib/seo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? {
          title: "Trading Community — Analysis, Signals and Discussions",
          description: "Join the forex trading community: share analysis, trade ideas and signals, vote on the community bias.",
        }
      : {
          title: "Community di Trading — Analisi, Segnali e Discussioni",
          description: "Unisciti alla community internazionale di traders forex: condividi analisi, trade idea e segnali, vota il bias della community.",
        };

  return { title: { absolute: seoTitle(meta.title) }, description: clipDesc(meta.description), alternates: alternates("community", locale) };
}

export const revalidate = 60;

export default async function CommunityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const categories = getForumCategories(dict);

  const { threads: allThreads, live } = await getThreads(undefined, "hot", locale);

  const counts = categories.reduce<Record<string, number>>((acc, c) => {
    acc[c.slug] = allThreads.filter((t) => t.category_slug === c.slug).length;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="community" />
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{dict.community.title}</h1>
          <p className="mt-1 text-sm text-muted">{live ? dict.community.liveNote : dict.community.demoNote}</p>
        </div>
      </div>

      <div className="grid gap-3">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/${locale}/community/${cat.slug}`} className="card flex items-center justify-between p-5 transition hover:border-accent-2">
            <div className="flex items-start gap-3">
              <MessageSquare size={20} className="mt-0.5 text-accent-2" />
              <div>
                <p className="font-semibold">{cat.name}</p>
                <p className="mt-0.5 text-sm text-muted">{cat.description}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm text-muted">
              {counts[cat.slug] ?? 0} {dict.community.threadCountSuffix} <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-semibold">{dict.community.hotThreadsTitle}</h2>
        <div className="card divide-y divide-border">
          {allThreads.slice(0, 8).map((t) => (
            <Link key={t.id} href={`/${locale}/community/${t.category_slug}/${t.id}`} className="flex items-center justify-between p-4 text-sm hover:bg-surface-2">
              <span className="line-clamp-1 font-medium">{t.title}</span>
              <span className="shrink-0 text-xs text-muted">{t.reply_count} {dict.community.repliesUnit}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus, MessageSquare, ArrowBigUp } from "lucide-react";
import { getForumCategories } from "@/data/forumCategories";
import { getThreads, SortMode } from "@/lib/community";
import BiasBadge from "@/components/BiasBadge";
import AuthorName from "@/components/AuthorName";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path } from "@/i18n/routes";
import { seoTitle, clipDesc, ogImages } from "@/lib/seo";

export const revalidate = 30;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const cat = getForumCategories(dict).find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: { absolute: seoTitle(cat.name) },
    description: clipDesc(cat.description),
    openGraph: { type: "website", title: cat.name, description: cat.description, images: ogImages(locale) },
    alternates: {
      canonical: path("community", locale, `/${category}`),
      languages: { it: path("community", "it", `/${category}`), en: path("community", "en", `/${category}`), "x-default": path("community", "it", `/${category}`) },
    },
  };
}

function timeAgo(iso: string, dict: ReturnType<typeof getDictionary>) {
  const diffMin = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 60) return `${diffMin} ${dict.news.minAgo}`;
  const diffH = Math.round(diffMin / 60);
  if (diffH < 24) return `${diffH} ${dict.news.hAgo}`;
  return `${Math.round(diffH / 24)} ${dict.news.dAgo}`;
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const { sort } = await searchParams;

  const cat = getForumCategories(dict).find((c) => c.slug === category);
  if (!cat) notFound();

  const sortMode: SortMode = (sort as SortMode) || "hot";
  const { threads } = await getThreads(category, sortMode, locale);

  const SORTS: { key: SortMode; label: string }[] = [
    { key: "hot", label: dict.community.sortHot },
    { key: "new", label: dict.community.sortNew },
    { key: "top", label: dict.community.sortTop },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "GoForexHub", item: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com"}/${locale}` },
              { "@type": "ListItem", position: 2, name: "Community", item: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com"}${path("community", locale)}` },
              { "@type": "ListItem", position: 3, name: cat.name, item: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com"}${path("community", locale, `/${category}`)}` },
            ],
          }),
        }}
      />
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{cat.name}</h1>
          <p className="mt-1 text-sm text-muted">{cat.description}</p>
        </div>
        <Link
          href={`/${locale}/community/${category}/nuovo`}
          className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={16} /> {dict.community.newThread}
        </Link>
      </div>

      <div className="mb-4 flex gap-2">
        {SORTS.map((s) => (
          <Link
            key={s.key}
            href={`/${locale}/community/${category}?sort=${s.key}`}
            className={`rounded-lg px-3 py-1.5 text-sm ${
              sortMode === s.key ? "bg-brand text-white" : "card text-muted hover:text-foreground"
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      <div className="card divide-y divide-border">
        {threads.length === 0 && (
          <p className="p-6 text-center text-sm text-muted">{dict.community.emptyCategory}</p>
        )}
        {threads.map((t) => (
          <Link key={t.id} href={`/${locale}/community/${category}/${t.id}`} className="flex items-start gap-4 p-4 hover:bg-surface-2">
            <div className="flex w-10 shrink-0 flex-col items-center text-muted">
              <ArrowBigUp size={18} />
              <span className="text-xs font-semibold">{t.upvotes}</span>
            </div>
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                {t.bias && <BiasBadge bias={t.bias} dict={dict} />}
                {t.instrument && <span className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted">{t.instrument}</span>}
                <p className="font-medium">{t.title}</p>
              </div>
              <p className="line-clamp-1 text-sm text-muted">{t.body}</p>
              <p className="mt-1 flex items-center gap-3 text-xs text-muted">
                <AuthorName name={t.author_name} authorId={t.author_id} />
                <span>{timeAgo(t.created_at, dict)}</span>
                <span className="flex items-center gap-1"><MessageSquare size={12} /> {t.reply_count}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

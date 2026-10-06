import { notFound } from "next/navigation";
import Link from "next/link";
import { getForumCategories } from "@/data/forumCategories";
import { getThread } from "@/lib/community";
import BiasBadge from "@/components/BiasBadge";
import AuthorName from "@/components/AuthorName";
import ReplyForm from "@/components/ReplyForm";
import VoteButtons from "@/components/VoteButtons";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { path } from "@/i18n/routes";
import { detectLang } from "@/lib/lang";
import { ogImages, seoTitle, clipDesc } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; threadId: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, category, threadId } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const { thread } = await getThread(threadId);
  if (!thread) return {};
  const suffix = `/${category}/${threadId}`;
  const threadLang = detectLang(`${thread.title} ${thread.body}`);
  const description = thread.body.replace(/\s+/g, " ").slice(0, 160);
  // Il testo di un thread è in una sola lingua: si indicizza solo la versione
  // di quella lingua, l'altra è noindex e punta alla canonica (niente duplicati).
  const canonical = path("community", threadLang, suffix);
  return {
    title: { absolute: seoTitle(thread.title, { brand: false }) },
    description: clipDesc(description),
    alternates: { canonical },
    robots: locale === threadLang ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: thread.title,
      description,
      publishedTime: thread.created_at,
      url: canonical,
      images: ogImages(threadLang),
    },
  };
}

function formatDate(iso: string, locale: Locale) {
  return new Date(iso).toLocaleString(locale === "en" ? "en-US" : "it-IT", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; threadId: string }>;
}) {
  const { locale: rawLocale, category, threadId } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const cat = getForumCategories(dict).find((c) => c.slug === category);
  if (!cat) notFound();

  const { thread, replies } = await getThread(threadId);
  if (!thread) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    headline: thread.title,
    text: thread.body,
    datePublished: thread.created_at,
    author: { "@type": "Person", name: thread.author_name },
    interactionStatistic: [
      { "@type": "InteractionCounter", interactionType: "https://schema.org/CommentAction", userInteractionCount: thread.reply_count },
      { "@type": "InteractionCounter", interactionType: "https://schema.org/LikeAction", userInteractionCount: thread.upvotes },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href={`/${locale}/community/${category}`} className="text-sm text-muted hover:text-foreground">
        ← {cat.name}
      </Link>

      <div className="card mt-4 p-5">
        <div className="flex gap-4">
          <VoteButtons threadId={thread.id} categorySlug={category} initialUpvotes={thread.upvotes} locale={locale} dict={dict} />
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              {thread.bias && <BiasBadge bias={thread.bias} dict={dict} />}
              {thread.instrument && (
                <span className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted">{thread.instrument}</span>
              )}
            </div>
            <h1 className="text-xl font-bold">{thread.title}</h1>
            <p className="mt-1 text-xs text-muted">
              <AuthorName name={thread.author_name} authorId={thread.author_id} /> · {formatDate(thread.created_at, locale)}
            </p>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{thread.body}</p>
          </div>
        </div>
      </div>

      <div className="my-6">
        <AdSlot slot="5555555555" className="min-h-[100px]" />
      </div>

      <h2 className="mb-4 font-semibold">{replies.length} {dict.thread.repliesTitle}</h2>
      <div className="space-y-3">
        {replies.map((r) => (
          <div key={r.id} className="card p-4">
            <p className="text-sm leading-relaxed">{r.body}</p>
            <p className="mt-2 text-xs text-muted">
              <AuthorName name={r.author_name} authorId={r.author_id} /> · {formatDate(r.created_at, locale)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <ReplyForm threadId={thread.id} categorySlug={category} dict={dict} locale={locale} />
      </div>
    </div>
  );
}

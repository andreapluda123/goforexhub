import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getForumCategories } from "@/data/forumCategories";
import NewThreadForm from "@/components/NewThreadForm";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function NewThreadPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const cat = getForumCategories(dict).find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-1 text-2xl font-bold">{dict.community.newThread}</h1>
      <p className="mb-6 text-sm text-muted">{cat.name}</p>
      <NewThreadForm categorySlug={category} dict={dict} locale={locale} />
    </div>
  );
}

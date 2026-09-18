import { MetadataRoute } from "next";
import { FORUM_CATEGORIES } from "@/data/forumCategories";
import { getThreads } from "@/lib/community";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "always", priority: 1 },
    { url: `${siteUrl}/calendario`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteUrl}/news`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteUrl}/community`, changeFrequency: "hourly", priority: 0.8 },
    { url: `${siteUrl}/broker-partner`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/segnali-telegram`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/chi-siamo`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteUrl}/disclaimer`, changeFrequency: "monthly", priority: 0.2 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = FORUM_CATEGORIES.map((c) => ({
    url: `${siteUrl}/community/${c.slug}`,
    changeFrequency: "hourly" as const,
    priority: 0.7,
  }));

  let threadRoutes: MetadataRoute.Sitemap = [];
  try {
    const { threads } = await getThreads(undefined, "new");
    threadRoutes = threads.map((t) => ({
      url: `${siteUrl}/community/${t.category_slug}/${t.id}`,
      lastModified: t.last_reply_at ?? t.created_at,
      changeFrequency: "daily" as const,
      priority: 0.5,
    }));
  } catch {
    // sitemap non deve mai bloccarsi se il DB non è raggiungibile
  }

  return [...staticRoutes, ...categoryRoutes, ...threadRoutes];
}

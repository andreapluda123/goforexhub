import { MetadataRoute } from "next";
import { CATEGORY_SLUGS } from "@/data/forumCategories";
import { getThreads } from "@/lib/community";
import { LOCALES } from "@/i18n/config";

const STATIC_PATHS = [
  { path: "", changeFrequency: "always" as const, priority: 1 },
  { path: "/calendario", changeFrequency: "hourly" as const, priority: 0.9 },
  { path: "/news", changeFrequency: "hourly" as const, priority: 0.9 },
  { path: "/community", changeFrequency: "hourly" as const, priority: 0.8 },
  { path: "/broker-partner", changeFrequency: "weekly" as const, priority: 0.6 },
  { path: "/segnali-telegram", changeFrequency: "weekly" as const, priority: 0.6 },
  { path: "/chi-siamo", changeFrequency: "monthly" as const, priority: 0.3 },
  { path: "/disclaimer", changeFrequency: "monthly" as const, priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";

  const staticRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    STATIC_PATHS.map((s) => ({
      url: `${siteUrl}/${locale}${s.path}`,
      changeFrequency: s.changeFrequency,
      priority: s.priority,
    }))
  );

  const categoryRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    CATEGORY_SLUGS.map((slug) => ({
      url: `${siteUrl}/${locale}/community/${slug}`,
      changeFrequency: "hourly" as const,
      priority: 0.7,
    }))
  );

  let threadRoutes: MetadataRoute.Sitemap = [];
  try {
    const { threads } = await getThreads(undefined, "new");
    threadRoutes = LOCALES.flatMap((locale) =>
      threads.map((t) => ({
        url: `${siteUrl}/${locale}/community/${t.category_slug}/${t.id}`,
        lastModified: t.last_reply_at ?? t.created_at,
        changeFrequency: "daily" as const,
        priority: 0.5,
      }))
    );
  } catch {
    // sitemap non deve mai bloccarsi se il DB non è raggiungibile
  }

  return [...staticRoutes, ...categoryRoutes, ...threadRoutes];
}

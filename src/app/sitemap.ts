import { MetadataRoute } from "next";
import { CATEGORY_SLUGS } from "@/data/forumCategories";
import { getThreads } from "@/lib/community";
import { LOCALES } from "@/i18n/config";
import { path, RouteKey } from "@/i18n/routes";
import { detectLang } from "@/lib/lang";
import { GUIDE_KEYS, GUIDE_SLUGS, HUB_KEYS } from "@/data/guideSlugs";
import { entryPath, publishedEntries } from "@/data/guideSections";
import { getLatestArticles } from "@/lib/articles/store";
import { SMC_SLUG } from "@/data/smcUi";
import { TOOL_KEYS, TOOL_SLUGS } from "@/data/toolSlugs";
import { COURSE_IDS, COURSE_LEVEL, COURSE_UPDATED, coursePath, lessonKeys } from "@/data/course";
import { GUIDES_UPDATED } from "@/data/guides";
import { SECTIONS_UPDATED } from "@/data/guideSections/ui";
import { TOOLS_UPDATED } from "@/data/tools";
import { GOLDFLOW_SLUG } from "@/data/goldflow";
import { PRODUCT_KEYS, PRODUCT_SLUGS } from "@/data/products";

const STATIC_ROUTES: { key: RouteKey; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { key: "calendario", changeFrequency: "hourly", priority: 0.9 },
  { key: "news", changeFrequency: "hourly", priority: 0.9 },
  { key: "community", changeFrequency: "hourly", priority: 0.8 },
  { key: "analisi", changeFrequency: "daily", priority: 0.9 },
  { key: "accademia", changeFrequency: "weekly", priority: 0.9 },
  { key: "sale-segnali", changeFrequency: "weekly", priority: 0.8 },
  { key: "guide", changeFrequency: "weekly", priority: 0.8 },
  { key: "strumenti", changeFrequency: "weekly", priority: 0.8 },
  { key: "indicatori", changeFrequency: "weekly", priority: 0.7 },
  { key: "broker-partner", changeFrequency: "weekly", priority: 0.6 },
  { key: "carta-crypto", changeFrequency: "monthly", priority: 0.5 },
  { key: "segnali-telegram", changeFrequency: "weekly", priority: 0.6 },
  { key: "chi-siamo", changeFrequency: "monthly", priority: 0.3 },
  { key: "disclaimer", changeFrequency: "monthly", priority: 0.2 },
  { key: "privacy", changeFrequency: "monthly", priority: 0.2 },
  { key: "termini", changeFrequency: "monthly", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";

  const homeRoutes: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    changeFrequency: "always",
    priority: 1,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${siteUrl}/${l}`])) },
  }));

  const staticRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    STATIC_ROUTES.map((s) => ({
      url: `${siteUrl}${path(s.key, locale)}`,
      changeFrequency: s.changeFrequency,
      priority: s.priority,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${siteUrl}${path(s.key, l)}`])) },
    }))
  );

  const categoryRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    CATEGORY_SLUGS.map((slug) => ({
      url: `${siteUrl}${path("community", locale, `/${slug}`)}`,
      changeFrequency: "hourly" as const,
      priority: 0.7,
    }))
  );

  const guideRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    GUIDE_KEYS.map((key) => ({
      url: `${siteUrl}${path("guide", locale, `/${GUIDE_SLUGS[key][locale]}`)}`,
      lastModified: new Date(GUIDES_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  const entryRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    HUB_KEYS.flatMap((kind) =>
      publishedEntries(kind).map((e) => ({
        url: `${siteUrl}${entryPath(kind, e, locale)}`,
        lastModified: new Date(SECTIONS_UPDATED),
        changeFrequency: "monthly" as const,
        priority: kind === "glossary" ? 0.6 : 0.7,
      }))
    )
  );

  const toolRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    TOOL_KEYS.map((key) => ({
      url: `${siteUrl}${path("strumenti", locale, `/${TOOL_SLUGS[key][locale]}`)}`,
      lastModified: new Date(TOOLS_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }))
  );

  const goldFlowRoutes: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${siteUrl}${path("strumenti", locale, `/${GOLDFLOW_SLUG}`)}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    PRODUCT_KEYS.map((key) => ({
      url: `${siteUrl}${path("indicatori", locale, `/${PRODUCT_SLUGS[key][locale]}`)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  const courseRoutes: MetadataRoute.Sitemap = COURSE_IDS.filter((c) => COURSE_LEVEL[c] === 0).flatMap((course) =>
    (["it", "en"] as const).flatMap((loc) => [
      { url: `${siteUrl}${coursePath(course, loc)}`, lastModified: new Date(COURSE_UPDATED), changeFrequency: "monthly" as const, priority: 0.9 },
      ...lessonKeys(course).map((key) => ({
        url: `${siteUrl}${coursePath(course, loc, key)}`,
        lastModified: new Date(COURSE_UPDATED),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ])
  );

  let threadRoutes: MetadataRoute.Sitemap = [];
  try {
    const { threads } = await getThreads(undefined, "new");
    threadRoutes = threads.map((t) => ({
      url: `${siteUrl}${path("community", detectLang(`${t.title} ${t.body}`), `/${t.category_slug}/${t.id}`)}`,
      lastModified: t.last_reply_at ?? t.created_at,
      changeFrequency: "daily" as const,
      priority: 0.5,
    }));
  } catch {
    // sitemap non deve mai bloccarsi se il DB non è raggiungibile
  }

  const smcRoutes: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${siteUrl}${path("analisi", locale, `/${SMC_SLUG}`)}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  let articleRoutes: MetadataRoute.Sitemap = [];
  try {
    const articles = await getLatestArticles(500);
    articleRoutes = articles.flatMap((a) =>
      LOCALES.map((locale) => ({
        url: `${siteUrl}${path("analisi", locale, `/${a.slug}`)}`,
        lastModified: a.created_at,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    );
  } catch {
    // il sitemap non deve mai bloccarsi
  }

  return [...homeRoutes, ...staticRoutes, ...guideRoutes, ...entryRoutes, ...courseRoutes, ...toolRoutes, ...goldFlowRoutes, ...productRoutes, ...articleRoutes, ...smcRoutes, ...categoryRoutes, ...threadRoutes];
}

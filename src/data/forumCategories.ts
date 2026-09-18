import { ForumCategory } from "@/types";
import { Dictionary } from "@/i18n/dictionaries";

export const CATEGORY_SLUGS = [
  "analisi-e-visioni",
  "segnali-e-trade-idea",
  "strategie-e-sistemi",
  "diario-di-trading",
  "broker-e-piattaforme",
  "principianti",
] as const;

export function getForumCategories(dict: Dictionary): ForumCategory[] {
  return CATEGORY_SLUGS.map((slug) => ({
    slug,
    name: dict.categories[slug].name,
    description: dict.categories[slug].description,
  }));
}

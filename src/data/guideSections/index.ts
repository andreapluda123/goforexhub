import type { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { GUIDE_SLUGS, HubKey } from "../guideSlugs";
import { GLOSSARY_ENTRIES } from "./glossary";
import { EVENT_ENTRIES } from "./events";
import { INSTRUMENT_ENTRIES } from "./instruments";
import type { EventEntry, GlossaryEntry, InstrumentEntry } from "./types";

export type AnyEntry = GlossaryEntry | EventEntry | InstrumentEntry;

const BY_KIND: Record<HubKey, AnyEntry[]> = {
  glossary: GLOSSARY_ENTRIES,
  events: EVENT_ENTRIES,
  instruments: INSTRUMENT_ENTRIES,
};

export function entriesOf<K extends HubKey>(kind: K): (K extends "glossary" ? GlossaryEntry : K extends "events" ? EventEntry : InstrumentEntry)[] {
  return BY_KIND[kind] as never;
}

export function findEntry(kind: HubKey, slug: string): AnyEntry | undefined {
  return BY_KIND[kind].find((e) => e.slug.it === slug || e.slug.en === slug);
}

export function findEntryByKey(kind: HubKey, key: string): AnyEntry | undefined {
  return BY_KIND[kind].find((e) => e.key === key || e.slug.en === key);
}

// L'evento NFP ha già la sua guida dedicata: le pagine "evento" rimandano a quella per non duplicare i contenuti.
export function entryPath(kind: HubKey, entry: AnyEntry, locale: Locale) {
  if (kind === "events" && entry.key === "nfp") return path("guide", locale, `/${GUIDE_SLUGS.nfp[locale]}`);
  return path("guide", locale, `/${GUIDE_SLUGS[kind][locale]}/${entry.slug[locale]}`);
}

export function hubPath(kind: HubKey, locale: Locale) {
  return path("guide", locale, `/${GUIDE_SLUGS[kind][locale]}`);
}

// Voci pubblicabili come pagina a sé (per sitemap e generateStaticParams).
export function publishedEntries(kind: HubKey) {
  return BY_KIND[kind].filter((e) => !(kind === "events" && e.key === "nfp"));
}

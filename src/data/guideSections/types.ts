// Voci di approfondimento della sezione Guide: glossario, eventi economici, coppie e strumenti.
// Ogni voce ha uno slug per lingua, il contenuto in italiano e in inglese e i collegamenti ad altre voci.

export interface GlossaryText {
  term: string;
  def: string; // definizione breve (una o due frasi)
  more: string; // perché conta e come si usa
  ex: string; // esempio pratico
}

export interface GlossaryEntry {
  key: string;
  slug: { it: string; en: string };
  it: GlossaryText;
  en: GlossaryText;
  related: string[]; // chiavi di altri termini
  learn?: string; // "lesson:beginner/chiave" | "lesson:ict/chiave" | "tool:chiave"
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SectionText {
  title: string;
  summary: string; // meta description / occhiello
  blocks: { h: string; p?: string[]; ul?: string[] }[];
  faq: FaqItem[];
}

export interface EventEntry {
  key: string;
  slug: { it: string; en: string };
  it: SectionText;
  en: SectionText;
  related: string[]; // chiavi di altri eventi
  learn?: string;
}

export interface InstrumentEntry {
  key: string;
  slug: { it: string; en: string };
  tv: string; // simbolo TradingView
  it: SectionText;
  en: SectionText;
  related: string[]; // chiavi di altri strumenti
  learn?: string;
}

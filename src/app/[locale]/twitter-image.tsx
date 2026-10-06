import { renderOg, OG_SIZE, OG_TYPE } from "@/lib/ogImage";

export const alt = "GoForexHub";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

const COPY = {
  it: { kicker: "Calendario · News · Strumenti · Community", title: "Calendario economico, news forex e community di trading", subtitle: "Analisi di mercato, calcolatori gratuiti e segnali su Telegram" },
  en: { kicker: "Calendar · News · Tools · Community", title: "Economic calendar, forex news and trading community", subtitle: "Market analysis, free calculators and signals on Telegram" },
};

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return renderOg(COPY[locale === "en" ? "en" : "it"]);
}

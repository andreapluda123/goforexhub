import type { Locale } from "@/i18n/config";

const IT = [" il ", " la ", " di ", " che ", " per ", " con ", " non ", " una ", " un ", " del ", " sono ", " come ", " nel ", " della ", " più "];
const EN = [" the ", " and ", " to ", " of ", " is ", " you ", " for ", " in ", " that ", " are ", " with ", " it ", " your "];

// Euristica leggera per capire in che lingua è scritto un post della community.
export function detectLang(text: string): Locale {
  const t = ` ${text.toLowerCase().replace(/[^a-zàèéìòù\s]/g, " ").replace(/\s+/g, " ")} `;
  const count = (words: string[]) => words.reduce((n, w) => n + (t.split(w).length - 1), 0);
  return count(EN) > count(IT) ? "en" : "it";
}

// Un thread appartiene a una lingua se il testo è in quella lingua; i titoli
// bilingui ("Italiano / English") compaiono in entrambe.
export function threadInLocale(t: { title: string; body: string }, locale: Locale): boolean {
  const halves = t.title.split(" / ");
  if (halves.length === 2 && detectLang(halves[0]) !== detectLang(halves[1])) return true;
  return detectLang(`${t.title} ${t.body}`) === locale;
}

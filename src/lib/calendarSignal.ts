// Colora il dato "attuale" del calendario economico rispetto alle attese (o al dato precedente
// se non c'è una previsione), come su ForexFactory: verde = meglio delle attese, rosso = peggio,
// giallo = in linea. Per un piccolo gruppo di indicatori (disoccupazione, richieste di sussidio)
// un valore più basso è quello positivo: la lista qui sotto li tiene in conto.

export type CalendarSignal = "good" | "bad" | "flat" | null; // null = nessun confronto possibile

const LOWER_IS_BETTER = [
  "unemployment",
  "jobless claims",
  "claims",
  "disoccupazione",
  "sussidi di disoccupazione",
  "richieste di sussidi",
];

function isLowerBetter(title: string): boolean {
  const t = title.toLowerCase();
  return LOWER_IS_BETTER.some((k) => t.includes(k));
}

// "15.2B" -> 15_200_000_000, "-33" -> -33, "4.50%" -> 4.5. Torna null se non c'è un numero.
export function parseCalendarValue(raw: string | null): number | null {
  if (!raw) return null;
  const s = raw.trim();
  if (!s || s === "—") return null;
  const m = s.match(/-?\d+(?:[.,]\d+)?/);
  if (!m) return null;
  const n = parseFloat(m[0].replace(",", "."));
  if (Number.isNaN(n)) return null;
  const suffix = s.slice((m.index ?? 0) + m[0].length).trim().charAt(0).toUpperCase();
  const mult = suffix === "K" ? 1e3 : suffix === "M" ? 1e6 : suffix === "B" ? 1e9 : suffix === "T" ? 1e12 : 1;
  return n * mult;
}

export function calendarSignal(title: string, actual: string | null, forecast: string | null, previous: string | null): CalendarSignal {
  const a = parseCalendarValue(actual);
  if (a === null) return null; // non ancora pubblicato
  const forecastNum = parseCalendarValue(forecast);
  const base = forecastNum !== null ? forecastNum : parseCalendarValue(previous);
  if (base === null) return null;
  if (a === base) return "flat";
  const good = isLowerBetter(title) ? a < base : a > base;
  return good ? "good" : "bad";
}

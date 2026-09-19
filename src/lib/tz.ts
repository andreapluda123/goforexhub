import type { Locale } from "@/i18n/config";

// Il feed del calendario è in ora di New York. Sul sito italiano mostriamo l'ora
// italiana, su quello inglese UTC, e lo dichiariamo sempre nell'interfaccia.
export const CALENDAR_TZ: Record<Locale, string> = { it: "Europe/Rome", en: "UTC" };

export function dayInTz(ts: number, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(ts);
}

export function timeInTz(ts: number, tz: string): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ts);
}

export function todayIn(tz: string): string {
  return dayInTz(Date.now(), tz);
}

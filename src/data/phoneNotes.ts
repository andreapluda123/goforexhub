import type { Locale } from "@/i18n/config";
import type { PhoneNote } from "@/components/cinema/PhoneMock";

// Notifiche mostrate nel telefono: descrivono il FORMATO di cio' che si riceve, senza strumenti, prezzi o risultati inventati.
export function phoneNotes(locale: Locale): PhoneNote[] {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  return [
    { app: "GoForexHub", title: t("Avviso di apertura", "Opening alert"), body: t("I trader stanno per entrare: il segnale completo arriva subito.", "The traders are about to enter: the full signal follows right away."), when: t("ora", "now"), tone: "alert" },
    { app: "GoForexHub", title: t("Segnale completo", "Full signal"), body: t("Strumento, direzione, entrata, stop e take profit. Solo testo.", "Instrument, direction, entry, stop and take profits. Plain text."), when: t("1 min fa", "1m ago"), tone: "signal" },
    { app: "GoForexHub", title: t("Aggiornamento", "Update"), body: t("Take profit preso, stop a pareggio o chiusura anticipata.", "Take profit hit, stop moved to breakeven, or an early close."), when: t("più tardi", "later"), tone: "update" },
    { app: "GoForexHub", title: t("Stop colpito", "Stopped out"), body: t("Anche i trade in perdita arrivano: li vedi tutti.", "Losing trades arrive too: you see every one of them."), when: t("più tardi", "later"), tone: "stop" },
  ];
}

import type { Locale } from "@/i18n/config";
import type { PhoneNote } from "@/components/cinema/PhoneMock";

// Notifiche di esempio mostrate nel telefono (anteprima grafica, non segnali veri).
export function phoneNotes(locale: Locale): PhoneNote[] {
  const t = (it: string, en: string) => (locale === "it" ? it : en);
  return [
    { app: "GoForexHub", title: "XAUUSD · SELL NOW", body: t("Avviso di apertura: il segnale completo arriva subito.", "Opening alert: the full signal follows right away."), when: t("ora", "now"), tone: "alert" },
    { app: "GoForexHub", title: "XAUUSD SELL · limit", body: t("Entrata 3 982–3 986 · Stop 3 996 · TP 3 970 / 3 958 / 3 940", "Entry 3,982–3,986 · Stop 3,996 · TP 3,970 / 3,958 / 3,940"), when: t("1 min fa", "1m ago"), tone: "signal" },
    { app: "GoForexHub", title: t("Aggiornamento · TP 1 preso", "Update · TP 1 hit"), body: t("Stop a pareggio sul resto della posizione.", "Stop moved to breakeven on the rest of the position."), when: t("42 min fa", "42m ago"), tone: "update" },
    { app: "GoForexHub", title: t("Aggiornamento · stop colpito", "Update · stopped out"), body: t("Un altro trade chiuso in perdita: lo vedi anche questo.", "Another trade closed at a loss: you see those too."), when: t("ieri", "yesterday"), tone: "stop" },
  ];
}

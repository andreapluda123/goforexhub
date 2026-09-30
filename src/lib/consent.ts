declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "gfh_cookie_consent";

// localStorage puo' lanciare in modalita' privata/con storage bloccato: non deve mai rompere il render.
export function getStoredConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function storeConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // se non si riesce a salvare, il banner semplicemente si mostrera' di nuovo alla prossima visita
  }
}

// Aggiorna lo stato di Google Consent Mode v2 (letto sia da gtag.js/GA sia dal tag AdSense,
// purche' il default sia stato impostato PRIMA che questi script partano — vedi GoogleAnalytics.tsx).
export function applyConsent(choice: ConsentChoice): void {
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    analytics_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
}

import { Locale } from "@/i18n/config";

const COPY: Record<Locale, { subject: string; heading: string; body: string; cta: string; footer: string }> = {
  it: {
    subject: "Il tuo indicatore è pronto — GoForexHub",
    heading: "Grazie per l'acquisto!",
    body: "In allegato trovi il file .pine con il codice sorgente completo. Per la guida passo-passo su come installarlo su TradingView (anche se parti da zero), apri il link qui sotto: resta valido per rivedere il codice e le istruzioni in qualsiasi momento.",
    cta: "Apri il codice e la guida all'installazione",
    footer: "Hai bisogno di aiuto? Rispondi a questa email.",
  },
  en: {
    subject: "Your indicator is ready — GoForexHub",
    heading: "Thanks for your purchase!",
    body: "The .pine file with the full source code is attached. For the step-by-step TradingView install guide (even if you're starting from zero), open the link below: it stays valid so you can revisit the code and instructions anytime.",
    cta: "Open the code and install guide",
    footer: "Need help? Just reply to this email.",
  },
};

export function buildOrderEmail(locale: Locale, productTitle: string, successUrl: string) {
  const c = COPY[locale];
  const html = `
    <div style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; max-width: 480px; margin: 0 auto; color: #111;">
      <h1 style="font-size: 20px;">${c.heading}</h1>
      <p style="font-size: 14px; color: #333;">${productTitle}</p>
      <p style="font-size: 14px; line-height: 1.6; color: #333;">${c.body}</p>
      <p style="margin: 24px 0;">
        <a href="${successUrl}" style="display: inline-block; background: #0ea5e9; color: #fff; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">${c.cta}</a>
      </p>
      <p style="font-size: 12px; color: #888;">${c.footer}</p>
    </div>
  `;
  return { subject: c.subject, html };
}

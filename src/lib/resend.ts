import { Resend } from "resend";

let client: Resend | null | undefined;

// Singleton lato server: RESEND_API_KEY assente -> null (invio email disabilitato, non blocca la delivery).
export function getResend(): Resend | null {
  if (client !== undefined) return client;
  const key = process.env.RESEND_API_KEY;
  client = key ? new Resend(key) : null;
  return client;
}

export const EMAIL_FROM = process.env.RESEND_FROM_EMAIL || "GoForexHub <ordini@goforexhub.com>";

import { getStripe } from "@/lib/stripe";
import { ProductKey } from "@/data/products";
import type { PurchaseVersion } from "@/lib/products/sources";

// Gli acquisti fatti prima di questa data riguardano l'indicatore precedente (VIDYA XAU M30 v4): ricevono ancora quello.
const SMC_LAUNCH_UNIX = Date.parse("2026-11-19T00:00:00Z") / 1000;

// Vera fonte di verità per la delivery: chiede a Stripe (non al webhook, che può non essere
// ancora arrivato o non configurato) se questa sessione ha pagato per questo prodotto, e di quale versione.
export async function purchaseVersion(sessionId: string, product: ProductKey): Promise<PurchaseVersion | null> {
  if (!sessionId) return null;
  const stripe = getStripe();
  if (!stripe) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid" || session.metadata?.product !== product) return null;
    return session.created < SMC_LAUNCH_UNIX ? "legacy" : "current";
  } catch {
    return null;
  }
}

export async function verifyPurchase(sessionId: string, product: ProductKey): Promise<boolean> {
  return (await purchaseVersion(sessionId, product)) !== null;
}

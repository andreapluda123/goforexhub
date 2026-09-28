import { getStripe } from "@/lib/stripe";
import { ProductKey } from "@/data/products";

// Vera fonte di verità per la delivery: chiede a Stripe (non al webhook, che può non essere
// ancora arrivato o non configurato) se questa sessione ha pagato per questo prodotto.
export async function verifyPurchase(sessionId: string, product: ProductKey): Promise<boolean> {
  if (!sessionId) return false;
  const stripe = getStripe();
  if (!stripe) return false;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" && session.metadata?.product === product;
  } catch {
    return false;
  }
}

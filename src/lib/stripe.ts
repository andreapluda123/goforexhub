import Stripe from "stripe";

let client: Stripe | null | undefined;

// Singleton lato server: STRIPE_SECRET_KEY assente in locale senza chiavi -> null (checkout disabilitato).
export function getStripe(): Stripe | null {
  if (client !== undefined) return client;
  const key = process.env.STRIPE_SECRET_KEY;
  client = key ? new Stripe(key) : null;
  return client;
}

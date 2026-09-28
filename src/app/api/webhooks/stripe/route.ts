import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

// Registra l'acquisto in Supabase per contabilità/IVA. La delivery vera e propria
// (mostrare il codice) NON dipende da questo webhook: avviene leggendo la Checkout
// Session direttamente sulla pagina di successo, quindi funziona anche se il
// webhook non è ancora configurato in Stripe.
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: "Webhook non configurato" }, { status: 503 });

  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Firma mancante" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return NextResponse.json({ error: "Firma non valida" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const product = session.metadata?.product;
    if (product && session.payment_status === "paid") {
      const admin = createAdminClient();
      if (admin) {
        await admin.from("purchases").upsert(
          {
            product,
            stripe_session_id: session.id,
            email: session.customer_details?.email ?? null,
            amount_cents: session.amount_total ?? 0,
            currency: session.currency ?? "eur",
          },
          { onConflict: "stripe_session_id" }
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}

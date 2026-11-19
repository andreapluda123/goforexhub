import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/public";
import { getResend, EMAIL_FROM } from "@/lib/resend";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { findProductKeyBySlug, PRODUCTS, PRODUCT_SLUGS } from "@/data/products";
import { PRODUCT_SOURCES, PRODUCT_FILE_NAMES } from "@/lib/products/sources";
import { buildOrderEmail } from "@/lib/products/orderEmail";

export const dynamic = "force-dynamic";

// Registra l'acquisto in Supabase per contabilità/IVA e manda l'email di conferma con il codice
// in allegato (backup se il cliente chiude la pagina di successo senza copiare/scaricare). La
// delivery immediata sulla pagina di successo NON dipende da questo webhook: avviene leggendo la
// Checkout Session direttamente, quindi funziona anche se il webhook non è ancora configurato.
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
    const productParam = session.metadata?.product;
    const key = productParam ? findProductKeyBySlug(productParam) : undefined;
    const email = session.customer_details?.email ?? null;

    if (key && session.payment_status === "paid") {
      const admin = createAdminClient();
      if (admin) {
        await admin.from("purchases").upsert(
          {
            product: key,
            stripe_session_id: session.id,
            email,
            amount_cents: session.amount_total ?? 0,
            currency: session.currency ?? "eur",
            refund_consent: session.metadata?.refundConsent === "1",
          },
          { onConflict: "stripe_session_id" }
        );
      }

      const resend = getResend();
      if (resend && email) {
        const localeParam = session.metadata?.locale ?? "";
        const locale = isLocale(localeParam) ? localeParam : DEFAULT_LOCALE;
        const slug = PRODUCT_SLUGS[key][locale];
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";
        const successUrl = `${siteUrl}${path("indicatori", locale, `/${slug}`)}/successo?session_id=${session.id}`;
        const { subject, html } = buildOrderEmail(locale, PRODUCTS[key][locale].shortTitle, successUrl);
        try {
          await resend.emails.send({
            from: EMAIL_FROM,
            to: email,
            subject,
            html,
            attachments: [{ filename: PRODUCT_FILE_NAMES[key], content: Buffer.from(PRODUCT_SOURCES[key]).toString("base64") }],
          });
        } catch {
          // l'email è un backup: se fallisce, il cliente ha comunque gia' ricevuto tutto sulla pagina di successo
        }
      }
    }
  }

  return NextResponse.json({ received: true });
}

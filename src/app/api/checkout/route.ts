import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { findProductKeyBySlug, PRODUCTS, PRODUCT_PRICE_CENTS, PRODUCT_CURRENCY, PRODUCT_SLUGS } from "@/data/products";

export const dynamic = "force-dynamic";

// Crea una Stripe Checkout Session per il prodotto richiesto e reindirizza l'utente
// alla pagina di pagamento hosted da Stripe. Nessuna carta o dato di pagamento passa da qui.
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ error: "Pagamenti non configurati" }, { status: 503 });

  const form = await req.formData();
  const productParam = String(form.get("product") ?? "");
  const localeParam = String(form.get("locale") ?? "");
  const key = findProductKeyBySlug(productParam);
  const locale = isLocale(localeParam) ? localeParam : DEFAULT_LOCALE;
  if (!key) return NextResponse.json({ error: "Prodotto sconosciuto" }, { status: 400 });

  // Il checkbox lato pagina impedisce già l'invio senza consenso (attributo HTML "required"),
  // questo è solo il controllo lato server: senza consenso esplicito all'esecuzione immediata
  // non si può escludere il diritto di recesso di 14 giorni sui contenuti digitali (art. 59 Codice del Consumo).
  if (form.get("refundConsent") !== "1") return NextResponse.json({ error: "Consenso richiesto" }, { status: 400 });

  const copy = PRODUCTS[key][locale];
  const slug = PRODUCT_SLUGS[key][locale];
  // L'origine della richiesta (non NEXT_PUBLIC_SITE_URL, sempre produzione) cosi' il redirect
  // post-pagamento torna dove il checkout e' partito: localhost in sviluppo, preview su un
  // deploy di anteprima Vercel, il dominio vero in produzione.
  const siteUrl = req.nextUrl.origin;
  const productUrl = `${siteUrl}${path("indicatori", locale, `/${slug}`)}`;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: PRODUCT_CURRENCY,
          unit_amount: PRODUCT_PRICE_CENTS[key],
          product_data: { name: copy.shortTitle, description: copy.description },
        },
      },
    ],
    success_url: `${productUrl}/successo?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: productUrl,
    // refundConsent registrato come prova del consenso espresso richiesto dall'art. 59 Codice del Consumo.
    metadata: { product: key, locale, refundConsent: "1" },
  });

  if (!session.url) return NextResponse.json({ error: "Impossibile creare il checkout" }, { status: 502 });
  return NextResponse.redirect(session.url, { status: 303 });
}

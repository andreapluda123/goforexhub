import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { findProductKeyBySlug, PRODUCTS } from "@/data/products";
import { purchaseVersion } from "@/lib/products/verifyPurchase";
import { sourceFor } from "@/lib/products/sources";
import ProductGuide from "@/components/ProductGuide";

type Params = Promise<{ locale: string; product: string }>;
type Search = Promise<{ session_id?: string }>;

const UI: Record<
  Locale,
  {
    title: string;
    invalidTitle: string;
    invalidBody: string;
    backToProduct: string;
  }
> = {
  it: {
    title: "Pagamento riuscito — ecco il tuo indicatore",
    invalidTitle: "Acquisto non trovato",
    invalidBody: "Questo link non risulta collegato a un pagamento completato. Se hai appena pagato, controlla di aver seguito il link ricevuto da Stripe; altrimenti torna alla pagina del prodotto.",
    backToProduct: "Torna alla pagina del prodotto",
  },
  en: {
    title: "Payment successful — here's your indicator",
    invalidTitle: "Purchase not found",
    invalidBody: "This link isn't linked to a completed payment. If you just paid, make sure you followed the link from Stripe; otherwise go back to the product page.",
    backToProduct: "Back to the product page",
  },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return { title: UI[locale].title, robots: { index: false, follow: false } };
}

export default async function ProductSuccessPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { locale: raw, product } = await params;
  const { session_id: sessionId } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = findProductKeyBySlug(product);
  if (!key) notFound();

  const ui = UI[locale];
  const c = PRODUCTS[key][locale];
  const version = sessionId ? await purchaseVersion(sessionId, key) : null;

  if (!version) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">{ui.invalidTitle}</h1>
        <p className="mt-3 text-muted">{ui.invalidBody}</p>
        <Link href={path("indicatori", locale, `/${product}`)} className="mt-6 inline-block text-accent-2 hover:underline">
          {ui.backToProduct}
        </Link>
      </div>
    );
  }

  const legacy = version === "legacy";
  const code = sourceFor(key, version);
  const downloadUrl = `/api/products/${product}/download?session_id=${encodeURIComponent(sessionId!)}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">{ui.title}</h1>
      <p className="mt-1 text-sm text-muted">{legacy ? "VIDYA XAU M30 v4" : c.shortTitle}</p>

      <ProductGuide locale={locale} code={code} downloadUrl={downloadUrl} legacy={legacy} />
    </div>
  );
}

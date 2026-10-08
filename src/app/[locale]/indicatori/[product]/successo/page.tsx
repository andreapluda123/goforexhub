import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { findProductKeyBySlug, PRODUCTS } from "@/data/products";
import { verifyPurchase } from "@/lib/products/verifyPurchase";
import { PRODUCT_SOURCES } from "@/lib/products/sources";
import CopyCodeBlock from "@/components/CopyCodeBlock";

type Params = Promise<{ locale: string; product: string }>;
type Search = Promise<{ session_id?: string }>;

type Step = { title: string; detail?: string };

const UI: Record<
  Locale,
  {
    title: string;
    installHeading: string;
    steps: Step[];
    note: string;
    alertsHeading: string;
    alertsSteps: Step[];
    copy: string;
    copied: string;
    download: string;
    invalidTitle: string;
    invalidBody: string;
    backToProduct: string;
  }
> = {
  it: {
    title: "Pagamento riuscito — ecco il tuo indicatore",
    installHeading: "Come installarlo su TradingView (guida completa, anche se parti da zero)",
    steps: [
      {
        title: "Se non hai un account TradingView, creane uno gratuito",
        detail: "Vai su tradingview.com, clicca \"Registrati\" in alto a destra e crea un account gratuito (basta un'email). Non serve nessun piano a pagamento.",
      },
      {
        title: "Apri un grafico",
        detail: "Una volta dentro, in alto a sinistra c'è la barra di ricerca del simbolo: scrivi lo strumento che vuoi analizzare (es. XAUUSD per l'oro, EURUSD, ecc.) e apri il grafico.",
      },
      {
        title: "Apri il Pine Editor",
        detail: "In basso nella pagina del grafico c'è una barra di schede (Pine Editor, Strategy Tester, Alert...). Clicca su \"Pine Editor\". Se non la vedi, clicca sulla piccola freccia o sui tre puntini per aprire il pannello in basso.",
      },
      {
        title: "Cancella il codice di esempio",
        detail: "Il Pine Editor si apre con un piccolo script di esempio già scritto. Clicca dentro l'editor, seleziona tutto (Ctrl+A su Windows, Cmd+A su Mac) e cancella (Canc/Backspace).",
      },
      {
        title: "Copia e incolla il codice",
        detail: "Clicca \"Copia codice\" qui sotto, poi incollalo nel Pine Editor (Ctrl+V o Cmd+V) al posto del codice che hai appena cancellato.",
      },
      {
        title: "Salva",
        detail: "Clicca l'icona a forma di dischetto in alto a destra dell'editor (\"Salva\"). Puoi lasciare il nome proposto o rinominarlo, ad esempio \"Zone Trader XAU\".",
      },
      {
        title: "Aggiungi al grafico",
        detail: "Clicca il bottone verde \"Aggiungi al grafico\" (o \"Add to chart\") in alto a destra dell'editor. L'indicatore appare subito sul grafico, con le zone di domanda (verdi) e offerta (rosse), i triangoli di ritorno e il pannello in alto a destra. Le zone si formano dopo le candele impulsive: su un grafico dell'oro intraday (es. 5m o 15m) ne vedrai subito alcune.",
      },
      {
        title: "Personalizza i parametri (facoltativo)",
        detail: "Sul grafico, vicino al nome \"ZT XAU Zones\" in alto a sinistra, clicca sull'icona a forma di ingranaggio per aprire le impostazioni: puoi cambiare la dimensione del pip (0,10 per l'oro), la soglia dell'impulso, l'età delle zone, stop e modalità dei take profit. Se lo usi su un altro mercato, adatta prima pip e soglia.",
      },
    ],
    note: "Il Pine Editor è disponibile solo da browser desktop o dall'app desktop di TradingView (Windows/Mac), non dall'app per smartphone. Una volta aggiunto, l'indicatore resta sul grafico anche se poi lo controlli da mobile.",
    alertsHeading: "Bonus: ricevere una notifica quando arriva un segnale",
    alertsSteps: [
      {
        title: "Apri il pannello avvisi",
        detail: "Clic destro in un punto qualsiasi del grafico e scegli \"Aggiungi avviso\" (o l'icona a forma di sveglia nella barra laterale destra).",
      },
      {
        title: "Scegli la condizione",
        detail: "Nel menu \"Condizione\" seleziona \"Zone Trader XAU - Zone Map (ZT XAU Zones)\", poi scegli \"Zone Trader BUY retest\" o \"Zone Trader SELL retest\" secondo cosa vuoi monitorare.",
      },
      {
        title: "Scegli come vuoi essere avvisato",
        detail: "Imposta la frequenza su \"Solo alla chiusura della barra\": il ritorno sulla zona viene valutato anche sulla candela aperta e potrebbe sparire prima della chiusura. Puoi ricevere una notifica pop-up, email, o su app mobile (se hai attivato le notifiche push di TradingView), poi clicca \"Crea\".",
      },
    ],
    copy: "Copia codice",
    copied: "Copiato!",
    download: "Scarica file .pine",
    invalidTitle: "Acquisto non trovato",
    invalidBody: "Questo link non risulta collegato a un pagamento completato. Se hai appena pagato, controlla di aver seguito il link ricevuto da Stripe; altrimenti torna alla pagina del prodotto.",
    backToProduct: "Torna alla pagina del prodotto",
  },
  en: {
    title: "Payment successful — here's your indicator",
    installHeading: "How to install it on TradingView (full guide, even if you're starting from zero)",
    steps: [
      {
        title: "If you don't have a TradingView account, create a free one",
        detail: "Go to tradingview.com, click \"Sign up\" in the top right and create a free account (just an email is enough). No paid plan needed.",
      },
      {
        title: "Open a chart",
        detail: "Once logged in, use the symbol search box in the top left: type the instrument you want (e.g. XAUUSD for gold, EURUSD, etc.) and open its chart.",
      },
      {
        title: "Open the Pine Editor",
        detail: "At the bottom of the chart page there's a row of tabs (Pine Editor, Strategy Tester, Alerts...). Click \"Pine Editor\". If you don't see it, click the small arrow or the three-dot menu to open the bottom panel.",
      },
      {
        title: "Delete the sample code",
        detail: "The Pine Editor opens with a small example script already written. Click inside the editor, select all (Ctrl+A on Windows, Cmd+A on Mac) and delete it.",
      },
      {
        title: "Copy and paste the code",
        detail: "Click \"Copy code\" below, then paste it into the Pine Editor (Ctrl+V or Cmd+V) where the deleted code was.",
      },
      {
        title: "Save",
        detail: "Click the floppy-disk icon in the top right of the editor (\"Save\"). You can keep the suggested name or rename it, e.g. \"Zone Trader XAU\".",
      },
      {
        title: "Add to chart",
        detail: "Click the green \"Add to chart\" button in the top right of the editor. The indicator appears immediately on the chart, with the demand (green) and supply (red) zones, the return triangles and the status panel in the top right. Zones form after impulsive candles: on an intraday gold chart (e.g. 5m or 15m) you will see some right away.",
      },
      {
        title: "Customize the settings (optional)",
        detail: "On the chart, next to the \"ZT XAU Zones\" name in the top left, click the gear icon to open the settings: you can change the pip size (0.10 for gold), the impulse threshold, zone age, stop and take profit mode. If you use it on another market, adapt pip size and threshold first.",
      },
    ],
    note: "The Pine Editor is only available from a desktop browser or the TradingView desktop app (Windows/Mac), not from the phone app. Once added, the indicator stays on the chart even when you later check it from mobile.",
    alertsHeading: "Bonus: get notified when a signal appears",
    alertsSteps: [
      {
        title: "Open the alert panel",
        detail: "Right-click anywhere on the chart and choose \"Add alert\" (or the alarm-clock icon in the right sidebar).",
      },
      {
        title: "Choose the condition",
        detail: "In the \"Condition\" dropdown select \"Zone Trader XAU - Zone Map (ZT XAU Zones)\", then choose \"Zone Trader BUY retest\" or \"Zone Trader SELL retest\" depending on what you want to monitor.",
      },
      {
        title: "Choose how you want to be notified",
        detail: "Set the frequency to \"Once per bar close\": the return to a zone is also evaluated on the open candle and could disappear before it closes. You can get a pop-up, email, or mobile push notification (if TradingView push notifications are enabled), then click \"Create\".",
      },
    ],
    copy: "Copy code",
    copied: "Copied!",
    download: "Download .pine file",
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
  const ok = sessionId ? await verifyPurchase(sessionId, key) : false;

  if (!ok) {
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

  const code = PRODUCT_SOURCES[key];
  const downloadUrl = `/api/products/${product}/download?session_id=${encodeURIComponent(sessionId!)}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">{ui.title}</h1>
      <p className="mt-1 text-sm text-muted">{c.shortTitle}</p>

      <h2 className="mt-8 text-lg font-semibold">{ui.installHeading}</h2>
      <ol className="mt-4 list-decimal space-y-4 pl-5 text-sm">
        {ui.steps.map((s) => (
          <li key={s.title}>
            <p className="font-medium">{s.title}</p>
            {s.detail && <p className="mt-0.5 text-muted">{s.detail}</p>}
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <CopyCodeBlock code={code} copyLabel={ui.copy} copiedLabel={ui.copied} />
      </div>

      <a
        href={downloadUrl}
        className="mt-4 inline-block rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:border-accent-2"
      >
        {ui.download}
      </a>

      <p className="mt-6 rounded-lg border border-border bg-black/5 p-3 text-xs text-muted dark:bg-white/5">{ui.note}</p>

      <h2 className="mt-10 text-lg font-semibold">{ui.alertsHeading}</h2>
      <ol className="mt-4 list-decimal space-y-4 pl-5 text-sm">
        {ui.alertsSteps.map((s) => (
          <li key={s.title}>
            <p className="font-medium">{s.title}</p>
            {s.detail && <p className="mt-0.5 text-muted">{s.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

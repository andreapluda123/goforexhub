import { ShieldCheck, Zap, BarChart3, Headset } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Broker Partner Consigliato",
  description: "Scopri il broker forex che consigliamo alla nostra community: condizioni di trading, piattaforme e come aprire un conto.",
  alternates: { canonical: "/broker-partner" },
};

const FEATURES = [
  { icon: ShieldCheck, title: "Regolamentato", text: "Broker autorizzato e vigilato dalle autorità finanziarie competenti." },
  { icon: Zap, title: "Esecuzione Rapida", text: "Spread competitivi e esecuzione degli ordini a bassa latenza." },
  { icon: BarChart3, title: "Piattaforme Complete", text: "MT4, MT5 e piattaforme proprietarie con strumenti di analisi avanzati." },
  { icon: Headset, title: "Supporto in Italiano", text: "Assistenza clienti dedicata in lingua italiana." },
];

export default function BrokerPartnerPage() {
  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || "Il Nostro Broker Partner";
  const brokerUrl = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL || "#";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          BROKER PARTNER UFFICIALE
        </p>
        <h1 className="text-3xl font-bold">{brokerName}</h1>
        <p className="mt-3 text-muted">
          Il broker che usiamo personalmente e consigliamo alla community di GoForexHub per
          affidabilità, condizioni di trading e assistenza.
        </p>
        <a
          href={brokerUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-6 inline-block rounded-lg bg-brand px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Apri un Conto Gratuito
        </a>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="card p-5">
            <f.icon size={22} className="mb-2 text-accent-2" />
            <p className="font-semibold">{f.title}</p>
            <p className="mt-1 text-sm text-muted">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 card p-5 text-sm text-muted">
        <p className="mb-2 font-semibold text-foreground">Nota sulla trasparenza</p>
        <p>
          GoForexHub riceve una commissione di affiliazione quando apri un conto tramite i nostri
          link, senza alcun costo aggiuntivo per te. Questo ci permette di mantenere gratuiti il
          sito, la community e la sala segnali Telegram. Il trading in prodotti a leva comporta un
          elevato livello di rischio.
        </p>
      </div>
    </div>
  );
}

import { Send, Bell, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sala Segnali Trading Gratuita su Telegram",
  description: "Unisciti alla sala segnali forex gratuita di GoForexHub su Telegram: segnali operativi, aggiornamenti in tempo reale e community.",
  alternates: { canonical: "/segnali-telegram" },
};

const POINTS = [
  "Segnali operativi su forex, oro e indici con entry, stop loss e target",
  "Aggiornamenti in tempo reale sulle posizioni aperte",
  "Commento giornaliero sugli eventi macro più importanti",
  "100% gratuito, nessuna carta di credito richiesta",
];

export default function SegnaliTelegramPage() {
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <Send size={28} />
      </div>
      <h1 className="text-3xl font-bold">Sala Segnali Gratuita</h1>
      <p className="mt-3 text-muted">
        Entra nel canale Telegram di GoForexHub e ricevi i nostri segnali di trading gratuitamente,
        insieme a migliaia di altri traders.
      </p>

      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 font-semibold text-black transition hover:opacity-90"
      >
        <Bell size={18} /> Entra Ora Gratis
      </a>

      <div className="mt-10 space-y-3 text-left">
        {POINTS.map((p) => (
          <div key={p} className="flex items-start gap-3 card p-4">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-sm">{p}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted">
        I segnali hanno finalità informativa ed educativa e non costituiscono consulenza
        finanziaria personalizzata. Il trading comporta rischi, opera sempre con consapevolezza.
      </p>
    </div>
  );
}

import { Bell, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";

const t = (l: Locale, it: string, en: string) => (l === "it" ? it : en);

// Descrive come e' fatta la scheda di un segnale, senza numeri ne' strumenti: si usa quando non c'e' ancora un trade vero da mostrare.
export default function FormatCard({ locale }: { locale: Locale }) {
  const rows = [
    { icon: Bell, title: t(locale, "Avviso di apertura", "Opening alert"), text: t(locale, "Una riga, appena i trader stanno per entrare.", "One line, as soon as the traders are about to enter.") },
    { icon: ShieldCheck, title: t(locale, "Il segnale", "The signal"), text: t(locale, "Strumento, direzione, entrata, stop loss e take profit.", "Instrument, direction, entry, stop loss and take profits.") },
    { icon: CheckCircle2, title: t(locale, "Gli aggiornamenti", "The updates"), text: t(locale, "Take profit preso, stop a pareggio, chiusura anticipata.", "Take profit hit, stop to breakeven, early close.") },
    { icon: XCircle, title: t(locale, "Gli stop colpiti", "Stops that get hit"), text: t(locale, "Anche le perdite: nessun trade viene nascosto.", "Losses too: no trade is ever hidden.") },
  ];
  return (
    <article className="card p-5">
      <p className="eyebrow mb-4 text-[10px] text-gold">{t(locale, "Come è fatta una scheda", "What a card looks like")}</p>
      <ol className="space-y-4">
        {rows.map((r, i) => (
          <li key={r.title} className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand"><r.icon size={16} /></span>
            <span><span className="block text-sm font-bold">{i + 1}. {r.title}</span><span className="text-xs leading-relaxed text-muted">{r.text}</span></span>
          </li>
        ))}
      </ol>
    </article>
  );
}

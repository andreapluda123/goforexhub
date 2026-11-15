import { ArrowDownRight, ArrowUpRight, Bell, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { STATUS_LABEL, type DemoSignal } from "@/data/rooms";

const t = (l: Locale, it: string, en: string) => (l === "it" ? it : en);

// I numeri dei dati di esempio sono neutri ("3982", "1.1285"): qui prendono il formato della lingua ("3982" / "3,982" e "1,1285" / "1.1285").
function num(v: string, l: Locale) {
  return v.replace(/\d+(?:\.\d+)?/g, (m) => {
    const dec = m.includes(".") ? m.split(".")[1].length : 0;
    return new Intl.NumberFormat(l === "it" ? "it-IT" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: l === "en" }).format(Number(m));
  });
}

// Scheda di testo di un segnale: strumento, direzione, entrata, stop, take profit e aggiornamenti. Niente immagini.
export default function SignalCard({ s, locale, sample = false }: { s: DemoSignal; locale: Locale; sample?: boolean }) {
  const buy = s.side === "buy";
  const closed = s.status === "target" || s.status === "stopped" || s.status === "closed";
  const tone = s.status === "stopped" ? "text-danger" : s.status === "target" || s.status === "tp" || s.status === "breakeven" ? "text-accent" : "text-accent-2";
  return (
    <article className="card overflow-hidden">
      {s.lead && !closed && (
        <div className="flex items-center gap-2 border-b border-border bg-accent-2/10 px-4 py-2 text-xs font-semibold text-accent-2">
          <Bell size={13} /> {t(locale, "Avviso di apertura", "Opening alert")}: {s.symbol} {buy ? "BUY" : "SELL"} NOW
        </div>
      )}
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${buy ? "bg-accent/15 text-accent" : "bg-danger/15 text-danger"}`}>
              {buy ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight">
                {s.symbol} <span className={buy ? "text-accent" : "text-danger"}>{buy ? "BUY" : "SELL"}</span>
              </p>
              <p className="text-xs text-muted">{s.orderType[locale]} · {s.when[locale]}</p>
            </div>
          </div>
          <span className={`rounded-full border border-border px-2.5 py-1 text-xs font-semibold ${tone}`}>{STATUS_LABEL[s.status][locale]}</span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <div className="rounded-lg bg-surface-2 p-2.5">
            <dt className="text-[11px] uppercase tracking-wide text-muted">{t(locale, "Entrata", "Entry")}</dt>
            <dd className="mt-0.5 font-mono font-semibold">{num(s.entry, locale)}</dd>
          </div>
          <div className="rounded-lg bg-surface-2 p-2.5">
            <dt className="text-[11px] uppercase tracking-wide text-muted">Stop loss</dt>
            <dd className="mt-0.5 font-mono font-semibold text-danger">{num(s.stop, locale)}</dd>
          </div>
          <div className="col-span-2 rounded-lg bg-surface-2 p-2.5">
            <dt className="text-[11px] uppercase tracking-wide text-muted">Take profit</dt>
            <dd className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 font-mono font-semibold">
              {s.tps.map((tp, i) => (
                <span key={tp} className={i < s.tpReached ? "text-accent" : ""}>
                  {i < s.tpReached && <CheckCircle2 size={12} className="mr-1 inline" />}TP{i + 1} {num(tp, locale)}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <ShieldCheck size={13} /> {t(locale, "Rapporto rischio/rendimento dichiarato", "Risk/reward, as stated by the trader")}: {s.rr}
        </p>

        {s.updates.length > 0 && (
          <ol className="mt-4 space-y-2 border-t border-border pt-3">
            {s.updates.map((u) => (
              <li key={u.when.it + u.text.it} className="flex items-start gap-2 text-sm">
                {u.kind === "stop" ? <XCircle size={15} className="mt-0.5 shrink-0 text-danger" /> : <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />}
                <span className="flex-1 font-medium">{u.text[locale]}</span>
                <span className="shrink-0 text-xs text-muted">{u.when[locale]}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      {sample && <p className="border-t border-border bg-surface-2 px-4 py-1.5 text-[11px] text-muted">{t(locale, "Esempio grafico: non è un segnale reale.", "Sample only: not a real signal.")}</p>}
    </article>
  );
}

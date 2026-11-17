import { CheckCircle2, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { type DemoSignal } from "@/data/rooms";
import CopyLevels from "@/components/rooms/CopyLevels";

const t = (l: Locale, it: string, en: string) => (l === "it" ? it : en);

// I numeri sono neutri ("3982", "1.1285"): qui prendono il formato della lingua.
function num(v: string, l: Locale) {
  return v.replace(/\d+(?:\.\d+)?/g, (m) => {
    const dec = m.includes(".") ? m.split(".")[1].length : 0;
    return new Intl.NumberFormat(l === "it" ? "it-IT" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: l === "en" }).format(Number(m));
  });
}

const CHIP = {
  open: { it: "Attivo", en: "Active" },
  tp: { it: "Attivo · target preso", en: "Active · TP hit" },
  breakeven: { it: "Stop a pareggio", en: "Stop at breakeven" },
  target: { it: "Chiuso · target", en: "Closed · targets hit" },
  closed: { it: "Chiuso", en: "Closed" },
  stopped: { it: "Chiuso · stop", en: "Closed · stopped out" },
  cancelled: { it: "Annullato", en: "Cancelled" },
} as const;

// Scheda di un segnale: direzione e strumento, stato, barra SL → entrata → take profit, livelli, ultimo movimento e "Copia i livelli".
// Sempre scura (come le schede dei canali), con il bordo del colore della direzione. Niente immagini.
export default function SignalCard({ s, locale, sample = false }: { s: DemoSignal; locale: Locale; sample?: boolean }) {
  const buy = s.side === "buy";
  const edge = buy ? "#3ddc97" : "#ef4f55";
  const closed = s.status === "target" || s.status === "stopped" || s.status === "closed" || s.status === "cancelled";
  const last = s.updates[s.updates.length - 1];
  const lastTone = last?.kind === "stop" ? "#ff7a80" : "#3ddc97";
  const stops = [
    { key: "SL", reached: s.status === "stopped", color: "#ef4f55", hollow: true },
    { key: locale === "it" ? "ENTRATA" : "ENTRY", reached: true, color: "#f3efe6", hollow: false },
    ...s.tps.map((_, i) => ({ key: `TP${i + 1}`, reached: i < s.tpReached, color: "#3ddc97", hollow: i >= s.tpReached })),
  ];
  const copy = [`${s.symbol} ${s.orderType[locale].toUpperCase()}`, `${locale === "it" ? "Entrata" : "Entry"} ${s.entry}`, `SL ${s.stop}`, ...s.tps.map((tp, i) => `TP${i + 1} ${tp}`)].join("\n");
  const cols = s.tps.length >= 3 ? "grid-cols-3" : s.tps.length === 2 ? "grid-cols-2" : "grid-cols-1";

  return (
    <article className="overflow-hidden rounded-[28px] bg-[#17130f] text-[#f3efe6] shadow-lg" style={{ borderLeft: `6px solid ${edge}`, opacity: closed ? 0.92 : 1 }}>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-base font-extrabold uppercase tracking-wide text-[#17130f]" style={{ background: edge }}>
            <span aria-hidden>{buy ? "▲" : "▼"}</span> {s.orderType[locale]}
          </span>
          <span className="font-mono text-lg font-extrabold tracking-wider">{s.symbol}</span>
          <span className="ml-auto rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-bold text-[#cfc8b8]">{CHIP[s.status][locale]}</span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          {last ? (
            <p className="text-xl font-bold" style={{ color: lastTone }}>{last.text[locale]}</p>
          ) : (
            <>
              <span className="h-1.5 w-14 rounded bg-[#cfc8b8]/70" />
              <span className="text-[#a79f8f]">{t(locale, "nessun aggiornamento ancora", "no update yet")}</span>
            </>
          )}
        </div>

        <div className="mt-5" aria-hidden>
          <div className="relative flex items-center justify-between px-2.5">
            <span className="absolute inset-x-3 top-1/2 h-1.5 -translate-y-1/2 rounded bg-white/10" />
            {stops.map((p) => (
              <span key={p.key} className="relative h-5 w-5 rounded-full border-[3px]" style={{ borderColor: p.color, background: p.hollow ? "#17130f" : p.color }} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] font-bold tracking-widest text-[#a79f8f]">
            {stops.map((p) => <span key={p.key}>{p.key}</span>)}
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-3 font-mono">
          <div className="col-span-2 rounded-2xl bg-white/[0.06] px-4 py-3">
            <dt className="text-xs font-bold uppercase tracking-widest text-[#a79f8f]">{t(locale, "Entrata", "Entry")}</dt>
            <dd className="mt-1 text-2xl font-extrabold">{num(s.entry, locale)}</dd>
          </div>
          <div className="rounded-2xl bg-white/[0.06] px-4 py-3">
            <dt className="text-xs font-bold uppercase tracking-widest text-[#a79f8f]">Stop</dt>
            <dd className="mt-1 text-2xl font-extrabold text-[#ff7a80]">{num(s.stop, locale)}</dd>
          </div>
        </dl>
        {s.tps.length > 0 && (
          <dl className={`mt-3 grid gap-3 font-mono ${cols}`}>
            {s.tps.map((tp, i) => (
              <div key={`${tp}-${i}`} className="rounded-2xl bg-white/[0.06] px-4 py-3">
                <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#a79f8f]">
                  TP{i + 1} {i < s.tpReached && <CheckCircle2 size={13} className="text-[#3ddc97]" />}
                </dt>
                <dd className={`mt-1 text-2xl font-extrabold ${i < s.tpReached ? "text-[#3ddc97]" : ""}`}>{num(tp, locale)}</dd>
              </div>
            ))}
          </dl>
        )}

        {s.updates.length > 1 && (
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer text-[#a79f8f]">{t(locale, "Storia del segnale", "Signal history")} ({s.updates.length})</summary>
            <ol className="mt-2 space-y-2">
              {s.updates.map((u) => (
                <li key={u.when.it + u.text.it} className="flex items-start gap-2">
                  {u.kind === "stop" ? <XCircle size={15} className="mt-0.5 shrink-0 text-[#ff7a80]" /> : <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#3ddc97]" />}
                  <span className="flex-1 font-medium">{u.text[locale]}</span>
                  <span className="shrink-0 text-xs text-[#a79f8f]">{u.when[locale]}</span>
                </li>
              ))}
            </ol>
          </details>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/10 pt-4">
          <span className="text-[#a79f8f]">{last ? `${s.updates.length} ${t(locale, s.updates.length === 1 ? "aggiornamento" : "aggiornamenti", s.updates.length === 1 ? "update" : "updates")}` : t(locale, "Nessun movimento", "No move yet")}</span>
          <CopyLevels text={copy} label={t(locale, "Copia i livelli", "Copy the levels")} done={t(locale, "Copiato", "Copied")} />
          <span className="ml-auto font-mono text-lg font-bold text-[#cfc8b8]">{s.when[locale]}</span>
        </div>
        {s.rr !== "—" && <p className="mt-3 text-xs text-[#a79f8f]">{t(locale, "Rapporto rischio/rendimento dichiarato dal trader", "Risk/reward as stated by the trader")}: {s.rr}</p>}
      </div>
      {sample && <p className="border-t border-white/10 bg-white/5 px-5 py-1.5 text-[11px] text-[#a79f8f]">{t(locale, "Esempio grafico: non è un segnale reale.", "Sample only: not a real signal.")}</p>}
    </article>
  );
}

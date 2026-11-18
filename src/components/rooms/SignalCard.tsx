import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { type DemoSignal } from "@/data/rooms";
import SignalFooter from "@/components/rooms/SignalFooter";

const t = (l: Locale, it: string, en: string) => (l === "it" ? it : en);

// I numeri sono neutri ("3982", "1.1285"): qui prendono il formato della lingua.
function num(v: string, l: Locale) {
  return v.replace(/\d+(?:\.\d+)?/g, (m) => {
    const dec = m.includes(".") ? m.split(".")[1].length : 0;
    return new Intl.NumberFormat(l === "it" ? "it-IT" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: l === "en" }).format(Number(m));
  });
}
const pipsStr = (v: number, l: Locale) => `${v > 0 ? "+" : ""}${new Intl.NumberFormat(l === "it" ? "it-IT" : "en-US", { maximumFractionDigits: 1 }).format(v)}`;

// Scheda di un segnale, come quelle dei canali professionali: direzione e strumento, stato, risultato in pips in grande, barra
// SL → entrata → take profit con il tratto verde fino a dove e' arrivato, riquadri dei livelli, aggiornamenti e "Copia i livelli".
// Sempre scura, con il bordo del colore della direzione. `timeOnly`: nell'elenco con i giorni si mostra solo l'ora.
export default function SignalCard({ s, locale, sample = false, timeOnly = false }: { s: DemoSignal; locale: Locale; sample?: boolean; timeOnly?: boolean }) {
  const buy = s.side === "buy";
  const edge = buy ? "#3ddc97" : "#ef4f55";
  const closed = s.status === "target" || s.status === "stopped" || s.status === "closed" || s.status === "cancelled";
  const hasUpdates = s.updates.length > 0;
  const chip = (
    s.status === "cancelled" ? { text: t(locale, "Annullato", "Cancelled"), cls: "bg-white/10 text-[#cfc8b8]" }
    : s.status === "stopped" ? { text: t(locale, "Chiuso · stop", "Closed · stopped out"), cls: "bg-[#ef4f55]/15 text-[#ff7a80]" }
    : s.status === "target" ? { text: t(locale, "Chiuso · target", "Closed · targets hit"), cls: "bg-[#3ddc97]/15 text-[#3ddc97]" }
    : s.status === "closed" ? { text: s.tpReached > 0 ? t(locale, `TP${s.tpReached} preso · chiuso`, `TP${s.tpReached} hit · closed`) : t(locale, "Chiuso", "Closed"), cls: "bg-[#3ddc97]/15 text-[#3ddc97]" }
    : s.status === "tp" ? { text: t(locale, `TP${s.tpReached} preso`, `TP${s.tpReached} hit`), cls: "bg-[#3ddc97]/15 text-[#3ddc97]" }
    : s.status === "breakeven" ? { text: t(locale, "Stop a pareggio", "Stop at breakeven"), cls: "bg-white/10 text-[#cfc8b8]" }
    : hasUpdates ? { text: t(locale, "In corso", "Running"), cls: "bg-[#3ddc97]/15 text-[#3ddc97]" }
    : { text: t(locale, "Attivo", "Active"), cls: "bg-white/10 text-[#cfc8b8]" }
  );

  // Barra: SL a sinistra, poi entrata, poi i take profit. Il tratto verde va dall'entrata all'ultimo TP preso.
  const nodes = [{ key: "SL" }, { key: t(locale, "ENTRATA", "ENTRY") }, ...s.tps.map((_, i) => ({ key: `TP${i + 1}` }))];
  const pos = (i: number) => (nodes.length > 1 ? (i / (nodes.length - 1)) * 100 : 0);
  const reachedIdx = s.tpReached > 0 ? Math.min(s.tpReached + 1, nodes.length - 1) : 1;
  const stopped = s.status === "stopped";
  const fillFrom = pos(1);
  const fillTo = stopped ? pos(0) : pos(reachedIdx);
  const fillLeft = Math.min(fillFrom, fillTo);
  const fillWidth = Math.abs(fillTo - fillFrom);

  const copy = [`${s.symbol} ${s.orderType[locale].toUpperCase()}`, `${t(locale, "Entrata", "Entry")} ${s.entry}`, `SL ${s.stop}`, ...s.tps.map((tp, i) => `TP${i + 1} ${tp}`)].join("\n");
  const rows = s.updates.map((u) => ({
    label: u.label[locale],
    pips: u.pips !== null ? `${pipsStr(u.pips, locale)} pips` : null,
    tone: (u.kind === "stop" ? "stop" : u.kind === "tp" || u.kind === "target" ? "ok" : "run") as "run" | "ok" | "stop",
  }));
  const bigTone = s.pips !== null && s.pips < 0 ? "#ff7a80" : "#3ddc97";

  return (
    <article className="min-w-0 max-w-full overflow-hidden rounded-[28px] bg-[#17130f] text-[#f3efe6] shadow-lg" style={{ borderLeft: `6px solid ${edge}`, opacity: closed ? 0.95 : 1 }}>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-sm font-extrabold uppercase tracking-wide text-[#17130f]" style={{ background: edge }}>
            <span aria-hidden>{buy ? "▲" : "▼"}</span> {s.orderType[locale]}
          </span>
          <span className="font-mono text-base font-bold tracking-wider text-[#cfc8b8]">{s.symbol}</span>
          <span className={`ml-auto rounded-full px-3.5 py-1.5 text-sm font-bold ${chip.cls}`}>{chip.text}</span>
        </div>

        <div className="mt-4 min-h-[3.25rem]">
          {s.pips !== null ? (
            <p className="flex items-baseline gap-2"><span className="text-5xl font-extrabold leading-none tracking-tight" style={{ color: bigTone }}>{pipsStr(s.pips, locale)}</span><span className="text-[#a79f8f]">{closed ? t(locale, "pips di risultato", "pips result") : t(locale, "pips finora", "pips so far")}</span></p>
          ) : (
            <div className="flex items-center gap-3 pt-2"><span className="h-1.5 w-14 rounded bg-[#cfc8b8]/70" /><span className="text-[#a79f8f]">{s.status === "open" && !hasUpdates ? t(locale, "in attesa del primo aggiornamento", "waiting for the first update") : t(locale, "nessun risultato dichiarato", "no result stated yet")}</span></div>
          )}
        </div>

        <div className="mt-5 px-3" aria-hidden>
          <div className="relative h-5">
            <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded bg-white/10" />
            <span className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded" style={{ left: `${fillLeft}%`, width: `${fillWidth}%`, background: stopped ? "#ef4f55" : "#3ddc97" }} />
            {nodes.map((p, i) => {
              const hit = i === 1 || (i >= 2 && i - 1 <= s.tpReached) || (i === 0 && stopped);
              const color = i === 0 ? "#ef4f55" : i === 1 ? "#f3efe6" : "#3ddc97";
              return <span key={p.key} className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px]" style={{ left: `${pos(i)}%`, borderColor: color, background: hit ? color : "#17130f" }} />;
            })}
          </div>
          <div className="relative mt-1.5 h-4 text-[10px] font-bold tracking-widest text-[#a79f8f]">
            {nodes.map((p, i) => <span key={p.key} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${pos(i)}%` }}>{p.key}</span>)}
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-6 gap-2 font-mono sm:[grid-template-columns:var(--cols)]" style={{ "--cols": `repeat(${2 + s.tps.length}, minmax(0, 1fr))` } as React.CSSProperties}>
          <div className="col-span-3 min-w-0 rounded-xl bg-white/[0.06] px-3 py-2.5 sm:col-span-1">
            <dt className="text-[10px] font-bold uppercase tracking-widest text-[#a79f8f]">{t(locale, "Entrata", "Entry")}</dt>
            <dd className="mt-0.5 break-words text-xl font-extrabold leading-tight">{num(s.entry, locale)}</dd>
          </div>
          <div className="col-span-3 min-w-0 rounded-xl bg-white/[0.06] px-3 py-2.5 sm:col-span-1">
            <dt className="text-[10px] font-bold uppercase tracking-widest text-[#a79f8f]">Stop</dt>
            <dd className="mt-0.5 break-words text-xl font-extrabold leading-tight text-[#ff7a80]">{num(s.stop, locale)}</dd>
          </div>
          {s.tps.map((tp, i) => {
            const hit = i < s.tpReached;
            const span = s.tps.length === 1 ? "col-span-6" : s.tps.length === 2 || s.tps.length === 4 ? "col-span-3" : "col-span-2";
            return (
              <div key={`${tp}-${i}`} className={`${span} min-w-0 rounded-xl px-3 py-2.5 sm:col-span-1 ${hit ? "bg-[#3ddc97]/15 ring-1 ring-[#3ddc97]/50" : "bg-white/[0.06]"}`}>
                <dt className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#a79f8f]">TP{i + 1} {hit && <CheckCircle2 size={12} className="text-[#3ddc97]" />}</dt>
                <dd className={`mt-0.5 break-words text-xl font-extrabold leading-tight ${hit ? "text-[#3ddc97]" : ""}`}>{num(tp, locale)}</dd>
              </div>
            );
          })}
        </dl>

        <SignalFooter
          rows={rows}
          copy={copy}
          time={timeOnly ? s.time : s.when[locale]}
          labels={{ updates: t(locale, "Aggiornamenti", "Updates"), hide: t(locale, "Nascondi", "Hide"), copy: t(locale, "Copia i livelli", "Copy the levels"), copied: t(locale, "Copiato", "Copied") }}
        />
        {s.rr !== "—" && <p className="mt-3 text-xs text-[#a79f8f]">{t(locale, "Rapporto rischio/rendimento dichiarato dal trader", "Risk/reward as stated by the trader")}: {s.rr}</p>}
      </div>
      {sample && <p className="border-t border-white/10 bg-white/5 px-5 py-1.5 text-[11px] text-[#a79f8f]">{t(locale, "Esempio grafico: non è un segnale reale.", "Sample only: not a real signal.")}</p>}
    </article>
  );
}

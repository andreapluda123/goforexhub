"use client";

import { useState } from "react";
import { DEMO_SIGNALS } from "@/data/productLanding";

type Labels = { sl: string; entry: string; tp: string; rr: string };

// Scheda del trade di esempio: mostra i livelli che l'indicatore disegna sul grafico (entry, stop, TP 1-2-3).
// I numeri sono illustrativi (dichiarato in pagina): nessun risultato, nessun "target colpito".
export default function IndicatorDemo({ labels, note, title }: { labels: Labels; note: string; title: string }) {
  const [i, setI] = useState(0);
  const s = DEMO_SIGNALS[i];
  const f = (n: number) => n.toFixed(s.decimals);
  const risk = Math.abs(s.entry - s.sl);
  const rows = [
    { label: labels.sl, value: s.sl, cls: "bg-danger text-white" },
    { label: labels.entry, value: s.entry, cls: "bg-violet-600 text-white" },
    ...s.tps.map((tp, k) => ({ label: s.tps.length === 1 ? labels.tp : `${labels.tp} ${k + 1}`, value: tp, cls: "bg-accent text-black" })),
  ];

  return (
    <div className="card mx-auto w-full max-w-md overflow-hidden p-0">
      <div role="tablist" aria-label={title} className="grid grid-cols-3 border-b border-border text-center text-xs">
        {DEMO_SIGNALS.map((d, k) => (
          <button
            key={`${d.side}-${d.market}-${d.tf}-${d.mode}`}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`px-2 py-3 transition ${k === i ? (d.side === "SELL" ? "bg-danger/15 text-danger" : "bg-accent/15 text-accent-2") : "text-muted hover:text-foreground"}`}
          >
            <span className="block font-bold">{d.side}</span>
            <span className="block">{d.market} · {d.tf} · {d.mode}</span>
          </button>
        ))}
      </div>

      <div className="p-4">
        <p className="mb-3 text-xs text-muted">
          {s.market} · {s.tf} · {s.mode} · {labels.rr.split(" : ")[0].toLowerCase()} {f(risk)}
        </p>
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.label} className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold ${r.cls}`}>
              <span>— {r.label}</span>
              <span className="tabular-nums">{f(r.value)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span>{labels.rr}</span>
          <span className="font-semibold text-foreground">1 : {(Math.abs(s.tps[s.tps.length - 1] - s.entry) / risk).toFixed(1)}</span>
        </div>
        <div className="mt-1.5 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          <span className="w-1/4 bg-danger" />
          <span className="w-1/4 bg-accent" />
          <span className="w-1/4 bg-accent" />
          <span className="w-1/4 bg-accent" />
        </div>
        <p className="mt-4 text-[11px] leading-snug text-muted">{note}</p>
      </div>
    </div>
  );
}

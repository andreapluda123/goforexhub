"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type Row = { label: string; pips: string | null; tone: "run" | "ok" | "stop" };

// Piede della scheda: "Aggiornamenti · N" (si apre in una cronologia), "Copia i livelli" e l'orario.
export default function SignalFooter({ rows, copy, time, labels }: { rows: Row[]; copy: string; time: string; labels: { updates: string; hide: string; copy: string; copied: string } }) {
  const [open, setOpen] = useState(false);
  const [ok, setOk] = useState(false);
  const dot = { run: "bg-[#f3efe6]", ok: "bg-[#3ddc97]", stop: "bg-[#ff7a80]" } as const;
  return (
    <div className="mt-5 border-t border-white/10 pt-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
        {rows.length > 0 && (
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-[#f3efe6] transition hover:bg-white/10">
            {open ? labels.hide : `${labels.updates} · ${rows.length}`} <ChevronDown size={14} className={open ? "rotate-180" : ""} />
          </button>
        )}
        <button
          type="button"
          onClick={async () => {
            try { await navigator.clipboard.writeText(copy); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* appunti non disponibili */ }
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-[#f3efe6] transition hover:bg-white/10"
        >
          {ok && <Check size={14} />} {ok ? labels.copied : labels.copy}
        </button>
        <span className="ml-auto font-mono text-base font-bold text-[#a79f8f]">{time}</span>
      </div>
      {open && (
        <ol className="mt-4 space-y-3 border-l border-white/10 pl-4 text-sm">
          {rows.map((r, i) => (
            <li key={`${r.label}-${i}`} className="relative flex items-center justify-between gap-3">
              <span className={`absolute -left-[1.3rem] h-2.5 w-2.5 rounded-full ${dot[r.tone]}`} />
              <span className="font-medium text-[#e7e1d3]">{r.label}</span>
              {r.pips && <span className={`font-mono font-bold ${r.tone === "stop" ? "text-[#ff7a80]" : "text-[#3ddc97]"}`}>{r.pips}</span>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

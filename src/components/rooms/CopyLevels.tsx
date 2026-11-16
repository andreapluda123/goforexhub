"use client";

import { useState } from "react";
import { Check } from "lucide-react";

// Copia i livelli di un segnale negli appunti ("XAUUSD SELL LIMIT / Entry / SL / TP"), pronti da incollare nella piattaforma.
export default function CopyLevels({ text, label, done }: { text: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setOk(true);
          setTimeout(() => setOk(false), 1800);
        } catch {
          /* appunti non disponibili: niente da fare */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-[#f3efe6] transition hover:bg-white/10"
    >
      {ok && <Check size={14} />}
      {ok ? done : label}
    </button>
  );
}

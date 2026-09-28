"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyCodeBlock({ code, copyLabel, copiedLabel }: { code: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard non disponibile (es. contesto non sicuro): l'utente puo' comunque selezionare il testo a mano
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-black transition hover:opacity-90"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? copiedLabel : copyLabel}
      </button>
      <pre className="max-h-[32rem] overflow-auto rounded-lg bg-black/80 p-4 pt-14 text-xs leading-relaxed text-teal-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

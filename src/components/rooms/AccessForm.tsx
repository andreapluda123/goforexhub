"use client";

import { useActionState } from "react";
import { requestAccess, type ActionResult } from "@/lib/rooms/accessActions";

// Richiesta di accesso: numero del conto Vantage + accettazione delle condizioni. Il fondatore la controlla e la approva.
export default function AccessForm({ locale }: { locale: "it" | "en" }) {
  const it = locale === "it";
  const [state, action, pending] = useActionState<ActionResult, FormData>(requestAccess, {});
  return (
    <form action={action} className="mt-5 space-y-3 rounded-xl border border-border bg-background/50 p-4">
      <input type="hidden" name="locale" value={locale} />
      <label className="block text-sm font-semibold" htmlFor="account">{it ? "Numero del conto Vantage" : "Vantage account number"}</label>
      <input id="account" name="account" inputMode="numeric" autoComplete="off" placeholder={it ? "es. 12345678" : "e.g. 12345678"} className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 font-mono text-sm outline-none focus:border-accent-2" required />
      <label className="flex items-start gap-2 text-xs leading-relaxed text-muted">
        <input type="checkbox" name="consent" className="mt-0.5" required />
        <span>{it ? "Ho letto e accetto le condizioni di accesso qui sopra e acconsento a che GoForexHub veda, dal portale partner di Vantage, il numero del mio conto, i depositi e il volume operato." : "I've read and accept the access conditions above, and I agree that GoForexHub can see, from Vantage's partner portal, my account number, my deposits and the volume I trade."}</span>
      </label>
      <button disabled={pending} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 disabled:opacity-60">{pending ? (it ? "Invio…" : "Sending…") : it ? "Invia la richiesta" : "Send the request"}</button>
      {state.error && <p className="text-sm text-danger" role="alert">{state.error}</p>}
      {state.ok && <p className="text-sm text-accent" role="status">{state.ok}</p>}
    </form>
  );
}

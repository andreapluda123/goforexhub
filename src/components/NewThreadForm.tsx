"use client";

import { useActionState } from "react";
import { createThread } from "@/lib/actions";

type ActionResult = { error?: string; success?: boolean } | undefined;

export default function NewThreadForm({ categorySlug }: { categorySlug: string }) {
  const [state, formAction, pending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => createThread(formData),
    undefined
  );

  return (
    <form action={formAction} className="card space-y-4 p-5">
      <input type="hidden" name="category_slug" value={categorySlug} />

      <div>
        <label className="mb-1 block text-sm font-medium">Titolo</label>
        <input
          name="title"
          required
          minLength={5}
          maxLength={200}
          placeholder="Es. EUR/USD: setup long su ritest supporto"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Strumento (opzionale)</label>
          <input
            name="instrument"
            placeholder="Es. EURUSD"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Bias (opzionale)</label>
          <select
            name="bias"
            defaultValue=""
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
          >
            <option value="">Nessuno</option>
            <option value="long">Long</option>
            <option value="short">Short</option>
            <option value="neutral">Neutral</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Analisi / Descrizione</label>
        <textarea
          name="body"
          required
          minLength={10}
          maxLength={10000}
          rows={6}
          placeholder="Descrivi la tua analisi, entry, stop loss e target..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>

      {state?.error && <p className="text-sm text-danger">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Pubblicazione..." : "Pubblica Thread"}
      </button>
    </form>
  );
}

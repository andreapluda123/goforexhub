"use client";

import { useActionState } from "react";
import { createReply } from "@/lib/actions";

type ActionResult = { error?: string; success?: boolean } | undefined;

export default function ReplyForm({ threadId, categorySlug }: { threadId: string; categorySlug: string }) {
  const [state, formAction, pending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => createReply(threadId, categorySlug, formData),
    undefined
  );

  return (
    <form action={formAction} className="card space-y-3 p-4">
      <label className="block text-sm font-medium">Rispondi</label>
      <textarea
        name="body"
        required
        rows={3}
        placeholder="Scrivi la tua risposta..."
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
      />
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Invio..." : "Rispondi"}
      </button>
    </form>
  );
}

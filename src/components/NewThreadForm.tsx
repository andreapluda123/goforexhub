"use client";

import { useActionState } from "react";
import { createThread } from "@/lib/actions";
import { Dictionary } from "@/i18n/dictionaries";

type ActionResult = { error?: string; success?: boolean } | undefined;

export default function NewThreadForm({
  categorySlug,
  dict,
  locale,
}: {
  categorySlug: string;
  dict: Dictionary;
  locale: string;
}) {
  const [state, formAction, pending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => createThread(formData),
    undefined
  );

  return (
    <form action={formAction} className="card space-y-4 p-5">
      <input type="hidden" name="category_slug" value={categorySlug} />
      <input type="hidden" name="locale" value={locale} />

      <div>
        <label className="mb-1 block text-sm font-medium">{dict.newThreadForm.titleLabel}</label>
        <input
          name="title"
          required
          minLength={5}
          maxLength={200}
          placeholder={dict.newThreadForm.titlePlaceholder}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">{dict.newThreadForm.instrumentLabel}</label>
          <input
            name="instrument"
            placeholder={dict.newThreadForm.instrumentPlaceholder}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{dict.newThreadForm.biasLabel}</label>
          <select
            name="bias"
            defaultValue=""
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
          >
            <option value="">{dict.newThreadForm.biasNone}</option>
            <option value="long">{dict.bias.long}</option>
            <option value="short">{dict.bias.short}</option>
            <option value="neutral">{dict.bias.neutral}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">{dict.newThreadForm.bodyLabel}</label>
        <textarea
          name="body"
          required
          minLength={10}
          maxLength={10000}
          rows={6}
          placeholder={dict.newThreadForm.bodyPlaceholder}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>

      {state?.error && <p className="text-sm text-danger">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {pending ? dict.newThreadForm.submitting : dict.newThreadForm.submit}
      </button>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { useParams } from "next/navigation";
import { sendMagicLink } from "@/lib/actions";
import { Mail } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

type ActionResult = { error?: string; success?: string } | undefined;

export default function LoginPage() {
  const params = useParams();
  const rawLocale = Array.isArray(params.locale) ? params.locale[0] : params.locale;
  const locale: Locale = rawLocale && isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const [state, formAction, pending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => sendMagicLink(formData),
    undefined
  );

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-2 text-2xl font-bold">{dict.login.title}</h1>
      <p className="mb-6 text-sm text-muted">{dict.login.subtitle}</p>

      <form action={formAction} className="card space-y-4 p-5">
        <input type="hidden" name="locale" value={locale} />
        <div>
          <label className="mb-1 block text-sm font-medium">{dict.login.emailLabel}</label>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
            <Mail size={16} className="text-muted" />
            <input
              type="email"
              name="email"
              required
              placeholder="you@email.com"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
        {state?.success && <p className="text-sm text-accent">{state.success}</p>}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {pending ? dict.login.submitting : dict.login.submit}
        </button>
      </form>
    </div>
  );
}

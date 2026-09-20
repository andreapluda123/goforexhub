"use client";

import { useActionState, useState } from "react";
import { sendMagicLink, verifyCode } from "@/lib/actions";
import { Mail, KeyRound } from "lucide-react";
import { Dictionary } from "@/i18n/dictionaries";

type ActionResult = { error?: string; success?: string } | undefined;

export default function LoginForm({ locale, dict, next = "" }: { locale: string; dict: Dictionary; next?: string }) {
  const [email, setEmail] = useState("");

  const [sendState, sendAction, sending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => sendMagicLink(formData),
    undefined
  );
  const [verifyState, verifyAction, verifying] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => verifyCode(formData),
    undefined
  );

  const codeStep = Boolean(sendState?.success);

  return (
    <div className="space-y-4">
      <form action={sendAction} className="card space-y-4 p-5">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
        <div>
          <label className="mb-1 block text-sm font-medium">{dict.login.emailLabel}</label>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
            <Mail size={16} className="text-muted" />
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {sendState?.error && <p className="text-sm text-danger">{sendState.error}</p>}

        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {sending ? dict.login.submitting : dict.login.submit}
        </button>
      </form>

      {codeStep && (
        <form action={verifyAction} className="card space-y-4 p-5">
          <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
          <input type="hidden" name="email" value={email} />
          <p className="text-sm text-accent">{dict.login.codeSentHint}</p>
          <div>
            <label className="mb-1 block text-sm font-medium">{dict.login.codeLabel}</label>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
              <KeyRound size={16} className="text-muted" />
              <input
                name="code"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={10}
                placeholder="123456"
                className="w-full bg-transparent text-sm tracking-widest outline-none"
              />
            </div>
          </div>

          {verifyState?.error && <p className="text-sm text-danger">{verifyState.error}</p>}

          <button
            type="submit"
            disabled={verifying}
            className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 disabled:opacity-50"
          >
            {verifying ? dict.login.codeSubmitting : dict.login.codeSubmit}
          </button>
        </form>
      )}
    </div>
  );
}

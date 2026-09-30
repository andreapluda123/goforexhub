"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Locale } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { getStoredConsent, storeConsent, applyConsent } from "@/lib/consent";

const COPY: Record<Locale, { text: string; privacy: string; reject: string; accept: string }> = {
  it: {
    text: "Usiamo cookie tecnici (sempre attivi) e, solo con il tuo consenso, cookie di analisi e pubblicità.",
    privacy: "Privacy Policy",
    reject: "Rifiuta",
    accept: "Accetta",
  },
  en: {
    text: "We use technical cookies (always on) and, only with your consent, analytics and advertising cookies.",
    privacy: "Privacy Policy",
    reject: "Reject",
    accept: "Accept",
  },
};

export default function CookieBanner({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);
  const c = COPY[locale];

  useEffect(() => {
    // localStorage non esiste durante il render server: la scelta salvata si legge solo
    // lato client, dopo il mount, quindi il banner nasce nascosto e appare solo se serve.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(getStoredConsent() === null);
  }, []);

  function choose(choice: "granted" | "denied") {
    storeConsent(choice);
    applyConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-4 py-4 shadow-lg">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted sm:text-sm">
          {c.text}{" "}
          <Link href={path("privacy", locale)} className="underline hover:text-foreground">
            {c.privacy}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:border-accent-2"
          >
            {c.reject}
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90"
          >
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

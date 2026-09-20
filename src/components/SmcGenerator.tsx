"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SmcResult } from "@/lib/smc/engine";
import type { Described } from "@/lib/smc/describe";
import SmcChart from "./SmcChart";

interface Payload {
  result: SmcResult;
  text: Described;
  generatedAt: string;
}

interface Props {
  locale: "it" | "en";
  ui: Record<string, string>;
  checkLabels: Record<string, string>;
  telegramUrl: string;
  copyUrl: string;
  botUrl: string;
  lotCalcHref: string;
  loginHref: string;
}

const KEY = "smc_results_v1";

export default function SmcGenerator({ locale, ui, checkLabels, telegramUrl, copyUrl, botUrl, lotCalcHref, loginHref }: Props) {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [unlimited, setUnlimited] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [max, setMax] = useState(2);
  const [items, setItems] = useState<Payload[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const saved = localStorage.getItem(`${KEY}_${locale}`);
        if (saved) setItems(JSON.parse(saved));
      } catch {
        // niente storage: la pagina funziona lo stesso
      }
    });
    fetch(`/api/smc-signal?status=1&locale=${locale}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        setLoggedIn(!j.loginRequired);
        setUnlimited(Boolean(j.unlimited));
        setRemaining(typeof j.remaining === "number" ? j.remaining : null);
        setMax(j.max ?? 2);
      })
      .catch(() => setLoggedIn(false));
  }, [locale]);

  async function generate() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/smc-signal?locale=${locale}`, { cache: "no-store" });
      const j = await res.json();
      if (j.loginRequired) {
        setLoggedIn(false);
        return;
      }
      if (typeof j.remaining === "number") setRemaining(j.remaining);
      if (j.closed) setNotice(ui.closed);
      else if (j.unavailable) setNotice(ui.unavailable);
      else if (j.result) {
        const next = [{ result: j.result, text: j.text, generatedAt: j.generatedAt }, ...items].slice(0, 2);
        setItems(next);
        try {
          localStorage.setItem(`${KEY}_${locale}`, JSON.stringify(next));
        } catch {
          // ignorato
        }
      }
    } catch {
      setNotice(ui.error);
    } finally {
      setBusy(false);
    }
  }

  const exhausted = loggedIn === true && !unlimited && remaining === 0;

  return (
    <div className="space-y-6">
      {loggedIn === false && (
        <section className="card border-accent/60 bg-accent/5 p-6">
          <h2 className="text-xl font-semibold">{ui.loginTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{ui.loginText}</p>
          <Link href={loginHref} className="mt-4 inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-black hover:opacity-90">
            {ui.loginCta}
          </Link>
        </section>
      )}

      {loggedIn === true && (
        <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="text-sm text-muted">{ui.left}</p>
            <p className="text-2xl font-bold">
              {unlimited ? (
                <>∞ <span className="text-base font-normal text-muted">{ui.unlimited}</span></>
              ) : (
                <>
                  {remaining ?? "…"} <span className="text-base font-normal text-muted">{ui.of} {max}</span>
                </>
              )}
            </p>
          </div>
          {!exhausted && (
            <button
              type="button"
              onClick={generate}
              disabled={busy}
              className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90 disabled:opacity-60"
            >
              {busy ? ui.generating : ui.generate}
            </button>
          )}
        </div>
      )}

      {notice && <p className="card border-amber-500/50 bg-amber-500/5 p-4 text-sm">{notice}</p>}

      {loggedIn === true && items.map((it, idx) => (
        <Result key={it.generatedAt} p={it} ui={ui} checkLabels={checkLabels} lotCalcHref={lotCalcHref} locale={locale} first={idx === 0} />
      ))}

      {exhausted && (
        <section className="card border-accent/60 bg-accent/5 p-6">
          <h2 className="text-xl font-semibold">{ui.exhaustedTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{ui.exhaustedText}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black hover:opacity-90">
              {ui.telegramCta}
            </a>
            {copyUrl && (
              <a href={copyUrl} target="_blank" rel="noopener noreferrer sponsored" className="rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-accent-2">
                {ui.copyCta}
              </a>
            )}
            {botUrl && (
              <a href={botUrl} target="_blank" rel="noopener noreferrer sponsored" className="rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-accent-2">
                {ui.botCta}
              </a>
            )}
          </div>
          <p className="mt-3 text-xs text-muted">{ui.disclaimer3}</p>
        </section>
      )}
    </div>
  );
}

function Result({ p, ui, checkLabels, lotCalcHref, locale, first }: { p: Payload; ui: Record<string, string>; checkLabels: Record<string, string>; lotCalcHref: string; locale: "it" | "en"; first: boolean }) {
  const { result: r, text: t } = p;
  const long = r.dir === "long";
  return (
    <section className="card space-y-5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">{first ? t.title : `${ui.previous}: ${t.title}`}</h2>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${long ? "bg-emerald-500/15 text-emerald-500" : "bg-red-500/15 text-red-500"}`}>
          {long ? ui.dirLong : ui.dirShort}
        </span>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">{ui.planTitle}</h3>
        <dl className="grid gap-2 sm:grid-cols-2">
          {t.plan.map((row) => (
            <div key={row.label} className="rounded-lg bg-surface-2 px-3 py-2 text-sm">
              <dt className="text-xs text-muted">{row.label}</dt>
              <dd className="font-semibold">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted">{ui.price}: {r.price.toFixed(2)} · {ui.generatedAt} {r.atH}</p>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">{ui.chartTitle}</h3>
        <SmcChart r={r} />
      </div>

      <div>
        <h3 className="mb-2 font-semibold">{ui.howTitle}</h3>
        <div className="space-y-3">
          {t.steps.map((s) => (
            <div key={s.h}>
              <p className="text-sm font-medium">{s.h}</p>
              <p className="text-sm leading-relaxed text-muted">{s.p}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border p-4">
        <p className="text-sm">
          <span className="font-semibold">{ui.quality}:</span> {t.quality} ({r.score}/6)
        </p>
        <p className="mb-2 text-xs text-muted">{ui.qualityNote}</p>
        <ul className="space-y-1 text-sm">
          {r.checks.map((c) => (
            <li key={c.key} className={c.ok ? "" : "text-muted"}>
              {c.ok ? "✓" : "✗"} {checkLabels[c.key]}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm leading-relaxed text-muted">{t.invalidation}</p>
      <p className="text-sm leading-relaxed text-muted">
        {t.sizeNote}{" "}
        <Link href={lotCalcHref} className="text-accent-2 underline">
          {locale === "it" ? "Apri il calcolatore" : "Open the calculator"}
        </Link>
      </p>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SmcResult } from "@/lib/smc/engine";
import type { PlanState } from "@/lib/smc/planStatus";
import type { Described } from "@/lib/smc/describe";
import SmcChart from "./SmcChart";
import { SYMBOLS, tradMarketClosed, type SymbolId } from "@/lib/smc/symbols";

// Semaforo dello stato di un'analisi già generata: verde = ancora valida/positiva, giallo = in
// corso, rosso = conclusa in perdita, grigio = scaduta senza che il prezzo sia arrivato.
type Status = PlanState | "unknown";
const STATUS_DOT: Record<Status, string> = {
  pending: "bg-accent",
  open: "bg-warning",
  won: "bg-accent",
  lost: "bg-danger",
  expired: "bg-muted",
  unknown: "bg-muted",
};
const STATUS_LABEL_KEY: Record<Status, string> = {
  pending: "statusPending",
  open: "statusOpen",
  won: "statusWon",
  lost: "statusLost",
  expired: "statusExpired",
  unknown: "statusUnknown",
};

function StatusBadge({ r, ui, symbol }: { r: SmcResult; ui: Record<string, string>; symbol: SymbolId }) {
  const [status, setStatus] = useState<Status>("unknown");

  useEffect(() => {
    let cancelled = false;
    const check = () => {
      const qs = new URLSearchParams({
        dir: r.dir,
        type: r.plan.type,
        entry: String(r.plan.entry),
        sl: String(r.plan.sl),
        tp: String(r.plan.tp),
        since: r.atH,
        symbol,
      });
      fetch(`/api/smc-signal/status?${qs.toString()}`, { cache: "no-store" })
        .then((res) => res.json())
        .then((j) => {
          if (!cancelled && typeof j.status === "string" && j.status in STATUS_DOT) setStatus(j.status as Status);
        })
        .catch(() => {
          // il pallino resta grigio: non è un dato critico
        });
    };
    check();
    const id = setInterval(check, 3 * 60 * 1000); // aggiorna da sola ogni 3 minuti a pagina aperta
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [r.dir, r.plan.type, r.plan.entry, r.plan.sl, r.plan.tp, r.atH, symbol]);

  return (
    <span className="flex items-center gap-1.5 text-xs text-muted">
      <span className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[status]}`} />
      {ui[STATUS_LABEL_KEY[status]]}
    </span>
  );
}

interface Payload {
  symbol?: SymbolId; // assente nelle analisi salvate prima dell'introduzione degli altri strumenti: erano oro
  result: SmcResult;
  text: Described;
  generatedAt: string;
}

interface Props {
  locale: "it" | "en";
  ui: Record<string, string>;
  checkLabels: Record<string, string>;
  telegramUrl: string;
  botUrl: string;
  lotCalcHref: string;
  loginHref: string;
}

const KEY = "smc_results_v1";
const SYMBOL_IDS = Object.keys(SYMBOLS) as SymbolId[];

export default function SmcGenerator({ locale, ui, checkLabels, telegramUrl, botUrl, lotCalcHref, loginHref }: Props) {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [unlimited, setUnlimited] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [max, setMax] = useState(2);
  const [items, setItems] = useState<Payload[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [symbol, setSymbol] = useState<SymbolId>("XAUUSD");

  useEffect(() => {
    // Nel weekend l'oro è chiuso: si parte da Bitcoin, aperto 24 ore su 24.
    Promise.resolve().then(() => setSymbol(tradMarketClosed() ? "BTCUSD" : "XAUUSD"));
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
      const res = await fetch(`/api/smc-signal?locale=${locale}&symbol=${symbol}`, { cache: "no-store" });
      const j = await res.json();
      if (j.loginRequired) {
        setLoggedIn(false);
        return;
      }
      if (typeof j.remaining === "number") setRemaining(j.remaining);
      if (j.closed) setNotice(ui.closed);
      else if (j.noSetup) setNotice(ui.noSetup);
      else if (j.unavailable) setNotice(ui.unavailable);
      else if (j.result) {
        const next = [{ symbol, result: j.result, text: j.text, generatedAt: j.generatedAt }, ...items].slice(0, 2);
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
        <div className="card p-5">
          <p className="mb-2 text-sm text-muted">{ui.instrument}</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={ui.instrument}>
            {SYMBOL_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSymbol(id);
                  setNotice(null);
                }}
                aria-pressed={symbol === id}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${symbol === id ? "border-accent bg-accent text-black" : "border-border hover:border-accent/60"}`}
              >
                {SYMBOLS[id].name}
              </button>
            ))}
          </div>
        </div>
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
        <Result key={it.generatedAt} p={it}  ui={ui} checkLabels={checkLabels} lotCalcHref={lotCalcHref} locale={locale} first={idx === 0} />
      ))}

      {exhausted && (
        <section className="card border-accent/60 bg-accent/5 p-6">
          <h2 className="text-xl font-semibold">{ui.exhaustedTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{ui.exhaustedText}</p>
          <div className="mt-4">
            <a
              href={botUrl || telegramUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-black hover:opacity-90"
            >
              {ui.botCta}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted">{ui.vipNote}</p>
          </div>
          <p className="mt-3 text-xs text-muted">{ui.disclaimer3}</p>
        </section>
      )}
    </div>
  );
}

function Result({ p, ui, checkLabels, lotCalcHref, locale, first }: { p: Payload; ui: Record<string, string>; checkLabels: Record<string, string>; lotCalcHref: string; locale: "it" | "en"; first: boolean }) {
  const { result: r, text: t } = p;
  const sym = SYMBOLS[p.symbol ?? "XAUUSD"];
  const long = r.dir === "long";
  return (
    <section className="card space-y-5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">{first ? t.title : `${ui.previous}: ${t.title}`}</h2>
        <div className="flex items-center gap-3">
          <StatusBadge r={r} ui={ui} symbol={sym.id} />
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${long ? "bg-emerald-500/15 text-emerald-500" : "bg-red-500/15 text-red-500"}`}>
            {long ? ui.dirLong : ui.dirShort}
          </span>
        </div>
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
        <p className="mt-3 text-xs text-muted">{ui.price}: {r.price.toFixed(sym.decimals)} · {ui.generatedAt} {r.atH}</p>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">{ui.chartTitle}</h3>
        <SmcChart r={r} symbol={sym.id} />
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

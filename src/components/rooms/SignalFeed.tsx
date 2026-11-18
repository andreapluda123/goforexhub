"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { DemoSignal } from "@/data/rooms";
import SignalCard from "@/components/rooms/SignalCard";

type Cat = "all" | "active" | "running" | "tp" | "sl" | "be" | "closed";
const TZ = "Europe/Rome";
const dayKey = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));

function todayAndYesterday() {
  const now = Date.now();
  return { today: dayKey(new Date(now).toISOString()), yesterday: dayKey(new Date(now - 86400000).toISOString()) };
}

// Categoria di un segnale per i filtri: Attivo = in attesa del primo aggiornamento; In corso = aperto con aggiornamenti;
// TP = almeno un take profit preso; SL = stop colpito; BE = stop a pareggio; Chiusi = finiti (target, stop, chiusura, annullato).
function cats(s: DemoSignal): Cat[] {
  const out: Cat[] = [];
  if (s.status === "open" && s.updates.length === 0) out.push("active");
  if (s.status === "open" && s.updates.length > 0) out.push("running");
  if (s.status === "tp" || s.status === "target" || s.tpReached > 0) out.push("tp");
  if (s.status === "stopped") out.push("sl");
  if (s.status === "breakeven") out.push("be");
  if (s.status === "target" || s.status === "closed" || s.status === "stopped" || s.status === "cancelled") out.push("closed");
  return out;
}

// L'elenco dei segnali di una sala: filtri per stato con i conteggi e separatori per giorno, dal piu' recente.
export default function SignalFeed({ signals, locale }: { signals: DemoSignal[]; locale: Locale }) {
  const it = locale === "it";
  const [filter, setFilter] = useState<Cat>("all");
  const labels: Record<Cat, string> = { all: it ? "Tutti" : "All", active: it ? "Attivi" : "Active", running: it ? "In corso" : "Running", tp: "TP", sl: "SL", be: "BE", closed: it ? "Chiusi" : "Closed" };
  const dot: Record<Cat, string> = { all: "", active: "bg-[#cfc8b8]", running: "bg-accent", tp: "bg-accent", sl: "bg-danger", be: "bg-muted", closed: "bg-muted" };
  const counts = useMemo(() => {
    const c: Record<Cat, number> = { all: signals.length, active: 0, running: 0, tp: 0, sl: 0, be: 0, closed: 0 };
    for (const s of signals) for (const k of cats(s)) c[k]++;
    return c;
  }, [signals]);
  const shown = filter === "all" ? signals : signals.filter((s) => cats(s).includes(filter));

  const { today, yesterday } = todayAndYesterday();
  const groups: { key: string; label: string; items: DemoSignal[] }[] = [];
  for (const s of shown) {
    const k = dayKey(s.openedAt);
    let g = groups[groups.length - 1];
    if (!g || g.key !== k) {
      g = { key: k, label: k === today ? (it ? "Oggi" : "Today") : k === yesterday ? (it ? "Ieri" : "Yesterday") : new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { day: "numeric", month: "long", timeZone: TZ }).format(new Date(s.openedAt)), items: [] };
      groups.push(g);
    }
    g.items.push(s);
  }

  return (
    <div className="min-w-0">
      <div className="-mx-1 mb-5 flex max-w-full gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label={it ? "Filtra per stato" : "Filter by status"}>
        {(Object.keys(labels) as Cat[]).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={filter === k}
            onClick={() => setFilter(k)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${filter === k ? "border-foreground bg-foreground text-background" : "border-border bg-surface hover:border-accent-2"}`}
          >
            {k !== "all" && <span className={`h-2 w-2 rounded-full ${dot[k]}`} />}
            {labels[k]}
            <span className={`rounded-full px-1.5 text-xs ${filter === k ? "bg-background/20" : "bg-surface-2 text-muted"}`}>{counts[k]}</span>
          </button>
        ))}
      </div>

      {groups.length === 0 ? (
        <div className="card p-8 text-center text-sm text-muted">{it ? "Nessun segnale con questo stato." : "No signals with this status."}</div>
      ) : (
        groups.map((g) => (
          <section key={g.key} className="mb-6">
            <div className="mb-3 flex justify-center"><span className="rounded-full bg-foreground/80 px-3 py-1 text-xs font-bold text-background">{g.label}</span></div>
            <div className="space-y-4">
              {g.items.map((s) => <SignalCard key={s.id} s={s} locale={locale} timeOnly />)}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

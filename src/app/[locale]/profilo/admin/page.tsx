import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Check, Radio, ShieldCheck, X } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ACCESS_RULE, LEVELS, euro } from "@/lib/rooms/access";
import { ROOM_IDS, ROOM_NAMES } from "@/lib/rooms/config";

export const metadata: Metadata = { title: "Pannello di gestione", robots: { index: false, follow: false } };

// ANTEPRIMA del pannello del fondatore, con dati inventati. Esiste solo in sviluppo: in produzione risponde 404
// finche' non e' collegato al login e al database veri (con controllo del ruolo amministratore).
const REQUESTS = [
  { user: "marco_t", broker: "Vantage", account: "•••• 4821", deposit: 1200, level: 3, when: "oggi · 09:14" },
  { user: "giulia.fx", broker: "Vantage", account: "•••• 7730", deposit: 640, level: 2, when: "oggi · 07:51" },
  { user: "luca88", broker: "Vantage", account: "•••• 1096", deposit: 310, level: 1, when: "ieri · 21:03" },
  { user: "sara_trading", broker: "Vantage", account: "•••• 5542", deposit: 180, level: 0, when: "ieri · 18:40" },
];

export default async function AdminPreview({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const STATS = [
    { label: "Utenti registrati", value: "128" },
    { label: "Richieste in attesa", value: String(REQUESTS.length) },
    { label: "Sale attive", value: "3" },
    { label: `Sotto soglia (${ACCESS_RULE.minLots} lotto / ${ACCESS_RULE.windowDays} gg)`, value: "3" },
    { label: "Messaggi ricevuti oggi", value: "14" },
  ];

  return (
    <div className="lux-bg">
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12">
        <Link href={`${path("profilo", locale)}?anteprima=fondatore`} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft size={15} /> Profilo</Link>
        <header>
          <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><ShieldCheck size={13} /> Solo fondatore</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Pannello di gestione</h1>
          <p className="mt-3 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">Anteprima con dati inventati: visibile solo in sviluppo</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label} className="card p-5">
              <p className="eyebrow text-muted">{s.label}</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight">{s.value}</p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="mb-1 text-2xl font-extrabold tracking-tight">Richieste di sblocco</h2>
          <p className="mb-4 max-w-2xl text-sm text-muted">L'utente indica il numero di conto Vantage. Tu controlli il deposito nel portale Vantage e approvi: l'accesso si apre al livello corrispondente.</p>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="eyebrow text-muted">
                <tr className="border-b border-border"><th className="p-4">Utente</th><th className="p-4">Broker</th><th className="p-4">Conto</th><th className="p-4">Deposito visto</th><th className="p-4">Livello</th><th className="p-4">Richiesta</th><th className="p-4 text-right">Azione</th></tr>
              </thead>
              <tbody>
                {REQUESTS.map((r) => (
                  <tr key={r.user} className="border-b border-border/60 last:border-0">
                    <td className="p-4 font-semibold">@{r.user}</td>
                    <td className="p-4">{r.broker}</td>
                    <td className="p-4 font-mono">{r.account}</td>
                    <td className="p-4 font-mono">{euro(r.deposit)}</td>
                    <td className="p-4">{r.level === 0 ? <span className="text-warning">sotto soglia</span> : <span className="font-semibold text-accent">Livello {r.level}</span>}</td>
                    <td className="p-4 text-muted">{r.when}</td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button disabled className="flex cursor-not-allowed items-center gap-1 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent"><Check size={13} /> Approva</button>
                        <button disabled className="flex cursor-not-allowed items-center gap-1 rounded-full bg-danger/10 px-3 py-1.5 text-xs font-semibold text-danger"><X size={13} /> Rifiuta</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-bold"><Radio size={17} className="text-accent-2" /> Ricezione dei segnali</h2>
            <ul className="space-y-3 text-sm">
              {ROOM_IDS.map((id) => (
                <li key={id} className="flex items-center justify-between gap-3">
                  <span className="font-medium">{ROOM_NAMES[id]}</span>
                  {<span className="flex items-center gap-1.5 text-xs text-muted"><span className="live-dot h-2 w-2 rounded-full bg-accent" /> ultimo messaggio {id === "smc" ? "4 minuti fa" : id === "levels" ? "37 minuti fa" : "2 ore fa"}</span>}
                </li>
              ))}
            </ul>
          </section>
          <section className="card p-6">
            <h2 className="mb-4 font-bold">Soglie di deposito</h2>
            <ul className="space-y-3 text-sm">
              {LEVELS.slice(1).map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-3">
                  <span>Livello {l.id} · {l.rooms.map((r) => ROOM_NAMES[r].replace("ANDREA PLUDA ", "").replace("XAU ", "")).join(", ")}</span>
                  <span className="font-mono font-bold">{euro(l.deposit)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

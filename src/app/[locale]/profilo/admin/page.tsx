import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Check, Radio, ShieldCheck, X, AlertTriangle, UserMinus } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ACCESS_RULE, LEVELS, euro } from "@/lib/rooms/access";
import { ROOM_IDS, ROOM_NAMES } from "@/lib/rooms/config";
import { getFounderEmail } from "@/lib/rooms/founder";
import { ago, getAdminOverview } from "@/lib/rooms/feed";
import { reviewAccess } from "@/lib/rooms/accessActions";
import { createAdminClient } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Pannello di gestione", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Req = {
  user_id: string; broker: string; account_number: string; status: string; level: number; requested_at: string; reviewed_at: string | null;
  deposit_seen: number | null; lots_window: number | null; checked_at: string | null; warning_since: string | null; note: string | null;
};

const STATUS_IT: Record<string, string> = { pending: "In attesa", approved: "Attivo", warning: "Avvisato", removed: "Rimosso", rejected: "Rifiutato" };
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }) : "—");

// Pannello del fondatore: solo per chi e' collegato con una email di FOUNDER_EMAILS. Per tutti gli altri la pagina non esiste (404).
export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  if (!(await getFounderEmail())) notFound();
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const [ov, reqs] = await Promise.all([getAdminOverview(), loadRequests()]);
  const pending = reqs.rows.filter((r) => r.status === "pending");
  const others = reqs.rows.filter((r) => r.status !== "pending");
  const below = reqs.rows.filter((r) => r.status === "approved" && ((r.deposit_seen !== null && r.deposit_seen < (LEVELS[r.level]?.deposit ?? 0)) || (r.lots_window !== null && r.lots_window < ACCESS_RULE.minLots))).length;

  const STATS = [
    { label: "Utenti registrati", value: ov.users === null ? "—" : String(ov.users) },
    { label: "Richieste in attesa", value: String(pending.length) },
    { label: "Accessi attivi", value: String(reqs.rows.filter((r) => r.status === "approved" || r.status === "warning").length) },
    { label: `Sotto soglia (${ACCESS_RULE.minLots} lotto / ${ACCESS_RULE.windowDays} gg)`, value: String(below) },
    { label: "Messaggi ricevuti (24 h)", value: String(ov.messagesToday) },
  ];

  return (
    <div className="lux-bg">
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12">
        <Link href={path("profilo", locale)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft size={15} /> Profilo</Link>
        <header>
          <p className="eyebrow mb-3 flex items-center gap-2 text-gold"><ShieldCheck size={13} /> Solo fondatore</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Pannello di gestione</h1>
          {!ov.configured && <p className="mt-3 inline-block rounded-full border border-warning/50 bg-warning/10 px-3 py-1 text-xs font-medium text-warning">Database non collegato: controlla le chiavi Supabase su Vercel.</p>}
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
          <p className="mb-4 max-w-2xl text-sm text-muted">L&apos;utente indica il numero del conto Vantage. Tu guardi depositi e volume nel portale partner di Vantage, li scrivi qui e approvi: l&apos;accesso si apre al livello che corrisponde al deposito.</p>
          {reqs.error && <p className="mb-3 text-sm text-danger">Non riesco a leggere le richieste: {reqs.error}. Hai eseguito supabase/rooms.sql (parte «room_access»)?</p>}
          {pending.length === 0 ? (
            <div className="card p-6 text-sm text-muted">Nessuna richiesta in attesa.</div>
          ) : (
            <div className="space-y-3">{pending.map((r) => <RequestCard key={r.user_id} r={r} email={reqs.emails[r.user_id]} />)}</div>
          )}
        </section>

        {others.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-extrabold tracking-tight">Utenti con una richiesta già gestita</h2>
            <div className="space-y-3">{others.map((r) => <RequestCard key={r.user_id} r={r} email={reqs.emails[r.user_id]} />)}</div>
          </section>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-bold"><Radio size={17} className="text-accent-2" /> Ricezione dei segnali</h2>
            <p className="mb-4 flex items-center justify-between gap-3 rounded-lg bg-surface-2 px-3 py-2 text-sm">
              <span className="font-medium">Collegamento col VPS</span>
              {(() => {
                const mins = ov.vpsLastSeen ? Math.round((Date.now() - Date.parse(ov.vpsLastSeen)) / 60000) : null;
                const alive = mins !== null && mins <= 10;
                return (
                  <span className={`flex items-center gap-1.5 text-xs font-semibold ${alive ? "text-accent" : "text-danger"}`}>
                    <span className={`h-2 w-2 rounded-full ${alive ? "live-dot bg-accent" : "bg-danger"}`} />
                    {mins === null ? "nessun battito ricevuto (reinstalla il collegamento)" : alive ? `attivo · ultimo contatto ${ago(ov.vpsLastSeen, "it")}` : `SPENTO · ultimo contatto ${ago(ov.vpsLastSeen, "it")}`}
                  </span>
                );
              })()}
            </p>
            <ul className="space-y-3 text-sm">
              {ROOM_IDS.map((id) => (
                <li key={id} className="flex items-center justify-between gap-3">
                  <span className="font-medium">{ROOM_NAMES[id]}</span>
                  <span className="flex items-center gap-1.5 text-xs text-muted"><span className={`h-2 w-2 rounded-full ${ov.lastByRoom[id] ? "live-dot bg-accent" : "bg-border"}`} /> ultimo messaggio: {ago(ov.lastByRoom[id], "it")}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Messaggi ricevuti in tutto: {ov.messagesTotal} · segnali aperti: {ov.openSignals}</p>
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

        <section>
          <h2 className="mb-1 text-2xl font-extrabold tracking-tight">Ultimi messaggi arrivati dal VPS</h2>
          <p className="mb-4 max-w-2xl text-sm text-muted">Come li ha letti il sito: tipo, sala di destinazione e canale sorgente (il nome del canale resta interno e non si mostra mai agli utenti). Le righe «prova» non compaiono nelle sale.</p>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="eyebrow text-muted"><tr className="border-b border-border"><th className="p-3">Quando</th><th className="p-3">Tipo</th><th className="p-3">Sala</th><th className="p-3">Sorgente</th><th className="p-3">Testo</th></tr></thead>
              <tbody>
                {ov.recent.length === 0 && <tr><td colSpan={5} className="p-6 text-muted">Ancora nessun messaggio. Quando il SIGNAL copia qualcosa nel canale VIP compare qui.</td></tr>}
                {ov.recent.map((m) => (
                  <tr key={m.id} className="border-b border-border/60 align-top last:border-0">
                    <td className="whitespace-nowrap p-3 text-muted">{when(m.at)}</td>
                    <td className="p-3 font-semibold">{m.kind}{m.test && <span className="ml-1.5 rounded-full bg-warning/15 px-1.5 py-0.5 text-[10px] text-warning">prova</span>}</td>
                    <td className="p-3">{m.room ? ROOM_NAMES[m.room].replace("ANDREA PLUDA ", "") : <span className="text-warning">nessuna</span>}</td>
                    <td className="p-3 text-muted">{m.source}</td>
                    <td className="p-3 font-mono text-xs">{m.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

async function loadRequests(): Promise<{ rows: Req[]; emails: Record<string, string>; error: string | null }> {
  const db = createAdminClient();
  if (!db) return { rows: [], emails: {}, error: "database non collegato" };
  const { data, error } = await db
    .from("room_access")
    .select("user_id, broker, account_number, status, level, requested_at, reviewed_at, deposit_seen, lots_window, checked_at, warning_since, note")
    .order("requested_at", { ascending: false })
    .limit(200);
  if (error) return { rows: [], emails: {}, error: error.message };
  const rows = (data ?? []) as Req[];
  const emails: Record<string, string> = {};
  await Promise.all(rows.map(async (r) => {
    const u = await db.auth.admin.getUserById(r.user_id);
    if (u.data?.user?.email) emails[r.user_id] = u.data.user.email;
  }));
  return { rows, emails, error: null };
}

function RequestCard({ r, email }: { r: Req; email?: string }) {
  const required = LEVELS[r.level]?.deposit ?? 0;
  const depositBelow = r.status === "approved" && r.deposit_seen !== null && r.deposit_seen < required;
  const lotsBelow = r.status === "approved" && r.lots_window !== null && r.lots_window < ACCESS_RULE.minLots;
  return (
    <form action={reviewAccess} className="card p-5">
      <input type="hidden" name="userId" value={r.user_id} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">{email ?? "utente"} <span className="ml-2 rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold text-muted">{STATUS_IT[r.status] ?? r.status}{r.level ? ` · livello ${r.level}` : ""}</span></p>
          <p className="mt-1 text-sm text-muted">{r.broker === "vantage" ? "Vantage" : r.broker} · conto <span className="font-mono font-bold text-foreground">{r.account_number}</span> · richiesta {when(r.requested_at)}{r.checked_at ? ` · ultimo controllo ${when(r.checked_at)}` : ""}</p>
          {(depositBelow || lotsBelow) && <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-warning"><AlertTriangle size={13} /> {depositBelow ? `deposito sotto la soglia del livello (${euro(required)})` : ""}{depositBelow && lotsBelow ? " · " : ""}{lotsBelow ? `volume sotto ${ACCESS_RULE.minLots} lotto` : ""}</p>}
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <label className="text-xs text-muted">Depositi netti visti (€)<input name="deposit" inputMode="decimal" defaultValue={r.deposit_seen ?? ""} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground" /></label>
        <label className="text-xs text-muted">Lotti ultimi {ACCESS_RULE.windowDays} gg<input name="lots" inputMode="decimal" defaultValue={r.lots_window ?? ""} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground" /></label>
        <label className="text-xs text-muted">Livello (vuoto = dal deposito)
          <select name="level" defaultValue="" className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground"><option value="">automatico</option><option value="1">1 · Forex</option><option value="2">2 · + Smart Money</option><option value="3">3 · tutte e tre</option></select>
        </label>
        <label className="text-xs text-muted">Nota (la vede l&apos;utente)<input name="note" defaultValue={r.note ?? ""} maxLength={300} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground" /></label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button name="action" value="approve" className="flex items-center gap-1 rounded-full bg-accent/15 px-4 py-2 text-xs font-semibold text-accent hover:bg-accent/25"><Check size={13} /> Approva</button>
        <button name="action" value="reject" className="flex items-center gap-1 rounded-full bg-danger/10 px-4 py-2 text-xs font-semibold text-danger hover:bg-danger/20"><X size={13} /> Rifiuta</button>
        <button name="action" value="warn" className="flex items-center gap-1 rounded-full bg-warning/15 px-4 py-2 text-xs font-semibold text-warning hover:bg-warning/25"><AlertTriangle size={13} /> Avvisa ({ACCESS_RULE.graceDays} giorni)</button>
        <button name="action" value="remove" className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted hover:text-foreground"><UserMinus size={13} /> Rimuovi accesso</button>
      </div>
    </form>
  );
}

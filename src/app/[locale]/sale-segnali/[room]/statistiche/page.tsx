import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { path } from "@/i18n/routes";
import { ROOM_IDS, ROOM_NAMES, type RoomId } from "@/lib/rooms/config";
import { getRoomSignals } from "@/lib/rooms/feed";
import { roomStats } from "@/lib/rooms/stats";
import { Curve } from "@/components/rooms/RoomStatsCard";
import ChartScene from "@/components/cinema/ChartScene";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; room: string }> }): Promise<Metadata> {
  const { locale: raw, room } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!ROOM_IDS.includes(room as RoomId)) return {};
  return { title: `${locale === "it" ? "Statistiche" : "Statistics"} · ${ROOM_NAMES[room as RoomId]}`, robots: { index: false } };
}

const tone = (v: number | null) => (v === null || v === 0 ? "" : v < 0 ? "text-[#ff7a80]" : "text-[#3ddc97]");

function Tile({ label, value, cls = "" }: { label: string; value: string; cls?: string }) {
  return <div className="rounded-2xl bg-white/[0.06] px-4 py-4"><p className={`text-3xl font-extrabold ${cls}`}>{value}</p><p className="mt-1 text-xs text-[#a79f8f]">{label}</p></div>;
}

type Row = { k: string; signals: number; wins: number; losses: number; pips: number };
function Table({ title, head, rows, labels, sg }: { title: string; head: string; rows: Row[]; labels: { signals: string; won: string; lost: string }; sg: (v: number | null) => string }) {
  return (
    <section className="rounded-[28px] bg-[#17130f] p-5 text-[#f3efe6] shadow-lg">
      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#d9b56a]">{title}</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-sm">
          <thead><tr className="text-left text-[11px] uppercase tracking-wide text-[#a79f8f]"><th className="py-2 font-semibold">{head}</th><th className="py-2 text-right font-semibold">{labels.signals}</th><th className="py-2 text-right font-semibold">{labels.won}</th><th className="py-2 text-right font-semibold">{labels.lost}</th><th className="py-2 text-right font-semibold">Pips</th></tr></thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.k}><td className="py-2.5 font-semibold capitalize">{r.k}</td><td className="py-2.5 text-right font-mono">{r.signals}</td><td className="py-2.5 text-right font-mono">{r.wins}</td><td className="py-2.5 text-right font-mono">{r.losses}</td><td className={`py-2.5 text-right font-mono font-bold ${tone(r.pips)}`}>{sg(r.pips)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// Statistiche complete di una sala, calcolate solo dai segnali veri ricevuti. I pips sono quelli dichiarati dai trader negli aggiornamenti
// (non verificati) e contano solo se l'aggiornamento risponde al messaggio del segnale. Il passato non garantisce risultati futuri.
export default async function RoomStatisticsPage({ params }: { params: Promise<{ locale: string; room: string }> }) {
  const { locale: raw, room } = await params;
  if (!ROOM_IDS.includes(room as RoomId)) notFound();
  const id = room as RoomId;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const it = locale === "it";
  const t = (a: string, b: string) => (it ? a : b);
  const stats = roomStats(await getRoomSignals(id, 500));
  const nf = new Intl.NumberFormat(it ? "it-IT" : "en-US", { maximumFractionDigits: 0 });
  const sg = (v: number | null) => (v === null ? "—" : `${v > 0 ? "+" : ""}${nf.format(v)}`);
  const labels = { signals: t("Segnali", "Signals"), won: t("Vinti", "Won"), lost: t("Persi", "Lost") };
  const monthName = (key: string) => new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${key}-15T12:00:00Z`));
  const since = stats.since ? new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Rome" }).format(new Date(stats.since)) : null;

  return (
    <div className="lux-bg grain relative overflow-hidden">
      <ChartScene seed={ROOM_IDS.indexOf(id) * 7 + 9} levels={false} className="!bottom-auto h-[26rem] opacity-40" />
      <div className="relative z-[2] mx-auto max-w-4xl px-4 py-12">
        <Link href={path("sale-segnali", locale, `/${id}`)} className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"><ArrowLeft size={15} /> {ROOM_NAMES[id].replace("ANDREA PLUDA ", "")}</Link>
        <p className="eyebrow mb-3 text-gold">{t("Statistiche complete", "The full statistics")}{since && ` · ${t("dal", "since")} ${since}`}</p>
        <h1 className="display-lg">{ROOM_NAMES[id].replace("ANDREA PLUDA ", "")}</h1>

        <div className="mt-8 space-y-5">
          <section className="rounded-[28px] bg-[#17130f] p-5 text-[#f3efe6] shadow-lg">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Tile label={t("vinti", "win rate")} value={stats.winRate !== null ? `${stats.winRate}%` : "—"} cls="text-[#3ddc97]" />
              <Tile label={t("segnali", "signals")} value={String(stats.signals)} />
              <Tile label="pips" value={stats.signals ? sg(stats.pips) : "—"} cls={tone(stats.pips)} />
              <Tile label={t("aperti adesso", "live now")} value={String(stats.live)} />
            </div>
            <div className="mt-5"><Curve values={stats.curve} /></div>
            <dl className="mt-3 grid gap-x-8 text-sm sm:grid-cols-2">
              {[
                [t("Vinti · persi · a pareggio", "Won · lost · breakeven"), `${stats.wins} · ${stats.losses} · ${stats.flat}`, ""],
                [t("Media dei vinti", "Average win"), sg(stats.avgWin), tone(stats.avgWin)],
                [t("Media dei persi", "Average loss"), sg(stats.avgLoss), tone(stats.avgLoss)],
                [t("Migliore · peggiore", "Best · worst"), `${sg(stats.best)} · ${sg(stats.worst)}`, ""],
                [t("Questa settimana", "This week"), sg(stats.week), tone(stats.week)],
                [t("Questo mese", "This month"), sg(stats.month), tone(stats.month)],
              ].map(([k, v, c]) => (
                <div key={k} className="flex justify-between border-t border-white/10 py-2.5"><dt className="text-[#a79f8f]">{k}</dt><dd className={`font-mono font-bold ${c}`}>{v}</dd></div>
              ))}
            </dl>
          </section>

          {stats.byMonth.length > 0 && <Table title={t("Mese per mese", "Month by month")} head={t("Mese", "Month")} rows={stats.byMonth.map((m) => ({ k: monthName(m.key), ...m }))} labels={labels} sg={sg} />}
          {stats.byInstrument.length > 0 && <Table title={t("Per strumento", "By instrument")} head={t("Strumento", "Instrument")} rows={stats.byInstrument.map((m) => ({ k: m.symbol, ...m }))} labels={labels} sg={sg} />}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted">{t("Come leggere questi numeri: i pips sono quelli dichiarati dai trader nei loro aggiornamenti e non sono verificati in modo indipendente; contano solo quando l'aggiornamento risponde al messaggio del segnale. Le perdite sono incluse. Un segnale che non riceve nessun risultato dichiarato non conta nei vinti né nei persi. Il passato non garantisce risultati futuri e il trading comporta un rischio elevato di perdita del capitale.", "How to read these numbers: pips are those stated by the traders in their updates and are not independently verified; they only count when the update replies to the signal's message. Losses are included. A signal with no stated result counts neither as won nor lost. Past results don't guarantee future ones and trading carries a high level of risk to your capital.")}</p>
      </div>
    </div>
  );
}

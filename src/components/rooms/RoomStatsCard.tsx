import type { Locale } from "@/i18n/config";
import type { RoomStats } from "@/lib/rooms/stats";

const nf = (l: Locale) => new Intl.NumberFormat(l === "it" ? "it-IT" : "en-US", { maximumFractionDigits: 0 });
const signed = (v: number, l: Locale) => `${v > 0 ? "+" : ""}${nf(l).format(v)}`;
const tone = (v: number) => (v < 0 ? "text-[#ff7a80]" : v > 0 ? "text-[#3ddc97]" : "");

function ago(iso: string | null, l: Locale) {
  if (!iso) return "—";
  const mins = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (mins < 60) return l === "it" ? `${mins} min fa` : `${mins} min ago`;
  const h = Math.round(mins / 60);
  if (h < 48) return l === "it" ? `${h} ore fa` : `${h} h ago`;
  const d = Math.round(h / 24);
  return l === "it" ? `${d} giorni fa` : `${d} days ago`;
}

export function Curve({ values }: { values: number[] }) {
  if (values.length < 2) return <div className="flex h-16 items-center justify-center text-xs text-[#a79f8f]">—</div>;
  const w = 300, h = 64, min = Math.min(0, ...values), max = Math.max(...values, 1);
  const x = (i: number) => (i / (values.length - 1)) * w;
  const y = (v: number) => h - 4 - ((v - min) / (max - min || 1)) * (h - 8);
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" preserveAspectRatio="none" aria-hidden>
      <path d={`${line} L${w} ${h} L0 ${h} Z`} fill="#d9b56a" fillOpacity="0.18" />
      <path d={line} fill="none" stroke="#d9b56a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// Riquadro statistiche di una sala: percentuale di vinti, segnali, pips, curva, settimana/mese, segnali aperti, ultimo segnale.
// Sono numeri calcolati solo dai segnali veri; i pips sono quelli dichiarati dai trader, non verificati.
export default function RoomStatsCard({ stats, locale, href }: { stats: RoomStats; locale: Locale; href?: string }) {
  const it = locale === "it";
  const since = stats.since ? new Intl.DateTimeFormat(it ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Rome" }).format(new Date(stats.since)) : null;
  return (
    <section className="overflow-hidden rounded-[28px] bg-[#17130f] p-5 text-[#f3efe6] shadow-lg">
      <p className="text-xs font-bold uppercase tracking-widest text-[#d9b56a]">{it ? "Statistiche" : "Statistics"}{since && <span className="ml-2 font-medium normal-case tracking-normal text-[#a79f8f]">{it ? "dal" : "since"} {since}</span>}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-white/[0.06] px-2 py-3"><p className="text-2xl font-extrabold text-[#3ddc97]">{stats.winRate !== null ? `${stats.winRate}%` : "—"}</p><p className="text-[11px] text-[#a79f8f]">{it ? "vinti" : "win rate"}</p></div>
        <div className="rounded-xl bg-white/[0.06] px-2 py-3"><p className="text-2xl font-extrabold">{stats.signals}</p><p className="text-[11px] text-[#a79f8f]">{it ? "segnali" : "signals"}</p></div>
        <div className="rounded-xl bg-white/[0.06] px-2 py-3"><p className={`text-2xl font-extrabold ${tone(stats.pips)}`}>{signed(stats.pips, locale)}</p><p className="text-[11px] text-[#a79f8f]">pips</p></div>
      </div>
      <div className="mt-4"><Curve values={stats.curve} /></div>
      <dl className="mt-3 divide-y divide-white/10 text-sm">
        <div className="flex justify-between py-2.5"><dt className="text-[#a79f8f]">{it ? "Questa settimana" : "This week"}</dt><dd className={`font-mono font-bold ${tone(stats.week)}`}>{signed(stats.week, locale)}</dd></div>
        <div className="flex justify-between py-2.5"><dt className="text-[#a79f8f]">{it ? "Questo mese" : "This month"}</dt><dd className={`font-mono font-bold ${tone(stats.month)}`}>{signed(stats.month, locale)}</dd></div>
        <div className="flex justify-between py-2.5"><dt className="text-[#a79f8f]">{it ? "Aperti adesso" : "Live now"}</dt><dd className="font-mono font-bold">{stats.live}</dd></div>
        <div className="flex justify-between py-2.5"><dt className="text-[#a79f8f]">{it ? "Ultimo segnale" : "Latest signal"}</dt><dd className="font-bold">{ago(stats.latestAt, locale)}</dd></div>
      </dl>
      {href && <a href={href} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f1dcaa] to-[#c9a35b] px-5 py-3 text-sm font-bold text-black transition hover:opacity-90">{it ? "Statistiche complete" : "The full statistics"}</a>}
      <p className="mt-3 text-[11px] leading-relaxed text-[#a79f8f]">{it ? "Pips dichiarati dai trader negli aggiornamenti, non verificati: perdite comprese. Il passato non garantisce risultati futuri." : "Pips as stated by the traders in their updates, not independently verified: losses included. Past results don't guarantee future ones."}</p>
    </section>
  );
}

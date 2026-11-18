import Link from "next/link";
import { BarChart3, Bell, Lock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { RoomId } from "@/lib/rooms/config";
import { ROOM_NAMES } from "@/lib/rooms/config";
import { ROOM_META } from "@/data/rooms";
import { euro, depositFor } from "@/lib/rooms/access";
import type { RoomStats } from "@/lib/rooms/stats";
import { ROOM_LOOK } from "@/components/cinema/RoomPoster";
import { path } from "@/i18n/routes";

// Scheda di una sala nella pagina principale: nome, strumento, percentuale di vinti, segnali, pips e quanti sono aperti adesso,
// come l'elenco dei provider dei servizi di segnali. Sotto, "Statistiche" e il deposito che la sblocca (o la campanella se e' aperta).
export default function RoomProviderCard({ id, stats, locale, open = false }: { id: RoomId; stats: RoomStats; locale: Locale; open?: boolean }) {
  const it = locale === "it";
  const m = ROOM_META[id];
  const nf = new Intl.NumberFormat(it ? "it-IT" : "en-US", { maximumFractionDigits: 0 });
  const href = path("sale-segnali", locale, `/${id}`);
  return (
    <article className="flex h-full flex-col rounded-[28px] bg-[#17130f] p-5 text-[#f3efe6] shadow-lg">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9b56a]/50 text-xs font-extrabold text-[#d9b56a]">{ROOM_LOOK[id].mark}</span>
      <h3 className="mt-4 text-xl font-extrabold tracking-tight">{ROOM_NAMES[id].replace("ANDREA PLUDA ", "")}</h3>
      <p className="text-sm text-[#a79f8f]">{m.instruments}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div><p className="text-xl font-extrabold">{stats.winRate !== null ? `${stats.winRate}%` : "—"}</p><p className="text-[11px] text-[#a79f8f]">{it ? "vinti" : "win rate"}</p></div>
        <div><p className="text-xl font-extrabold">{stats.signals}</p><p className="text-[11px] text-[#a79f8f]">{it ? "segnali" : "signals"}</p></div>
        <div><p className={`text-xl font-extrabold ${stats.pips < 0 ? "text-[#ff7a80]" : stats.pips > 0 ? "text-[#3ddc97]" : ""}`}>{stats.signals ? `${stats.pips > 0 ? "+" : ""}${nf.format(stats.pips)}` : "—"}</p><p className="text-[11px] text-[#a79f8f]">pips</p></div>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-[#cfc8b8]"><span className={`h-2 w-2 rounded-full ${stats.live > 0 ? "live-dot bg-[#3ddc97]" : "bg-white/20"}`} /> {it ? "Aperti adesso" : "Live"}: {stats.live}</p>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-4">
        <Link href={href} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"><BarChart3 size={14} /> {it ? "Statistiche" : "Statistics"}</Link>
        {open ? (
          <Link href={href} aria-label={it ? "Apri la sala" : "Open the room"} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9b56a] text-black"><Bell size={15} /></Link>
        ) : (
          <Link href={path("profilo", locale)} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-sm font-semibold transition hover:bg-white/10"><Lock size={13} /> {it ? "da" : "from"} {euro(depositFor(id), locale)}</Link>
        )}
      </div>
    </article>
  );
}

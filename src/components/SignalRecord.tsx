import { Locale } from "@/i18n/config";
import type { SignalRecord } from "@/lib/eaSignals";

const T: Record<Locale, { title: string; intro: string; empty: string; closed: string; win: string; r: string; pips: string; since: string; date: string; side: string; entry: string; sl: string; tp: string; result: string; open: string; tpHit: string; slHit: string; manual: string; note: string }> = {
  it: {
    title: "Storico dei setup gratuiti",
    intro: "Ogni giorno, quando compare un setup sull'oro, ne pubblichiamo uno gratuito nel canale. Qui trovi tutti quelli pubblicati e il loro esito reale, senza esclusioni.",
    empty: "Il primo setup gratuito non è ancora stato pubblicato: lo storico comparirà qui.",
    closed: "Setup chiusi", win: "Vincenti", r: "Risultato (R)", pips: "Pips totali", since: "dal",
    date: "Data", side: "Dir.", entry: "Entry", sl: "SL", tp: "TP", result: "Esito", open: "In corso", tpHit: "TP", slHit: "Stop", manual: "Chiuso",
    note: "Risultati reali dei setup pubblicati; R = multipli del rischio (stop = -1). I risultati passati non garantiscono quelli futuri. Contenuto educativo, non è consulenza finanziaria.",
  },
  en: {
    title: "Free setups track record",
    intro: "Each day, when a gold setup appears, we publish one free in the channel. Here are all of them and their real outcome, with no exclusions.",
    empty: "The first free setup has not been published yet: the track record will appear here.",
    closed: "Closed setups", win: "Winners", r: "Result (R)", pips: "Total pips", since: "since",
    date: "Date", side: "Side", entry: "Entry", sl: "SL", tp: "TP", result: "Outcome", open: "Open", tpHit: "TP", slHit: "Stop", manual: "Closed",
    note: "Real results of the published setups; R = multiples of risk (stop = -1). Past results do not guarantee future results. Educational content, not financial advice.",
  },
};

export default function SignalRecordSection({ locale, data }: { locale: Locale; data: SignalRecord }) {
  const t = T[locale];
  const fmt = (n: number) => n.toFixed(2);
  const date = (iso: string) => new Date(iso).toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });
  const sign = (n: number) => (n > 0 ? "+" : "") + n;
  return (
    <section className="mt-12 text-left">
      <h2 className="text-xl font-semibold">{t.title}</h2>
      <p className="mt-2 text-sm text-muted">{t.intro}</p>
      {data.rows.length === 0 ? (
        <p className="card mt-4 p-4 text-sm text-muted">{t.empty}</p>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [t.closed, String(data.closed)],
              [t.win, data.closed ? `${Math.round((100 * data.wins) / data.closed)}%` : "—"],
              [t.r, data.closed ? sign(data.totalR) : "—"],
              [t.pips, data.closed ? sign(data.totalPips) : "—"],
            ].map(([l, v]) => (
              <div key={l} className="card p-3 text-center">
                <p className="text-xl font-bold">{v}</p>
                <p className="text-[11px] text-muted">{l}</p>
              </div>
            ))}
          </div>
          {data.since && <p className="mt-1 text-xs text-muted">{t.since} {date(data.since)}</p>}
          <div className="card mt-4 overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted">
                <tr className="border-b border-border">
                  {[t.date, t.side, t.entry, t.sl, t.tp, t.result].map((h) => (
                    <th key={h} className="px-3 py-2 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2">{date(r.opened_at)}</td>
                    <td className={`px-3 py-2 font-semibold ${r.side === "buy" ? "text-accent" : "text-danger"}`}>{r.side === "buy" ? "BUY" : "SELL"}</td>
                    <td className="px-3 py-2 tabular-nums">{fmt(r.entry)}</td>
                    <td className="px-3 py-2 tabular-nums">{fmt(r.sl)}</td>
                    <td className="px-3 py-2 tabular-nums">{fmt(r.tp)}</td>
                    <td className="px-3 py-2">
                      {r.status === "open" ? <span className="text-muted">{t.open}</span> : (
                        <span className={(r.result_r ?? 0) > 0 ? "text-accent" : "text-danger"}>
                          {r.status === "tp" ? t.tpHit : r.status === "sl" ? t.slHit : t.manual} {r.result_r !== null ? `${sign(r.result_r)}R` : ""}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      <p className="mt-3 text-xs text-muted">{t.note}</p>
    </section>
  );
}

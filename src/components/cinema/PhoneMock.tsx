import { Bell } from "lucide-react";

export type PhoneNote = { app: string; title: string; body: string; when: string; tone?: "alert" | "signal" | "update" | "stop" };

const TONE: Record<string, string> = {
  alert: "text-accent-2",
  signal: "text-brand",
  update: "text-accent",
  stop: "text-danger",
};

// Telefono con la schermata di blocco e le notifiche in arrivo: e' il modo piu' chiaro per spiegare cosa si riceve.
export default function PhoneMock({ notes, time = "09:41", date, label, className = "" }: { notes: PhoneNote[]; time?: string; date: string; label?: string; className?: string }) {
  return (
    <div className={`relative mx-auto w-[285px] ${className}`}>
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-b from-brand/25 via-accent-2/10 to-transparent blur-2xl" aria-hidden />
      <div className="relative rounded-[2.8rem] border border-foreground/15 bg-[#05070d] p-2.5 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.3rem] bg-gradient-to-b from-[#101a33] via-[#0a1226] to-[#060914]">
          <div className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,196,255,0.35),transparent_70%)]" />
          <div className="relative px-4 pt-14 text-center text-white">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">{date}</p>
            <p className="mt-0.5 text-[3.4rem] font-semibold leading-none tracking-tight">{time}</p>
          </div>
          <div className="relative mt-6 space-y-2 px-2.5">
            {notes.map((n, i) => (
              <div key={n.title + i} className="anim-pop rounded-2xl border border-white/10 bg-white/[0.09] p-2.5 text-white backdrop-blur-xl" style={{ animationDelay: `${0.6 + i * 0.55}s` }}>
                <div className="mb-1 flex items-center justify-between text-[10px] text-white/55">
                  <span className="flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-gradient-to-br from-brand to-accent-2"><Bell size={9} className="text-white" /></span>
                    {n.app}
                  </span>
                  <span>{n.when}</span>
                </div>
                <p className={`text-[12.5px] font-bold leading-tight ${TONE[n.tone ?? "signal"]}`}>{n.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/75">{n.body}</p>
              </div>
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-2 mx-auto h-1 w-24 rounded-full bg-white/50" />
        </div>
      </div>
      {label && <p className="mt-4 text-center text-[11px] text-muted">{label}</p>}
    </div>
  );
}

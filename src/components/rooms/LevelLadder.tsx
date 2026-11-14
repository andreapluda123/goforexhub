import { Check, Lock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LEVELS, type LevelId } from "@/lib/rooms/access";
import { ROOM_NAMES } from "@/lib/rooms/config";

const t = (l: Locale, it: string, en: string) => (l === "it" ? it : en);

// La scala dei livelli: cosa si apre con ogni deposito. `current` evidenzia dove si trova l'utente.
export default function LevelLadder({ locale, current = 0 }: { locale: Locale; current?: LevelId }) {
  const rows = [
    { lv: LEVELS[0], title: t(locale, "Accesso gratuito", "Free access"), items: [t(locale, "Accademia: corsi base e avanzato", "Academy: beginner and advanced courses"), t(locale, "Strumenti, calendario, news, analisi", "Tools, calendar, news, analysis")] },
    { lv: LEVELS[1], title: "Gold", items: [ROOM_NAMES.gold, t(locale, "Notifiche sul telefono", "Phone notifications"), t(locale, "Sezioni dell'accademia sui segnali e sull'oro", "Academy sections on signals and gold")] },
    { lv: LEVELS[2], title: "Gold + Scalping", items: [ROOM_NAMES.scalping, t(locale, "Tutto il livello Gold", "Everything in Gold")] },
    { lv: LEVELS[3], title: t(locale, "Tutto sbloccato", "Everything unlocked"), items: [ROOM_NAMES.forex, ROOM_NAMES.indices + " " + t(locale, "(in arrivo)", "(soon)"), t(locale, "Zona premium dell'accademia", "Academy premium zone")] },
  ];
  return (
    <ol className="grid gap-3 md:grid-cols-4">
      {rows.map(({ lv, title, items }) => {
        const open = current >= lv.id;
        return (
          <li key={lv.id} className={`card relative p-4 ${current === lv.id && lv.id > 0 ? "border-accent ring-1 ring-accent/40" : ""}`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">{t(locale, "Livello", "Level")} {lv.id}</span>
              {open ? <Check size={16} className="text-accent" /> : <Lock size={15} className="text-muted" />}
            </div>
            <p className="text-2xl font-bold tracking-tight">{lv.deposit === 0 ? t(locale, "Gratis", "Free") : `${lv.deposit.toLocaleString(locale === "it" ? "it-IT" : "en-US")} $`}</p>
            <p className="text-xs text-muted">{lv.deposit === 0 ? t(locale, "registrandoti", "when you sign up") : t(locale, "di deposito sul conto", "deposited in your account")}</p>
            <p className="mt-3 text-sm font-semibold">{title}</p>
            <ul className="mt-1.5 space-y-1 text-xs text-muted">
              {items.map((i) => (
                <li key={i} className="flex gap-1.5"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-2" />{i}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

import { Building2, GraduationCap, Landmark, User } from "lucide-react";

export type FlowStep = { icon: "you" | "broker" | "us" | "gift"; title: string; text: string; link: string };

const ICON = { you: User, broker: Landmark, us: Building2, gift: GraduationCap };

// "Perche' e' gratis": il percorso dei soldi, in quattro tappe con le linee che scorrono.
export default function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="grid gap-y-3 md:grid-cols-4 md:gap-y-0">
      {steps.map((s, i) => {
        const Icon = ICON[s.icon];
        return (
          <li key={s.title} className="relative flex flex-col items-center px-3 text-center md:px-5">
            {i > 0 && (
              <>
                <span aria-hidden className="flow-line absolute left-[-50%] right-[50%] top-8 hidden h-px md:block" />
                <span aria-hidden className="flow-line absolute -top-3 left-1/2 h-3 w-px -translate-x-1/2 md:hidden" style={{ backgroundImage: "linear-gradient(180deg, transparent, var(--accent-2), transparent)" }} />
              </>
            )}
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-foreground/15 bg-surface text-accent-2 shadow-[0_0_40px_-8px_var(--accent-2)]">
              <Icon size={26} />
            </span>
            <p className="eyebrow mt-4 text-[10px] text-gold">{s.link}</p>
            <p className="mt-1 text-lg font-extrabold leading-tight tracking-tight">{s.title}</p>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

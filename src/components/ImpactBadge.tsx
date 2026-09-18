import { ImpactLevel } from "@/types";

const STYLES: Record<ImpactLevel, string> = {
  high: "bg-danger/15 text-danger",
  medium: "bg-warning/15 text-warning",
  low: "bg-accent/15 text-accent",
  none: "bg-muted/15 text-muted",
};

const LABELS: Record<ImpactLevel, string> = {
  high: "Alto",
  medium: "Medio",
  low: "Basso",
  none: "—",
};

export default function ImpactBadge({ impact }: { impact: ImpactLevel }) {
  return (
    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${STYLES[impact]}`}>
      {LABELS[impact]}
    </span>
  );
}

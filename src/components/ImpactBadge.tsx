import { ImpactLevel } from "@/types";
import { Dictionary } from "@/i18n/dictionaries";

const STYLES: Record<ImpactLevel, string> = {
  high: "bg-danger/15 text-danger",
  medium: "bg-warning/15 text-warning",
  low: "bg-accent/15 text-accent",
  none: "bg-muted/15 text-muted",
};

export default function ImpactBadge({ impact, dict }: { impact: ImpactLevel; dict: Dictionary }) {
  return (
    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${STYLES[impact]}`}>
      {dict.impact[impact]}
    </span>
  );
}

import { Bias } from "@/types";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";

const CONFIG: Record<Bias, { label: string; className: string; icon: typeof ArrowUp }> = {
  long: { label: "Long", className: "bg-accent/15 text-accent", icon: ArrowUp },
  short: { label: "Short", className: "bg-danger/15 text-danger", icon: ArrowDown },
  neutral: { label: "Neutral", className: "bg-muted/15 text-muted", icon: Minus },
};

export default function BiasBadge({ bias }: { bias: Bias }) {
  const { label, className, icon: Icon } = CONFIG[bias];
  return (
    <span className={`flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${className}`}>
      <Icon size={10} /> {label}
    </span>
  );
}

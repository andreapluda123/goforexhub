import { Bias } from "@/types";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { Dictionary } from "@/i18n/dictionaries";

const CONFIG: Record<Bias, { className: string; icon: typeof ArrowUp }> = {
  long: { className: "bg-accent/15 text-accent", icon: ArrowUp },
  short: { className: "bg-danger/15 text-danger", icon: ArrowDown },
  neutral: { className: "bg-muted/15 text-muted", icon: Minus },
};

export default function BiasBadge({ bias, dict }: { bias: Bias; dict: Dictionary }) {
  const { className, icon: Icon } = CONFIG[bias];
  return (
    <span className={`flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${className}`}>
      <Icon size={10} /> {dict.bias[bias]}
    </span>
  );
}

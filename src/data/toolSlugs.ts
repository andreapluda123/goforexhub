// Slug pubblici per lingua di ogni strumento. File piccolo: usato anche dal LocaleSwitcher (client).
export const TOOL_KEYS = [
  "position-size",
  "pip-value",
  "margin",
  "risk-reward",
  "compound",
  "drawdown",
] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];

export const TOOL_SLUGS: Record<ToolKey, { it: string; en: string }> = {
  "position-size": { it: "calcolatore-lotti", en: "lot-size-calculator" },
  "pip-value": { it: "calcolatore-valore-pip", en: "pip-value-calculator" },
  margin: { it: "calcolatore-margine", en: "margin-calculator" },
  "risk-reward": { it: "calcolatore-rischio-rendimento", en: "risk-reward-calculator" },
  compound: { it: "calcolatore-interesse-composto", en: "compound-interest-calculator" },
  drawdown: { it: "calcolatore-drawdown", en: "drawdown-recovery-calculator" },
};

export function findToolKeyBySlug(slug: string): ToolKey | undefined {
  return TOOL_KEYS.find((k) => TOOL_SLUGS[k].it === slug || TOOL_SLUGS[k].en === slug);
}

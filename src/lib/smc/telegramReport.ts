import type { Described } from "./describe";

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const esc = escapeHtml;

// Riserva usata solo se la generazione via Gemini (voce naturale da trader) fallisce: meglio un
// post tecnico ma corretto che nessun post, sotto il limite di 1024 caratteri del caption Telegram.
export function buildFallbackCaption(d: Described): string {
  const planLines = d.plan.map((p) => `${esc(p.label)}: <b>${esc(p.value)}</b>`).join("\n");
  return `<b>${esc(d.title)}</b>\nSolidità del setup: ${esc(d.quality)}\n\n${planLines}`;
}

"use client";

import { useState } from "react";
import { Bell, BellOff } from "lucide-react";

// Interruttore delle notifiche di una sala (la campanella): acceso = push e avvisi di quella sala, spento = niente.
export default function RoomBell({ room, initial, label, compact = false }: { room: string; initial: boolean; label: string; compact?: boolean }) {
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  async function toggle() {
    if (busy) return;
    const next = !on;
    setOn(next); setBusy(true); setErr(false);
    try {
      const r = await fetch("/api/push/prefs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ room, on: next }) });
      if (!r.ok) { setOn(!next); setErr(true); }
    } catch { setOn(!next); setErr(true); }
    setBusy(false);
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={toggle}
      title={err ? "Non salvato, riprova" : label}
      className={`flex items-center gap-2 rounded-full border font-semibold transition ${compact ? "h-9 w-9 justify-center" : "px-3.5 py-2 text-sm"} ${on ? "border-[#d9b56a] bg-[#d9b56a] text-black" : "border-border bg-transparent text-muted hover:text-foreground"} ${err ? "ring-2 ring-danger" : ""}`}
    >
      {on ? <Bell size={15} /> : <BellOff size={15} />}
      {!compact && <span>{label}</span>}
    </button>
  );
}

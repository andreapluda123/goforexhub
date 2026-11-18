"use client";

import { useEffect, useState } from "react";
import { createClient, type RealtimeChannel } from "@supabase/supabase-js";

// Contatore "online ora": Supabase Realtime Presence. Ogni scheda visibile del browser si iscrive a un canale con una
// chiave casuale (nessun dato personale, nessun cookie, nulla viene salvato); il numero è il totale delle chiavi presenti.
export default function LiveVisitors({ label }: { label: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;

    const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, realtime: { params: { eventsPerSecond: 2 } } });
    const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2);
    const channel: RealtimeChannel = sb.channel("site-presence", { config: { presence: { key: id } } });
    let subscribed = false;

    const sync = () => setCount(Object.keys(channel.presenceState()).length);
    const onVisibility = () => {
      if (!subscribed) return;
      if (document.visibilityState === "visible") void channel.track({ v: 1 });
      else void channel.untrack(); // una scheda in background non conta come "sta guardando il sito"
    };

    channel
      .on("presence", { event: "sync" }, sync)
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          subscribed = true;
          if (document.visibilityState === "visible") void channel.track({ v: 1 });
        }
      });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      subscribed = false;
      void sb.removeChannel(channel);
    };
  }, []);

  if (!count) return null;
  return (
    <div className="no-print fixed bottom-24 left-3 z-30 md:bottom-4 md:left-4 flex items-center gap-2 rounded-full border border-border bg-background/95 px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur" aria-live="polite">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span>
        <strong>{count}</strong> {label}
      </span>
    </div>
  );
}

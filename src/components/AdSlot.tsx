"use client";

import { useEffect, useRef } from "react";

export default function AdSlot({
  slot,
  format = "auto",
  className = "",
}: {
  slot: string;
  format?: string;
  className?: string;
}) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!clientId || pushed.current) return;
    try {
      // @ts-expect-error -- adsbygoogle è iniettato globalmente dallo script AdSense
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // script AdSense non ancora caricato: nessuna azione necessaria
    }
  }, [clientId]);

  if (!clientId) {
    return (
      <div
        className={`card flex min-h-[100px] items-center justify-center text-xs text-muted ${className}`}
      >
        Spazio pubblicitario — configura NEXT_PUBLIC_ADSENSE_CLIENT_ID in .env.local
      </div>
    );
  }

  return (
    <ins
      ref={ref}
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={clientId}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}

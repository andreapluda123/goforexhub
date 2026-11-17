"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Tiene la pagina aggiornata in tempo reale: ricarica i dati del server ogni pochi secondi mentre la scheda e' visibile
// (e subito quando si torna sulla scheda). Nessun lampeggio: Next.js sostituisce solo cio' che e' cambiato.
export default function LiveRefresh({ seconds = 10 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const tick = () => { if (document.visibilityState === "visible") router.refresh(); };
    const id = setInterval(tick, seconds * 1000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, [router, seconds]);
  return null;
}

"use client";

import { useEffect, useState } from "react";
import { BellRing, X } from "lucide-react";
import { ensureSubscribed, needsHomeScreen, pushSupported } from "@/lib/rooms/pushClient";

const LS_HIDE = "gfh-push-banner-hide";
const LS_ON = "gfh-rooms-notify";
type Mode = "none" | "ask" | "home";

function hidden() {
  try { return Date.now() < Number(localStorage.getItem(LS_HIDE) ?? 0); } catch { return false; }
}

// Su ogni pagina, per chi ha diritto alle sale: se il permesso e' gia' dato, rinnova in silenzio l'iscrizione del dispositivo
// (cosi' le notifiche restano SEMPRE attive, anche se il browser cambia le chiavi); altrimenti invita ad attivarle.
export default function PushKeepAlive({ locale }: { locale: "it" | "en" }) {
  const it = locale === "it";
  const [mode, setMode] = useState<Mode>("none");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const st = (await fetch("/api/push/status", { cache: "no-store" }).then((r) => r.json())) as { eligible?: boolean };
        if (!st.eligible || dead) return;
        if (needsHomeScreen()) {
          if (!hidden()) setMode("home");
          return;
        }
        if (!pushSupported()) return;
        if (Notification.permission === "granted") {
          if (await ensureSubscribed(locale)) { try { localStorage.setItem(LS_ON, "1"); } catch {} }
        } else if (Notification.permission === "default" && !hidden()) {
          setMode("ask");
        }
      } catch { /* niente rete: riprova alla prossima pagina */ }
    })();
    return () => { dead = true; };
  }, [locale]);

  function hide() {
    try { localStorage.setItem(LS_HIDE, String(Date.now() + 3 * 24 * 3600 * 1000)); } catch {}
    setMode("none");
  }
  async function enable() {
    setBusy(true);
    try {
      const p = await Notification.requestPermission();
      if (p === "granted" && (await ensureSubscribed(locale))) { try { localStorage.setItem(LS_ON, "1"); } catch {} setMode("none"); }
      else if (p !== "granted") hide();
    } finally { setBusy(false); }
  }

  if (mode === "none") return null;
  return (
    <div className="fixed inset-x-3 top-[4.75rem] z-40 rounded-2xl border border-accent-2/40 bg-surface p-4 shadow-xl sm:left-auto sm:right-4 sm:max-w-sm" role="region" aria-label={it ? "Notifiche dei trade" : "Trade notifications"}>
      <button onClick={hide} aria-label={it ? "Chiudi" : "Close"} className="absolute right-2.5 top-2.5 text-muted hover:text-foreground"><X size={16} /></button>
      <p className="flex items-center gap-2 pr-6 text-sm font-bold"><BellRing size={16} className="text-accent-2" /> {it ? "Non perdere i trade" : "Don't miss a trade"}</p>
      {mode === "ask" ? (
        <>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{it ? "Attiva le notifiche: ogni avviso e segnale delle tue sale ti arriva subito sul dispositivo, anche con il sito chiuso." : "Turn on notifications: every alert and signal from your rooms reaches your device right away, even with the site closed."}</p>
          <button onClick={enable} disabled={busy} className="mt-3 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-black transition hover:opacity-90 disabled:opacity-60">{busy ? "…" : it ? "Attiva le notifiche" : "Turn on notifications"}</button>
        </>
      ) : (
        <p className="mt-1.5 text-xs leading-relaxed text-muted">{it ? "Su iPhone le notifiche arrivano solo se il sito è sulla Home: tocca Condividi, poi «Aggiungi alla schermata Home», apri il sito dall'icona e attiva le notifiche." : "On iPhone, notifications only arrive if the site is on your Home Screen: tap Share, then “Add to Home Screen”, open the site from the icon and turn notifications on."}</p>
      )}
    </div>
  );
}

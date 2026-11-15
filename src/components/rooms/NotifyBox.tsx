"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, BellRing, Check } from "lucide-react";

type Item = { id: number; kind: "lead" | "signal" | "update"; room: string; roomName: string; title: string; at: string };
const LS_LAST = "gfh-rooms-last-id";
const LS_ON = "gfh-rooms-notify";

const KIND: Record<string, { it: string; en: string; cls: string }> = {
  lead: { it: "Avviso", en: "Alert", cls: "bg-accent-2/15 text-accent-2" },
  signal: { it: "Segnale", en: "Signal", cls: "bg-brand/15 text-brand" },
  update: { it: "Aggiornamento", en: "Update", cls: "bg-accent/15 text-accent" },
};

// Casella notifiche: mentre il sito e' aperto controlla ogni 20 secondi se ci sono avvisi, segnali o aggiornamenti nuovi
// e li mostra (anche come notifica del dispositivo, se l'utente l'ha attivata). Con il sito chiuso non arriva nulla: per quello serve la notifica push (passo successivo).
export default function NotifyBox({ locale, href }: { locale: "it" | "en"; href: string }) {
  const it = locale === "it";
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">("default");
  const [on, setOn] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [fresh, setFresh] = useState<number[]>([]);
  const lastId = useRef(0);
  const onRef = useRef(false);
  useEffect(() => { onRef.current = on; }, [on]);

  const show = useCallback(async (title: string, body: string) => {
    try {
      const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
      if (reg) { await reg.showNotification(title, { body, data: { url: href }, tag: "gfh-room" }); return; }
      new Notification(title, { body });
    } catch { /* il dispositivo non lo permette: resta la lista qui sotto */ }
  }, [href]);

  const poll = useCallback(async (first: boolean) => {
    try {
      const r = await fetch(`/api/rooms/feed?locale=${locale}${lastId.current ? `&after=${lastId.current}` : ""}`, { cache: "no-store" });
      if (!r.ok) return;
      const { items: got } = (await r.json()) as { items: Item[] };
      if (!got.length) return;
      const max = Math.max(...got.map((g) => g.id));
      if (first) {
        setItems(got);
      } else {
        setItems((cur) => [...got, ...cur].slice(0, 15));
        setFresh((cur) => [...got.map((g) => g.id), ...cur]);
        if (onRef.current && typeof Notification !== "undefined" && Notification.permission === "granted") {
          for (const g of [...got].reverse().slice(0, 3)) void show(`${g.roomName.replace("ANDREA PLUDA ", "")} · ${(it ? KIND[g.kind].it : KIND[g.kind].en)}`, g.title);
        }
      }
      lastId.current = Math.max(lastId.current, max);
      try { localStorage.setItem(LS_LAST, String(lastId.current)); } catch {}
    } catch { /* rete assente: riprova al prossimo giro */ }
  }, [locale, it, show]);

  useEffect(() => {
    // Lo stato del dispositivo (permesso notifiche, scelta salvata) si legge solo nel browser: va letto dopo il primo disegno.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (typeof Notification === "undefined") setPerm("unsupported"); else setPerm(Notification.permission);
    try { setOn(localStorage.getItem(LS_ON) === "1"); lastId.current = Number(localStorage.getItem(LS_LAST) ?? 0) || 0; } catch {}
    /* eslint-enable react-hooks/set-state-in-effect */
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    void poll(true);
    const t = setInterval(() => void poll(false), 20000);
    return () => clearInterval(t);
  }, [poll]);

  async function enable() {
    if (typeof Notification === "undefined") return;
    const p = await Notification.requestPermission();
    setPerm(p);
    const yes = p === "granted";
    setOn(yes);
    try { localStorage.setItem(LS_ON, yes ? "1" : "0"); } catch {}
    if (yes) void show(it ? "Notifiche attive" : "Notifications on", it ? "Così ti arrivano gli avvisi delle sale." : "This is how room alerts will reach you.");
  }
  function disable() {
    setOn(false);
    try { localStorage.setItem(LS_ON, "0"); } catch {}
  }

  return (
    <div className="card p-5">
      <p className="mb-3 flex items-center gap-2 font-semibold">{on ? <BellRing size={16} className="text-accent" /> : <Bell size={16} className="text-accent-2" />} {it ? "Notifiche" : "Notifications"}</p>
      {perm === "unsupported" ? (
        <p className="text-sm text-muted">{it ? "Questo browser non supporta le notifiche. Su iPhone: Condividi, poi «Aggiungi a Home», e riapri il sito da lì." : "This browser doesn't support notifications. On iPhone: Share, then “Add to Home Screen”, and open the site from there."}</p>
      ) : perm === "denied" ? (
        <p className="text-sm text-muted">{it ? "Le notifiche sono bloccate nelle impostazioni del browser. Riattivale da lì per questo sito." : "Notifications are blocked in your browser settings. Turn them back on for this site there."}</p>
      ) : on ? (
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-1.5 font-semibold text-accent"><Check size={14} /> {it ? "Attive su questo dispositivo" : "On for this device"}</span>
          <button onClick={disable} className="text-xs text-muted underline hover:text-foreground">{it ? "Disattiva" : "Turn off"}</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">{it ? "Ricevi avvisi, segnali e aggiornamenti come notifica, mentre il sito è aperto sul dispositivo." : "Get alerts, signals and updates as notifications while the site is open on your device."}</p>
          <button onClick={enable} className="mt-4 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">{it ? "Attiva le notifiche" : "Turn on notifications"}</button>
        </>
      )}
      {on && (
        <button onClick={() => void show(it ? "Prova · XAUUSD SELL NOW" : "Test · XAUUSD SELL NOW", it ? "Questa è una notifica di prova." : "This is a test notification.")} className="mt-3 text-xs text-accent-2 underline">{it ? "Mandami una notifica di prova" : "Send me a test notification"}</button>
      )}
      <ul className="mt-4 space-y-2">
        {items.length === 0 && <li className="text-xs text-muted">{it ? "Nessun avviso ancora. Quando arriva qualcosa dalle sale compare qui." : "Nothing yet. When something comes in from the rooms, it shows up here."}</li>}
        {items.slice(0, 6).map((n) => (
          <li key={n.id} className={`rounded-xl border p-2.5 text-xs ${fresh.includes(n.id) ? "border-accent-2/60 bg-accent-2/5" : "border-border bg-background/50"}`}>
            <div className="mb-0.5 flex items-center justify-between gap-2">
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${KIND[n.kind].cls}`}>{it ? KIND[n.kind].it : KIND[n.kind].en}</span>
              <span className="text-[10px] text-muted">{new Date(n.at).toLocaleTimeString(it ? "it-IT" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" })}</span>
            </div>
            <p className="font-semibold leading-snug">{n.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

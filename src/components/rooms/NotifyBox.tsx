"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, BellRing, Check } from "lucide-react";
import { VAPID, keyBytes, saveSubscription } from "@/lib/rooms/pushClient";

type Item = { id: number; kind: "lead" | "signal" | "update"; room: string; roomName: string; title: string; heading: string; at: string };
const LS_LAST = "gfh-rooms-last-id";
const LS_ON = "gfh-rooms-notify";
const KIND: Record<string, { it: string; en: string; cls: string }> = {
  lead: { it: "Avviso", en: "Alert", cls: "bg-accent-2/15 text-accent-2" },
  signal: { it: "Segnale", en: "Signal", cls: "bg-brand/15 text-brand" },
  update: { it: "Aggiornamento", en: "Update", cls: "bg-accent/15 text-accent" },
};

// Casella notifiche. Con la notifica push (consigliata) gli avvisi arrivano sul dispositivo anche a sito chiuso; dove il push non c'e',
// il sito controlla ogni 20 secondi e notifica finche' resta aperto. La lista qui sotto si aggiorna comunque da sola.
export default function NotifyBox({ locale, href, room, allHref, hideList = false }: { locale: "it" | "en"; href: string; room?: string; allHref: string; hideList?: boolean }) {
  const it = locale === "it";
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">("default");
  const [canPush, setCanPush] = useState(false);
  const [pushOn, setPushOn] = useState(false);
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [fresh, setFresh] = useState<number[]>([]);
  const lastId = useRef(0);
  const localOn = useRef(false);
  useEffect(() => { localOn.current = on; }, [on]);

  const showLocal = useCallback(async (title: string, body: string, tag = "gfh-room") => {
    try {
      const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
      if (reg) { await reg.showNotification(title, { body, data: { url: href }, tag, icon: "/icon-192.png" }); return; }
      new Notification(title, { body, tag });
    } catch { /* il dispositivo non lo permette: resta la lista qui sotto */ }
  }, [href]);

  const poll = useCallback(async (first: boolean) => {
    try {
      // sempre l'elenco completo degli ultimi messaggi: se il trader ne cancella uno, sparisce anche da qui
      const r = await fetch(`/api/rooms/feed?locale=${locale}${room ? `&room=${room}` : ""}`, { cache: "no-store" });
      if (!r.ok) return;
      const { items: got } = (await r.json()) as { items: Item[] };
      setItems(got);
      const fresh = first ? [] : got.filter((g) => g.id > lastId.current);
      if (fresh.length) {
        setFresh((cur) => [...fresh.map((g) => g.id), ...cur]);
        if (localOn.current && typeof Notification !== "undefined" && Notification.permission === "granted") {
          for (const g of [...fresh].reverse().slice(0, 3)) void showLocal(g.heading, g.title, `gfh-${g.id}`); // stesso tag della push: se arrivano entrambe se ne vede una sola
        }
      }
      if (got.length) {
        lastId.current = Math.max(lastId.current, ...got.map((g) => g.id));
        try { localStorage.setItem(LS_LAST, String(lastId.current)); } catch {}
      }
    } catch { /* rete assente: riprova al prossimo giro */ }
  }, [locale, room, showLocal]);

  const save = useCallback((sub: PushSubscription) => saveSubscription(sub, locale), [locale]);

  useEffect(() => {
    // Lo stato del dispositivo (permesso, push disponibile, scelta salvata) si legge solo nel browser: dopo il primo disegno.
    /* eslint-disable react-hooks/set-state-in-effect */
    const hasNotif = typeof Notification !== "undefined";
    setPerm(hasNotif ? Notification.permission : "unsupported");
    const pushOk = hasNotif && "serviceWorker" in navigator && "PushManager" in window && VAPID.length > 0;
    setCanPush(pushOk);
    try { setOn(localStorage.getItem(LS_ON) === "1"); lastId.current = Number(localStorage.getItem(LS_LAST) ?? 0) || 0; } catch {}
    /* eslint-enable react-hooks/set-state-in-effect */
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").then(async (reg) => {
        if (!pushOk || Notification.permission !== "granted") return;
        const sub = await reg.pushManager.getSubscription();
        if (sub && (await save(sub))) { setPushOn(true); setOn(true); } // riconferma al server (e lo lega all'utente collegato adesso)
      }).catch(() => {});
    }
    void poll(true);
    const t = setInterval(() => void poll(false), 20000);
    return () => clearInterval(t);
  }, [poll, save]);

  async function enable() {
    if (typeof Notification === "undefined") return;
    setBusy(true); setMsg("");
    try {
      const p = await Notification.requestPermission();
      setPerm(p);
      if (p !== "granted") { setOn(false); return; }
      setOn(true);
      try { localStorage.setItem(LS_ON, "1"); } catch {}
      if (canPush) {
        const reg = await navigator.serviceWorker.register("/sw.js").then(() => navigator.serviceWorker.ready);
        const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID) }));
        if (await save(sub)) { setPushOn(true); setMsg(it ? "Fatto: gli avvisi ti arrivano anche a sito chiuso." : "Done: alerts will reach you even when the site is closed."); }
        else setMsg(it ? "Notifiche attive solo a sito aperto: non sono riuscito a registrare il dispositivo, riprova." : "Notifications only work while the site is open: couldn't register this device, please try again.");
      } else {
        void showLocal(it ? "Notifiche attive" : "Notifications on", it ? "Gli avvisi arrivano finché il sito resta aperto." : "Alerts will arrive while the site stays open.");
      }
    } catch {
      setMsg(it ? "Non sono riuscito ad attivare le notifiche su questo dispositivo." : "Couldn't turn notifications on for this device.");
    } finally { setBusy(false); }
  }

  async function disable() {
    setBusy(true);
    try {
      const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        await fetch("/api/push/subscribe", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
        await sub.unsubscribe().catch(() => {});
      }
    } finally {
      setPushOn(false); setOn(false); setBusy(false); setMsg("");
      try { localStorage.setItem(LS_ON, "0"); } catch {}
    }
  }

  async function test() {
    setMsg("");
    if (pushOn) {
      const r = await fetch("/api/push/test", { method: "POST" }).then((x) => x.json()).catch(() => null);
      setMsg(r && r.sent > 0 ? (it ? "Notifica di prova inviata: dovrebbe comparire tra un attimo." : "Test sent: it should appear in a moment.") : (it ? "Non risulta nessun dispositivo iscritto: riattiva le notifiche." : "No subscribed device found: turn notifications on again."));
    } else {
      void showLocal(it ? "Prova · notifica di test" : "Test · test notification", it ? "Questa è una notifica di prova." : "This is a test notification.");
    }
  }

  const active = on && perm === "granted";
  return (
    <div className="card p-5">
      <p className="mb-3 flex items-center gap-2 font-semibold">{active ? <BellRing size={16} className="text-accent" /> : <Bell size={16} className="text-accent-2" />} {it ? "Notifiche" : "Notifications"}</p>
      {perm === "unsupported" ? (
        <p className="text-sm text-muted">{it ? "Su iPhone le notifiche funzionano dopo aver aggiunto il sito alla Home: tocca Condividi, poi «Aggiungi alla schermata Home», e riapri il sito da lì. Poi torna qui e attivale." : "On iPhone, notifications work once you've added the site to your Home Screen: tap Share, then “Add to Home Screen”, and open the site from there. Then come back here and turn them on."}</p>
      ) : perm === "denied" ? (
        <p className="text-sm text-muted">{it ? "Le notifiche sono bloccate nelle impostazioni del browser. Riattivale da lì per questo sito." : "Notifications are blocked in your browser settings. Turn them back on for this site there."}</p>
      ) : active ? (
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-1.5 font-semibold text-accent"><Check size={14} /> {pushOn ? (it ? "Attive, anche a sito chiuso" : "On, even when the site is closed") : (it ? "Attive a sito aperto" : "On while the site is open")}</span>
          <button onClick={disable} disabled={busy} className="text-xs text-muted underline hover:text-foreground">{it ? "Disattiva" : "Turn off"}</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">{it ? "Ricevi avvisi, segnali e aggiornamenti come notifica sul telefono o sul computer." : "Get alerts, signals and updates as notifications on your phone or computer."}</p>
          <button onClick={enable} disabled={busy} className="mt-4 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 disabled:opacity-60">{busy ? "…" : it ? "Attiva le notifiche" : "Turn on notifications"}</button>
        </>
      )}
      {active && <button onClick={test} className="mt-3 text-xs text-accent-2 underline">{it ? "Mandami una notifica di prova" : "Send me a test notification"}</button>}
      {msg && <p className="mt-2 text-xs text-muted" role="status">{msg}</p>}
      {!hideList && (
        <>
      <ul className="mt-4 space-y-2">
        {items.length === 0 && <li className="text-xs text-muted">{it ? "Nessun avviso ancora. Quando arriva qualcosa dalle sale compare qui." : "Nothing yet. When something comes in from the rooms, it shows up here."}</li>}
        {items.slice(0, 6).map((n) => (
          <li key={n.id} className={`rounded-xl border p-2.5 text-xs ${fresh.includes(n.id) ? "border-accent-2/60 bg-accent-2/5" : "border-border bg-background/50"}`}>
            <div className="mb-0.5 flex items-center justify-between gap-2">
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${KIND[n.kind].cls}`}>{it ? KIND[n.kind].it : KIND[n.kind].en}</span>
              <span className="text-[10px] text-muted">{new Date(n.at).toLocaleTimeString(it ? "it-IT" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" })}</span>
            </div>
            <p className="text-[10px] text-muted">{n.heading}</p>
            <p className="font-semibold leading-snug">{n.title}</p>
          </li>
        ))}
      </ul>
      <a href={allHref} className="mt-3 inline-block text-xs font-semibold text-accent-2 hover:underline">{it ? "Tutte le notifiche →" : "All notifications →"}</a>
        </>
      )}
    </div>
  );
}

// Service worker: mostra le notifiche push dei trade (anche a sito chiuso), riapre il sito al tocco e rinnova da solo l'iscrizione
// del dispositivo se il browser la cambia. Non memorizza pagine ne' intercetta le richieste.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (_) { d = { body: event.data ? event.data.text() : "" }; }
  if (d.remove === true) {
    // messaggio cancellato dal trader: chiude la notifica gia' mostrata con lo stesso tag, ne mostra una breve che sparisce da sola
    event.waitUntil((async () => {
      const old = await self.registration.getNotifications({ tag: d.tag });
      old.forEach((n) => n.close());
      await self.registration.showNotification(d.title || "GoForexHub", { body: d.body || "", icon: "/icon-192.png", badge: "/icon-192.png", tag: d.tag, silent: true, data: { url: d.url || "/" } });
      await new Promise((r) => setTimeout(r, 6000));
      (await self.registration.getNotifications({ tag: d.tag })).forEach((n) => n.close());
    })());
    return;
  }
  event.waitUntil(
    self.registration.showNotification(d.title || "GoForexHub", {
      body: d.body || "",
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: d.tag || "gfh-room",
      renotify: true,
      requireInteraction: d.urgent === true, // un avviso o un segnale resta sullo schermo finche' non lo guardi
      vibrate: [200, 100, 200],
      data: { url: d.url || "/" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ("focus" in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
      return self.clients.openWindow(url);
    })
  );
});

// Il browser puo' far scadere o cambiare l'iscrizione: la rinnoviamo noi e la rimandiamo al sito, cosi' le notifiche non si spengono mai.
self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil((async () => {
    try {
      const old = event.oldSubscription && event.oldSubscription.options && event.oldSubscription.options.applicationServerKey;
      let key = old;
      if (!key) {
        const b64 = (await fetch("/api/push/key").then((r) => r.text())).trim();
        const raw = atob((b64 + "=".repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
        key = Uint8Array.from(raw, (c) => c.charCodeAt(0));
      }
      const sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
      await fetch("/api/push/subscribe", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: sub.toJSON() }) });
    } catch (_) { /* al prossimo accesso al sito la pagina rinnova comunque */ }
  })());
});

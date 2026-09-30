// Client minimale per l'API Bot di Telegram (nessuna libreria esterna: due chiamate, non serve un SDK).

export async function sendTelegramPhoto(token: string, chatId: string, photo: Buffer, caption: string): Promise<void> {
  const form = new FormData();
  form.set("chat_id", chatId);
  form.set("caption", caption);
  form.set("parse_mode", "HTML");
  // Buffer e BlobPart hanno tipi di ArrayBuffer sottostanti leggermente incompatibili in TS
  // (SharedArrayBuffer vs ArrayBuffer): a runtime Node accetta un Buffer qui senza problemi.
  form.set("photo", new Blob([photo as unknown as BlobPart], { type: "image/png" }), "chart.png");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: "POST", body: form });
  if (!res.ok) throw new Error(`Telegram sendPhoto ${res.status}: ${await res.text()}`);
}

export async function sendTelegramMessage(token: string, chatId: string, text: string): Promise<void> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
  if (!res.ok) throw new Error(`Telegram sendMessage ${res.status}: ${await res.text()}`);
}

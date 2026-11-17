"""Inoltra al sito goforexhub.com i messaggi che signal_copier.py ha appena copiato nel canale VIP.

Regole di sicurezza (il copier alimenta anche l'EA che apre operazioni: questo modulo NON deve mai disturbarlo):
  - ogni errore e' catturato e stampato, mai rilanciato;
  - l'invio avviene in una coda a parte, DOPO la copia: se il sito e' lento o spento il copier non aspetta;
  - se mancano SITE_INGEST_KEY o l'URL non fa nulla;
  - verso Telegram fa solo UNA lettura leggera per messaggio copiato (rilegge il testo gia' ripulito), con una pausa tra l'una e l'altra; non scrive nulla.
Oltre ai messaggi copiati inoltra al sito due cose in piu', sempre senza scrivere nulla su Telegram:
  - un messaggio CANCELLATO dal trader nel canale sorgente (il sito lo toglie e ritira la notifica gia' arrivata);
  - un battito ("sono vivo") ogni 4 minuti, cosi' il pannello del sito mostra se il collegamento e' attivo.
Variabili in .env (lette al momento dell'uso, non all'avvio):  SITE_INGEST_KEY, SITE_INGEST_URL (facoltativa), SITE_SOURCES (facoltativa,
nomi dei canali da seguire per le cancellazioni, separati da virgola; di serie: dan elite,dan golden,easy long term).
Prova di collegamento:  python site_push.py --selftest
"""
import asyncio
import json
import os
import random
import time
import urllib.error
import urllib.request

DEFAULT_URL = "https://www.goforexhub.com/api/rooms/ingest"
_client = None
_queue = None
_worker = None
_titles = {}


def _log(msg):
    print(f"[sito] {msg}", flush=True)


def _post(payload):
    """Un invio HTTP (bloccante: gira in un thread). Ritorna (codice, testo)."""
    key = os.getenv("SITE_INGEST_KEY", "").strip()
    url = (os.getenv("SITE_INGEST_URL", "") or DEFAULT_URL).strip()
    if not key:
        return 0, "SITE_INGEST_KEY mancante"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {key}", "User-Agent": "signal-copier/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            return r.status, r.read().decode("utf-8", "replace")[:200]
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")[:200]
    except Exception as e:  # rete assente, DNS, timeout...
        return 0, f"{type(e).__name__}: {e}"


async def _send_with_retry(payload):
    loop = asyncio.get_running_loop()
    for wait in (0, 3, 10):
        if wait:
            await asyncio.sleep(wait)
        code, body = await loop.run_in_executor(None, _post, payload)
        if code == 200:
            return True
        if code in (400, 401):  # errore nostro: riprovare non serve
            _log(f"rifiutato dal sito ({code}): {body}")
            return False
    _log(f"sito non raggiungibile, messaggio {payload.get('destMessageId')} non inviato ({code}: {body})")
    return False


async def _source_title(source_chat_id):
    if source_chat_id in _titles:
        return _titles[source_chat_id]
    ent = await _client.get_entity(source_chat_id)
    title = getattr(ent, "title", None) or str(source_chat_id)
    _titles[source_chat_id] = title
    return title


def _sources():
    raw = os.getenv("SITE_SOURCES", "") or "dan elite,dan golden,easy long term"
    return [x.strip().lower() for x in raw.split(",") if x.strip()]


async def _handle_delete(chat_id, message_id):
    title = await _source_title(chat_id)
    if not any(k in title.lower() for k in _sources()):
        return  # non e' uno dei canali sorgente: ignorato
    payload = {"source": title, "sourceMessageId": int(message_id), "deleted": True}
    loop = asyncio.get_running_loop()
    code, body = await loop.run_in_executor(None, _post, payload)
    if code == 200 and '"found":true' in body.replace(" ", ""):
        _log(f"messaggio {message_id} cancellato dal trader: tolto anche dal sito")


async def _handle(item):
    if len(item) == 3 and item[0] == "del":
        await _handle_delete(item[1], item[2])
        return
    source_chat_id, source_message_id, dest_chat_id, dest_message_id = item
    msg = await _client.get_messages(dest_chat_id, ids=dest_message_id)  # il messaggio gia' ripulito, come e' nel canale VIP
    if msg is None:
        return
    text = (getattr(msg, "message", "") or "").strip()
    if not text:
        return  # foto senza testo: niente da inviare
    payload = {
        "source": await _source_title(source_chat_id),
        "destMessageId": int(dest_message_id),
        "sourceMessageId": int(source_message_id),
        "replyToDestMessageId": int(msg.reply_to_msg_id) if getattr(msg, "reply_to_msg_id", None) else None,
        "date": int(msg.date.timestamp()) if getattr(msg, "date", None) else int(time.time()),
        "text": text,
    }
    if await _send_with_retry(payload):
        _log(f"inviato #{dest_message_id}")


async def _run():
    while True:
        item = await _queue.get()
        try:
            await _handle(item)
        except Exception as exc:  # qualunque cosa succeda, il lavoro del copier non si ferma
            _log(f"errore ignorato: {type(exc).__name__}: {exc}")
        await asyncio.sleep(0.6)  # pausa tra un invio e l'altro: mai raffiche di richieste a Telegram


async def _heartbeat():
    """Ogni 4 minuti dice al sito 'il copier e' vivo' (solo se la chiave c'e')."""
    loop = asyncio.get_running_loop()
    first = True
    while True:
        if os.getenv("SITE_INGEST_KEY"):
            code, body = await loop.run_in_executor(None, _post, {"heartbeat": True})
            if first or code != 200:
                _log("battito inviato al sito" if code == 200 else f"battito non inviato ({code}: {body})")
            first = first and code != 200
        await asyncio.sleep(240)


def set_client(client):
    """Da chiamare una volta in main(), dopo client.start()."""
    global _client, _queue, _worker
    _client = client
    _queue = asyncio.Queue(maxsize=500)
    _worker = asyncio.get_event_loop().create_task(_run())
    try:
        from telethon import events

        async def _on_deleted(event):
            try:
                if event.chat_id is None or _queue is None:
                    return
                for mid in event.deleted_ids or []:
                    _queue.put_nowait(("del", event.chat_id, mid))
            except Exception as exc:  # mai disturbare il copier
                _log(f"cancellazione ignorata: {type(exc).__name__}: {exc}")

        _client.add_event_handler(_on_deleted, events.MessageDeleted())
    except Exception as exc:
        _log(f"ascolto cancellazioni non attivo: {type(exc).__name__}: {exc}")
    asyncio.get_event_loop().create_task(_heartbeat())
    _log("collegamento al sito attivo" if os.getenv("SITE_INGEST_KEY") else "SITE_INGEST_KEY mancante: collegamento al sito spento")


def schedule(source_chat_id, source_message_id, dest_chat_id, dest_message_id):
    """Da chiamare da save_map: mette il messaggio in coda e torna subito."""
    if _queue is None or not os.getenv("SITE_INGEST_KEY"):
        return
    try:
        _queue.put_nowait((source_chat_id, source_message_id, dest_chat_id, dest_message_id))
    except asyncio.QueueFull:
        _log("coda piena: messaggio saltato")


if __name__ == "__main__":
    import sys
    from dotenv import load_dotenv

    load_dotenv()
    if "--selftest" in sys.argv:
        test = {"source": "Prova collegamento", "destMessageId": 2_000_000_000 + random.randint(0, 99_999_999), "date": int(time.time()),
                "text": "Sell limit GOLD\nEntry: 3980\nSL: 3997\nTP: 3962/3940/3910", "test": True}
        code, body = _post(test)
        print(f"risposta del sito: {code} {body}")
        print("OK: il sito riceve i messaggi" if code == 200 else "NON OK: controlla la chiave (SITE_INGEST_KEY), l'indirizzo e che le tabelle siano state create")
        sys.exit(0 if code == 200 else 1)
    print("uso: python site_push.py --selftest")

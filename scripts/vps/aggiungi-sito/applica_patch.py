"""Aggiunge a signal_copier.py le 3 righe che collegano il sito. Sicuro da rilanciare (non duplica) e,
se il file non e' come previsto, NON lo tocca. Uso:  python applica_patch.py signal_copier.py"""
import sys

path = sys.argv[1]
src = open(path, encoding="utf-8-sig").read()
if "site_push" in src:
    print("gia' collegato al sito: niente da fare")
    sys.exit(0)

edits = [
    (
        "from traduzione import translate_message\n",
        "from traduzione import translate_message\n\n"
        "try:  # collegamento al sito: e' un extra, se manca il copier funziona lo stesso\n"
        "    import site_push\n"
        "except Exception as _site_err:\n"
        "    print('site_push non disponibile:', _site_err)\n"
        "    site_push = None\n",
    ),
    (
        "            (source_chat_id, source_message_id, dest_chat_id, dest_message_id),\n        )\n",
        "            (source_chat_id, source_message_id, dest_chat_id, dest_message_id),\n        )\n"
        "    if site_push is not None:  # inoltro al sito: in coda, non blocca mai la copia\n"
        "        try:\n"
        "            site_push.schedule(source_chat_id, source_message_id, dest_chat_id, dest_message_id)\n"
        "        except Exception as _exc:\n"
        "            print('site_push:', _exc)\n",
    ),
    (
        "    await client.start(phone=PHONE)\n",
        "    await client.start(phone=PHONE)\n"
        "    if site_push is not None:\n"
        "        site_push.set_client(client)\n",
    ),
]
for old, new in edits:
    if src.count(old) != 1:
        print("ERRORE: il file non e' come previsto (non trovo un punto di aggancio). Non e' stato modificato nulla.")
        print("punto cercato:", repr(old[:70]))
        sys.exit(2)
    src = src.replace(old, new)
compile(src, path, "exec")  # se la sintassi e' rotta si ferma prima di scrivere
open(path, "w", encoding="utf-8").write(src)
print("collegamento al sito aggiunto (3 punti)")

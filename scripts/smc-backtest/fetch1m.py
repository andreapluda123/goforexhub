# Candele a 1 minuto dell'oro (Binance Futures XAUUSDT) con volume e volume di acquisti a mercato.
# Colonne: tempo_ms, open, high, low, close, volume, acquisti_a_mercato
import json, os, time, urllib.request
def get(u):
    for a in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "x"}), timeout=30))
        except Exception: time.sleep(2 + a * 2)
    raise SystemExit("rete non disponibile")
start = 1765411200000  # 2025-12-11
end = int(time.time() * 1000)
rows = []
while start < end:
    d = get(f"https://fapi.binance.com/fapi/v1/klines?symbol=XAUUSDT&interval=1m&startTime={start}&limit=1500")
    if not d: break
    rows += [[k[0], float(k[1]), float(k[2]), float(k[3]), float(k[4]), float(k[5]), float(k[9])] for k in d]
    start = d[-1][0] + 60000
    time.sleep(0.08)
rows = [r for r in rows if r[0] < end - 60000]
json.dump(rows, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "xau1m.json"), "w"), separators=(",", ":"))
print(len(rows), time.strftime("%Y-%m-%d %H:%M", time.gmtime(rows[0][0] / 1000)), "->", time.strftime("%Y-%m-%d %H:%M", time.gmtime(rows[-1][0] / 1000)))

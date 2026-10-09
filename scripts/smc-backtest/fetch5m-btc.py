# Candele a 5 minuti del Bitcoin (Binance Futures BTCUSDT) dal 2020-01-01. Colonne: tempo_ms, open, high, low, close
import json, os, time, urllib.request
def get(u):
    for a in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "x"}), timeout=30))
        except Exception: time.sleep(2 + a * 2)
    raise SystemExit("rete non disponibile")
start = 1577836800000  # 2020-01-01
end = int(time.time() * 1000)
rows = []
while start < end:
    d = get(f"https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=5m&startTime={start}&limit=1500")
    if not d: break
    rows += [[k[0], float(k[1]), float(k[2]), float(k[3]), float(k[4])] for k in d]
    start = d[-1][0] + 300000
    time.sleep(0.06)
rows = [r for r in rows if r[0] < end - 300000]
json.dump(rows, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "btc5m.json"), "w"), separators=(",", ":"))
print(len(rows), time.strftime("%Y-%m-%d", time.gmtime(rows[0][0] / 1000)), "->", time.strftime("%Y-%m-%d", time.gmtime(rows[-1][0] / 1000)))

import json, time, urllib.request
def get(u):
    for a in range(5):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent":"x"}), timeout=30))
        except Exception as e: time.sleep(2+a*2)
    raise SystemExit("rete")
start=1765411200000  # 2025-12-11
end=int(time.time()*1000)
rows=[]
while start<end:
    d=get(f"https://fapi.binance.com/fapi/v1/klines?symbol=XAUUSDT&interval=5m&startTime={start}&limit=1500")
    if not d: break
    rows+= [[k[0],float(k[1]),float(k[2]),float(k[3]),float(k[4])] for k in d]
    start=d[-1][0]+300000; time.sleep(0.1)
rows=[r for r in rows if r[0]<end-300000]
json.dump(rows, open(__import__("os").path.join(__import__("os").path.dirname(__file__),"xau5m.json"),"w"))
print(len(rows), time.strftime("%Y-%m-%d %H:%M", time.gmtime(rows[0][0]/1000)), "->", time.strftime("%Y-%m-%d %H:%M", time.gmtime(rows[-1][0]/1000)))

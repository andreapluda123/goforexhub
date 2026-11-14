// Prova dell'endpoint in modalita' "dry": legge il testo e risponde senza toccare il database.
process.env.ROOMS_INGEST_API_KEY = "chiave-di-prova";
const { POST } = await import("../../src/app/api/rooms/ingest/route");
const { NextRequest } = await import("next/server");
const call = async (body: unknown, key = "chiave-di-prova") => {
  const req = new NextRequest("http://localhost/api/rooms/ingest?dry=1", { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify(body) });
  const res = await POST(req);
  return { status: res.status, json: await res.json() };
};
const base = { destMessageId: 101, date: 1763030000 };
const r1 = await call({ ...base, source: "Dan Golden Circle", text: "Sell limit GOLD\nEntry: 3980 - 3985\nSL: 3997\nTP: 3962/3940/3910 1:6 RR\nhttps://goldtraderdan.com" });
console.log("segnale gold ->", r1.status, r1.json.kind, r1.json.room, r1.json.parsed?.takeProfits);
const r2 = await call({ ...base, source: "Easy Long Term VIP", text: "💥 HIT TP1 +23 pips ✅", replyToDestMessageId: 99 });
console.log("update forex ->", r2.status, r2.json.kind, r2.json.room, r2.json.parsed?.update?.type);
const r3 = await call({ ...base, source: "Dan Elites Circle 👑", text: "Sell  XAUUSD Now" });
console.log("avviso primario ->", r3.status, r3.json.kind, r3.json.room);
const r4 = await call({ ...base, source: "Canale sconosciuto", text: "GBPCHF SELL\nENTRY @ 1.10884\nSL: 1.11110\nTP1: 1.10669" });
console.log("canale ignoto, strumento forex ->", r4.status, r4.json.kind, r4.json.room);
console.log("senza chiave ->", (await call({ ...base, source: "x", text: "x" }, "sbagliata")).status);
console.log("testo mancante ->", (await call({ ...base, source: "x" })).status);

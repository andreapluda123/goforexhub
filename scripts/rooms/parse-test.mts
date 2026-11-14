// Prova del lettore dei segnali sui messaggi veri dei 4 canali sorgente (trascritti dagli screenshot).
import assert from "node:assert/strict";
import { parseMessage } from "../../src/lib/rooms/parseSignal";

type Case = { name: string; text: string; expect: Record<string, unknown> };
const cases: Case[] = [
  { name: "Golden Circle: sell limit con intervallo e 3 TP", text: "Sell limit GOLD\nEntry: 3980 - 3985\nSL: 3997\nTP: 3962/3940/3910 1:6 RR\nhttps://goldtraderdan.com",
    expect: { kind: "signal", symbol: "XAUUSD", side: "sell", orderType: "limit", entryLow: 3980, entryHigh: 3985, stopLoss: 3997, takeProfits: [3962, 3940, 3910], declaredRR: "1:6", consistent: true } },
  { name: "Golden Circle: buy limit", text: "Buy limit GOLD\nEntry: 3802\nSL: 3784\nTP: 3822/3842/3872 1:6 RR",
    expect: { kind: "signal", symbol: "XAUUSD", side: "buy", orderType: "limit", entryLow: 3802, stopLoss: 3784, takeProfits: [3822, 3842, 3872], consistent: true } },
  { name: "Golden Circle: risky", text: "Sell GOLD risky\nEntry: 3891 - 3895\nSL: 3905\nTP: 3877/3860/3830 1:6 RR",
    expect: { kind: "signal", symbol: "XAUUSD", side: "sell", entryLow: 3891, entryHigh: 3895, stopLoss: 3905, takeProfits: [3877, 3860, 3830], tags: ["risky"], consistent: true } },
  { name: "Golden Circle: SELL NOW (solo prezzo)", text: "SELL NOW 3991",
    expect: { kind: "lead", side: "sell", orderType: "market", entryLow: 3991 } },
  { name: "VIP Domination: didascalia della card", text: "🚨 NEW GOLD SIGNAL — SELL LIMIT 🔻\n📍 Entry (limit order): 3888.7\n🎯 TP1 3878.7\n🎯 TP2 3858.7\n🎯 TP3 3838.7\n🛑 SL 3900.7",
    expect: { kind: "signal", symbol: "XAUUSD", side: "sell", orderType: "limit", entryLow: 3888.7, stopLoss: 3900.7, takeProfits: [3878.7, 3858.7, 3838.7], consistent: true } },
  { name: "VIP Domination: messaggio introduttivo", text: "Scalping SELL gold slowly",
    expect: { kind: "lead", symbol: "XAUUSD", side: "sell", tags: ["scalping", "slowly"] } },
  { name: "Elite Circle: didascalia sotto il grafico", text: "XAUUSD SELL 3899.64\n\nTP 1 : 3884\nTP 2 : 3852\n\nSL : 3915.24",
    expect: { kind: "signal", symbol: "XAUUSD", side: "sell", entryLow: 3899.64, stopLoss: 3915.24, takeProfits: [3884, 3852], consistent: true } },
  { name: "Elite Circle: messaggio introduttivo", text: "Sell  XAUUSD Now",
    expect: { kind: "lead", symbol: "XAUUSD", side: "sell", orderType: "market" } },
  { name: "Easy Long Term: GBPCHF", text: "GBPCHF SELL\n\nENTRY @ 1.10884\nSL:  1.11110\n\nTP1:  1.10669\nTP2:  1.10427",
    expect: { kind: "signal", symbol: "GBPCHF", side: "sell", entryLow: 1.10884, stopLoss: 1.1111, takeProfits: [1.10669, 1.10427], consistent: true } },
  { name: "Easy Long Term: NZDCHF sell-limit", text: "NZDCHF SELL-LIMIT @0.46603\nSL:   0.466805\n\nTP1:  0.46424\nTP2: 0.46196",
    expect: { kind: "signal", symbol: "NZDCHF", side: "sell", orderType: "limit", entryLow: 0.46603, stopLoss: 0.466805, takeProfits: [0.46424, 0.46196], consistent: true } },
  // ---- aggiornamenti (risposte al messaggio del segnale) ----
  { name: "Easy: HIT TP1 +23 pips", text: "💥 HIT TP1 +23 pips ✅😮", expect: { kind: "update", "update.type": "tp_hit", "update.tpIndexes": [1], "update.pips": 23 } },
  { name: "Easy: HIT TP1 +38 pips (spazi doppi)", text: "💥 HIT  TP1  +38 pips ✅🤑", expect: { kind: "update", "update.type": "tp_hit", "update.tpIndexes": [1], "update.pips": 38 } },
  { name: "Easy: chiudi a mano con TP1 e TP2 presi", text: "Close this trade manually ✅\nMarket showing rejection at a strong level\n\nCurrently running +100  pips profit\nAlready smashed TP1 & TP2 ✅🤑",
    expect: { kind: "update", "update.type": "close", "update.manual": true, "update.tpIndexes": [1, 2], "update.pips": 100 } },
  { name: "Easy: chiudi all'entrata", text: "Close this trade manually now ✅\nAt entry ✅\n\nWe will re-enter later", expect: { kind: "update", "update.type": "close", "update.atEntry": true } },
  { name: "Easy: stop a pareggio", text: "USDCAD UPDATE\n\nMake breakeven this trade ✅\nHope you are", expect: { kind: "update", symbol: "USDCAD", "update.type": "breakeven" } },
  { name: "Elite: Smashed tp-2 done", text: "Smashed tp-2 done", expect: { kind: "update", "update.type": "tp_hit", "update.tpIndexes": [2] } },
  { name: "Elite: Tp-1 smashed", text: "Tp-1 smashed", expect: { kind: "update", "update.type": "tp_hit", "update.tpIndexes": [1] } },
  { name: "Elite: chiudi parziale e stop a pareggio", text: "Close partial sl be", expect: { kind: "update", "update.type": "close", "update.partial": true, "update.alsoBreakeven": true } },
  { name: "Golden: prezzi con pips", text: "3895 120pips ✅\n3891 90pips ✅", expect: { kind: "update", "update.type": "progress", "update.prices": [{ price: 3895, pips: 120 }, { price: 3891, pips: 90 }] } },
  { name: "Golden: solo pips", text: "70pips ✅", expect: { kind: "update", "update.type": "progress", "update.pips": 70 } },
  { name: "Golden: se qualcuno e' ancora dentro", text: "If someone still holding:\n3895 250pips ✅\n3891 200pips ✅", expect: { kind: "update", "update.late": true, "update.prices": [{ price: 3895, pips: 250 }, { price: 3891, pips: 200 }] } },
  { name: "Stop colpito", text: "XAUUSD SELL stopped out", expect: { kind: "update", "update.type": "stop_hit" } },
  { name: "Commento: nessun segnale", text: "Buongiorno ragazzi, oggi giornata di news, attenzione alla volatilita'",
    expect: { kind: "comment" } },
  { name: "Link e saluti", text: "https://goldtraderdan.com", expect: { kind: "comment" } },
  { name: "Livelli incoerenti vengono segnalati", text: "Sell GOLD\nEntry: 3900\nSL: 3890\nTP: 3920/3940",
    expect: { kind: "signal", consistent: false } },
];

let ok = 0;
for (const c of cases) {
  const r = parseMessage(c.text) as unknown as Record<string, unknown>;
  try {
    for (const [k, v] of Object.entries(c.expect)) {
      const got = k.split(".").reduce<unknown>((o, p) => (o as Record<string, unknown> | null)?.[p], r);
      assert.deepEqual(got, v, `${k}: atteso ${JSON.stringify(v)}, letto ${JSON.stringify(got)}`);
    }
    ok++; console.log("OK  ", c.name);
  } catch (e) { console.log("FAIL", c.name, "->", (e as Error).message); }
}
console.log(`\n${ok}/${cases.length} messaggi letti correttamente`);
process.exit(ok === cases.length ? 0 : 1);

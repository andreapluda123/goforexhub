import type { SmcResult } from "./engine";
import type { Described } from "./describe";

const MODELS = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];

async function callGemini(prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");
  let lastErr: unknown;
  for (const model of MODELS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 700, temperature: 0.7, thinkingConfig: { thinkingBudget: 0 } },
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`${model} ${res.status}`);
      const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
      const text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("");
      if (text.trim()) return text.trim();
      throw new Error(`${model} empty`);
    } catch (e) {
      lastErr = e; // modello sovraccarico/quota/risposta vuota: provo il successivo
    }
  }
  throw lastErr;
}

// Sceneggiatura di riferimento (voce della community): usata come esempio di tono/struttura per
// Gemini, MAI come fonte di numeri. Tenerla qui invece che nel prompt inline rende più facile
// aggiornarla in futuro se lo stile della community cambia.
const STYLE_EXAMPLE = `📊 ANALISI GIORNALIERA XAUUSD 🔥

Dopo il forte movimento ribassista, GOLD sta finalmente mostrando una prima reazione dalla nostra zona chiave 4110–4100. 🎯

Adesso non dobbiamo anticipare nulla: sarà proprio la tenuta o la rottura di quest'area a indicarci il prossimo scenario.

🟢 SCENARIO RIALZISTA — TENUTA 4110–4100
Se XAUUSD riesce a difendere la zona 4110–4100 e mostra una conferma rialzista, il primo recupero che voglio monitorare è verso 4160–4170 → 4200.

🔴 SCENARIO RIBASSISTA — BREAK DI 4100
Se invece GOLD perde 4100 con decisione, il prossimo supporto da monitorare diventa 4077–4065.

🥇 Dopo un movimento così aggressivo, niente FOMO e niente rincorse. Zona → Reazione → Conferma → Esecuzione. 🎯`;

function factSheet(r: SmcResult, d: Described): string {
  const lq = r.liquidity;
  const lines = [
    `Direzione del bias: ${r.dir === "long" ? "rialzista (long)" : "ribassista (short)"}`,
    `Prezzo attuale: ${r.price.toFixed(2)}`,
    `Solidità del setup: ${d.quality} (${r.score}/6 controlli)`,
    lq.pdh ? `Massimo di ieri (PDH, livello di liquidità/resistenza): ${lq.pdh.toFixed(2)}` : "",
    lq.pdl ? `Minimo di ieri (PDL, livello di liquidità/supporto): ${lq.pdl.toFixed(2)}` : "",
    lq.asiaH && lq.asiaL ? `Range asiatico: ${lq.asiaL.toFixed(2)}–${lq.asiaH.toFixed(2)}` : "",
    `Zona operativa (area d'interesse, ${r.zone.kind}): ${r.zone.lo.toFixed(2)}–${r.zone.hi.toFixed(2)}`,
    `Tipo di ordine pianificato: ${r.plan.type === "market" ? "ingresso a mercato" : r.dir === "long" ? "Buy Limit" : "Sell Limit"}`,
    `Entry: ${r.plan.entry.toFixed(2)}`,
    `Stop loss: ${r.plan.sl.toFixed(2)}`,
    `Take profit: ${r.plan.tp.toFixed(2)} (rapporto 1:2)`,
    r.target ? `Prossima area di liquidità nella direzione del trade: ${r.target.label} a ${r.target.level.toFixed(2)}` : "",
    `Livello di invalidazione (oltre il quale l'idea è annullata): ${r.plan.invalidation.toFixed(2)}`,
    r.sweep ? `Sweep recente: liquidità presa ${r.sweep.side === "buy-side" ? "sopra" : "sotto"} ${r.sweep.level.toFixed(2)}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

function buildPrompt(r: SmcResult, d: Described): string {
  return `Sei un trader discrezionale che ogni mattina scrive l'analisi giornaliera su XAUUSD (oro) per la sua community VIP su Telegram, in italiano.

STILE DI RIFERIMENTO (imita tono, struttura a scenari ed emoji, MA NON copiare i numeri, sono di un altro giorno):
"""
${STYLE_EXAMPLE}
"""

FATTI VERI DI OGGI (unica fonte di numeri: non inventare NESSUN livello che non sia qui elencato o derivabile da qui):
"""
${factSheet(r, d)}
"""

Scrivi il post di oggi. Regole:
- Italiano naturale, da trader esperto che argomenta perché guarda quei livelli, non un elenco freddo.
- Usa la struttura "scenario rialzista" / "scenario ribassista" con la logica: uno scenario è la conferma del bias (tenuta della zona operativa verso entry/target/take profit), l'altro è l'invalidazione (rottura verso lo stop loss/il livello di liquidità opposto).
- Massimo 800 caratteri totali, spazi inclusi (regola rigida, non sforare). Vai dritto al punto, frasi brevi.
- Emoji con moderazione, nello stile dell'esempio (📊🎯🟢🔴🥇), non esagerare.
- NON iniziare con un saluto (niente "Buongiorno", "Ciao", ecc.): parti direttamente con l'intestazione dell'analisi.
- Nessun hashtag, nessun link, nessuna firma finale.
- Non usare formattazione Markdown (niente **, niente #): solo testo semplice con emoji e a capo.
- Non menzionare "SMC", "Smart Money Concepts", "order block", "FVG" o altro gergo tecnico: traduci tutto in linguaggio naturale da trading discrezionale (es. "zona chiave", "area di domanda/offerta", "liquidità").
- Non scrivere disclaimer o avvertenze: le aggiungo io dopo.

Scrivi solo il testo del post, senza introduzioni tue.`;
}

// Trasforma i dati deterministici dell'analisi in un post naturale, in stile "trader discrezionale",
// via Gemini. Se la generazione fallisce (quota, timeout, chiave assente), il chiamante deve avere
// un fallback: qui si propaga l'errore.
export async function generateNarrative(r: SmcResult, d: Described): Promise<string> {
  const text = await callGemini(buildPrompt(r, d));
  // Taglio di sicurezza: anche se il modello sfora il limite richiesto, il caption di Telegram
  // ha un tetto fisso di 1024 caratteri (qui si lascia margine per il disclaimer aggiunto dopo).
  // Si taglia all'ultima frase/paragrafo completo prima del limite, non a metà parola.
  if (text.length <= 900) return text;
  const cut = text.slice(0, 900);
  const lastBoundary = Math.max(cut.lastIndexOf("\n"), cut.lastIndexOf(". "));
  return (lastBoundary > 400 ? cut.slice(0, lastBoundary + 1) : cut).trim();
}

import type { SmcResult } from "./engine";
import type { Described } from "./describe";
import { SYMBOLS, type SmcSymbol } from "./symbols";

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

export type AnalysisKind = "daily" | "weekly" | "monthly";

// Cosa cambia nel testo tra le tre analisi: l'orizzonte dei scenari, il grafico di riferimento e come si
// chiamano i livelli "precedenti" (con candele giornaliere il PDH/PDL e' il giorno prima, con quelle
// settimanali e' la settimana prima).
const KIND: Record<AnalysisKind, { header: string; // senza simbolo: lo aggiunge headerFor()
   role: string; horizon: string; chart: string; prev: string }> = {
  daily: { header: "ANALISI GIORNALIERA", role: "ogni mattina scrive l'analisi giornaliera", horizon: "di oggi", chart: "grafico H4", prev: "di ieri" },
  weekly: { header: "ANALISI SETTIMANALE", role: "ogni lunedi' mattina scrive l'analisi settimanale", horizon: "della settimana che inizia", chart: "grafico giornaliero", prev: "del giorno precedente" },
  monthly: { header: "ANALISI MENSILE", role: "il primo giorno di borsa del mese scrive l'analisi mensile", horizon: "del mese che inizia", chart: "grafico settimanale", prev: "della settimana precedente" },
};

// Sceneggiatura di riferimento (voce della community): usata come esempio di tono/struttura per
// Gemini, MAI come fonte di numeri. Tenerla qui invece che nel prompt inline rende più facile
// aggiornarla in futuro se lo stile della community cambia.
const headerFor = (kind: AnalysisKind, sym: SmcSymbol) => `📊 ${KIND[kind].header} ${sym.name} 🔥`;

const STYLE_EXAMPLE = `📊 ANALISI GIORNALIERA XAUUSD 🔥

Dopo il forte movimento ribassista, GOLD sta finalmente mostrando una prima reazione dalla nostra zona chiave 4110–4100. 🎯

Adesso non dobbiamo anticipare nulla: sarà proprio la tenuta o la rottura di quest'area a indicarci il prossimo scenario.

🟢 SCENARIO RIALZISTA — TENUTA 4110–4100
Se XAUUSD riesce a difendere la zona 4110–4100 e mostra una conferma rialzista, il primo recupero che voglio monitorare è verso 4160–4170 → 4200.

🔴 SCENARIO RIBASSISTA — BREAK DI 4100
Se invece GOLD perde 4100 con decisione, il prossimo supporto da monitorare diventa 4077–4065.

🥇 Dopo un movimento così aggressivo, niente FOMO e niente rincorse. Zona → Reazione → Conferma → Esecuzione. 🎯`;

function factSheet(r: SmcResult, d: Described, kind: AnalysisKind, sym: SmcSymbol): string {
  const dp = sym.decimals;
  const lq = r.liquidity;
  const prev = KIND[kind].prev;
  const lines = [
    `Direzione del bias: ${r.dir === "long" ? "rialzista (long)" : "ribassista (short)"}`,
    `Prezzo attuale: ${r.price.toFixed(dp)}`,
    `Solidità del setup: ${d.quality} (${r.score}/6 controlli)`,
    lq.pdh ? `Massimo ${prev} (livello di liquidità/resistenza): ${lq.pdh.toFixed(dp)}` : "",
    lq.pdl ? `Minimo ${prev} (livello di liquidità/supporto): ${lq.pdl.toFixed(dp)}` : "",
    lq.asiaH && lq.asiaL ? `Range asiatico: ${lq.asiaL.toFixed(dp)}–${lq.asiaH.toFixed(dp)}` : "",
    `Zona operativa (area d'interesse, ${r.zone.kind}): ${r.zone.lo.toFixed(dp)}–${r.zone.hi.toFixed(dp)}`,
    `Tipo di ordine pianificato: ${r.plan.type === "market" ? "ingresso a mercato" : r.dir === "long" ? "Buy Limit" : "Sell Limit"}`,
    `Entry: ${r.plan.entry.toFixed(dp)}`,
    `Stop loss: ${r.plan.sl.toFixed(dp)}`,
    `Take profit: ${r.plan.tp.toFixed(dp)} (rapporto 1:2)`,
    r.target ? `Prossima area di liquidità nella direzione del trade: ${r.target.label} a ${r.target.level.toFixed(dp)}` : "",
    `Livello di invalidazione (oltre il quale l'idea è annullata): ${r.plan.invalidation.toFixed(dp)}`,
    r.volumeProfile ? `Punto di controllo del volume (POC, livello più scambiato${r.volumeProfile.source === "time" ? ", calcolato sul tempo di permanenza" : ""}): ${r.volumeProfile.poc.toFixed(dp)}; area di valore ${r.volumeProfile.val.toFixed(dp)}–${r.volumeProfile.vah.toFixed(dp)}` : "",
    r.sweep ? `Sweep recente: liquidità presa ${r.sweep.side === "buy-side" ? "sopra" : "sotto"} ${r.sweep.level.toFixed(dp)}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

function buildPrompt(r: SmcResult, d: Described, kind: AnalysisKind, sym: SmcSymbol, maxChars: number): string {
  const k = KIND[kind];
  return `Sei un trader discrezionale che ${k.role} su ${sym.name} (${sym.desc}) per la sua community VIP su Telegram, in italiano. Guardi il ${k.chart}.

STILE DI RIFERIMENTO (imita tono, struttura a scenari ed emoji, MA NON copiare i numeri, sono di un altro giorno):
"""
${STYLE_EXAMPLE}
"""

FATTI VERI DI OGGI (unica fonte di numeri: non inventare NESSUN livello che non sia qui elencato o derivabile da qui):
"""
${factSheet(r, d, kind, sym)}
"""

Scrivi il post di oggi. Regole:
- Apri con questa intestazione esatta, sulla prima riga: ${headerFor(kind, sym)}
- L'esempio di stile parla di oro (XAUUSD/GOLD): tu scrivi su ${sym.name}, chiamando l'asset "${sym.asset}" nel testo. I livelli dell'esempio sono solo di un altro mercato e giorno.
- Gli scenari e i livelli sono per l'orizzonte ${k.horizon}: ragiona e scrivi su quell'orizzonte, non su un'unica seduta.
- Italiano naturale, da trader esperto che argomenta perché guarda quei livelli, non un elenco freddo.
- Usa la struttura "scenario rialzista" / "scenario ribassista" con la logica: uno scenario è la conferma del bias (tenuta della zona operativa verso entry/target/take profit), l'altro è l'invalidazione (rottura verso lo stop loss/il livello di liquidità opposto).
- Massimo ${maxChars} caratteri totali, spazi inclusi (regola rigida, non sforare). Vai dritto al punto, frasi brevi.
- Emoji con moderazione, nello stile dell'esempio (📊🎯🟢🔴🥇), non esagerare.
- NON iniziare con un saluto (niente "Buongiorno", "Ciao", ecc.): parti direttamente con l'intestazione dell'analisi.
- Nessun hashtag, nessun link, nessuna firma finale.
- Non usare formattazione Markdown (niente **, niente #): solo testo semplice con emoji e a capo.
- Non menzionare "SMC", "Smart Money Concepts", "order block", "FVG" o altro gergo tecnico: traduci tutto in linguaggio naturale da trading discrezionale (es. "zona chiave", "area di domanda/offerta", "liquidità").
- Non scrivere disclaimer o avvertenze, né elenchi di confluenze o "perché qui": le aggiungo io dopo, in un blocco a parte. Puoi citare il livello più scambiato (POC) in linguaggio naturale se è utile.

Scrivi solo il testo del post, senza introduzioni tue.`;
}

// Trasforma i dati deterministici dell'analisi in un post naturale, in stile "trader discrezionale",
// via Gemini. Se la generazione fallisce (quota, timeout, chiave assente), il chiamante deve avere
// un fallback: qui si propaga l'errore.
export async function generateNarrative(r: SmcResult, d: Described, kind: AnalysisKind = "daily", sym: SmcSymbol = SYMBOLS.XAUUSD, maxChars = 800): Promise<string> {
  const text = await callGemini(buildPrompt(r, d, kind, sym, maxChars));
  // Taglio di sicurezza: anche se il modello sfora il limite richiesto, il caption di Telegram
  // ha un tetto fisso di 1024 caratteri (qui si lascia margine per il disclaimer aggiunto dopo).
  // Si taglia all'ultima frase/paragrafo completo prima del limite, non a metà parola.
  const limit = maxChars + 60;
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const lastBoundary = Math.max(cut.lastIndexOf("\n"), cut.lastIndexOf(". "));
  return (lastBoundary > limit / 2 ? cut.slice(0, lastBoundary + 1) : cut).trim();
}

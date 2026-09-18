// Moderazione automatica dei contenuti pubblicati dagli utenti nella Community.
// Blocca il contenuto PRIMA che venga salvato (più efficace di una scansione periodica:
// spam e contenuti offensivi non arrivano mai a essere visibili).

export async function moderateContent(text: string): Promise<{ allowed: boolean; reason?: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { allowed: true };

  const prompt = `Sei un moderatore automatico per il forum di un sito di trading forex. Analizza questo testo pubblicato da un utente e decidi se è accettabile.

BLOCCA solo se il testo contiene:
- Spam o pubblicità non richiesta di servizi esterni non correlati al trading (es. link a schemi piramidali, vendita di follower, prodotti non finanziari)
- Contenuti osceni, sessualmente espliciti, violenti o discorsi d'odio
- Insulti gravi o molestie verso persone specifiche
- Link a siti di phishing/malware evidenti

CONSENTI sempre, anche se il tono è informale o critico:
- Normali discussioni di trading, analisi, opinioni di mercato, anche negative o pessimiste
- Critiche a broker, strategie o altri utenti, purché non siano insulti gravi
- Menzioni di broker, segnali o canali Telegram (è normale in questo contesto)

Rispondi SOLO con un oggetto JSON, senza markdown, in questo formato esatto:
{"allowed": true} oppure {"allowed": false, "reason": "breve motivo in italiano"}

Testo da analizzare:
"""${text.slice(0, 4000)}"""`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 150, temperature: 0, responseMimeType: "application/json" },
      }),
    });

    if (!res.ok) return { allowed: true }; // non bloccare mai per un errore del moderatore

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const parsed = JSON.parse(raw);

    if (parsed.allowed === false) {
      return { allowed: false, reason: parsed.reason || "Contenuto non conforme alle linee guida della community." };
    }
    return { allowed: true };
  } catch (err) {
    console.error("moderateContent error:", err);
    return { allowed: true };
  }
}

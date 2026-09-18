// Moderazione automatica dei contenuti pubblicati dagli utenti nella Community.
// Blocca il contenuto PRIMA che venga salvato (più efficace di una scansione periodica:
// spam e contenuti offensivi non arrivano mai a essere visibili).

export async function moderateContent(
  text: string,
  locale: "it" | "en" = "it"
): Promise<{ allowed: boolean; reason?: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { allowed: true };

  const prompt =
    locale === "en"
      ? `You are an automatic moderator for a forex trading forum. Analyze this user-submitted text and decide if it's acceptable.

BLOCK only if the text contains:
- Spam or unsolicited advertising for services unrelated to trading (e.g. links to pyramid schemes, follower selling, non-financial products)
- Obscene, sexually explicit, violent content or hate speech
- Serious insults or harassment toward specific people
- Links to obvious phishing/malware sites

ALWAYS ALLOW, even if the tone is informal or critical:
- Normal trading discussion, analysis, market opinions, even negative or pessimistic ones
- Criticism of brokers, strategies or other users, as long as it's not a serious insult
- Mentions of brokers, signals or Telegram channels (normal in this context)

Respond ONLY with a JSON object, no markdown, in this exact format:
{"allowed": true} or {"allowed": false, "reason": "short reason in English"}

Text to analyze:
"""${text.slice(0, 4000)}"""`
      : `Sei un moderatore automatico per il forum di un sito di trading forex. Analizza questo testo pubblicato da un utente e decidi se è accettabile.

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
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: 150,
          temperature: 0,
          responseMimeType: "application/json",
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });

    if (!res.ok) return { allowed: true }; // non bloccare mai per un errore del moderatore

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const parsed = JSON.parse(raw);

    if (parsed.allowed === false) {
      const fallbackReason =
        locale === "en" ? "Content does not comply with community guidelines." : "Contenuto non conforme alle linee guida della community.";
      return { allowed: false, reason: parsed.reason || fallbackReason };
    }
    return { allowed: true };
  } catch (err) {
    console.error("moderateContent error:", err);
    return { allowed: true };
  }
}

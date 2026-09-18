import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Sei "Hub", l'assistente AI di GoForexHub, un sito di trading forex.
Rispondi in italiano, in modo chiaro, sintetico e utile.
Puoi: spiegare eventi del calendario economico, riassumere il sentiment di una discussione, spiegare concetti di trading e analisi tecnica.
Non fornisci mai consulenza finanziaria personalizzata né garanzie di profitto: ricorda sempre che il trading comporta rischi e che l'utente deve fare le proprie valutazioni.
Se ti chiedono di un broker, suggerisci di consultare la pagina "Il nostro Broker Partner" del sito. Se ti chiedono segnali di trading, suggerisci la sala segnali gratuita su Telegram del sito.`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        reply:
          "L'assistente AI non è ancora configurato. Aggiungi una chiave GEMINI_API_KEY gratuita (da https://aistudio.google.com/app/apikey) nel file .env.local per attivarlo.",
        live: false,
      },
      { status: 200 }
    );
  }

  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Messaggio mancante" }, { status: 400 });
    }

    const contents = [
      ...(Array.isArray(history) ? history : []).map((h: { role: string; text: string }) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { maxOutputTokens: 500, temperature: 0.6 },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini error:", errText);
      return NextResponse.json(
        { reply: "L'assistente AI non è al momento disponibile. Riprova più tardi.", live: false },
        { status: 200 }
      );
    }

    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Non sono riuscito a generare una risposta, riprova a riformulare la domanda.";

    return NextResponse.json({ reply, live: true });
  } catch (err) {
    console.error("AI route error:", err);
    return NextResponse.json(
      { reply: "Si è verificato un errore con l'assistente AI.", live: false },
      { status: 200 }
    );
  }
}

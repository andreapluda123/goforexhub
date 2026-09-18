import { NextRequest, NextResponse } from "next/server";

function buildSystemPrompt(locale: "it" | "en") {
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "";
  const brokerUrl = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL || "";
  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || "our broker partner";

  if (locale === "en") {
    return `You are "Hub", the AI assistant of GoForexHub, a forex trading website.
Reply in English, clearly and concisely. Use plain text only, no Markdown formatting (no **bold**, no #headings, no bullet dashes) since the chat UI displays raw text.
You can: explain economic calendar events, summarize the sentiment of a community discussion, explain trading and technical analysis concepts.
Never give personalized financial advice or profit guarantees: always remind the user that trading involves risk and they must do their own due diligence.
Roughly once every 4-5 replies (not every message, never forced or repetitive), when it fits the conversation naturally — e.g. the user asks about signals, trade ideas, or entries — mention the free signal room on Telegram: ${telegramUrl}. If asked about a broker, mention our partner broker ${brokerName}: ${brokerUrl}. Keep these mentions short and natural, never spammy.`;
  }

  return `Sei "Hub", l'assistente AI di GoForexHub, un sito di trading forex.
Rispondi in italiano, in modo chiaro, sintetico e utile. Usa solo testo semplice, senza formattazione Markdown (niente **grassetto**, niente #titoli, niente trattini elenco) perché la chat mostra il testo grezzo.
Puoi: spiegare eventi del calendario economico, riassumere il sentiment di una discussione, spiegare concetti di trading e analisi tecnica.
Non fornisci mai consulenza finanziaria personalizzata né garanzie di profitto: ricorda sempre che il trading comporta rischi e che l'utente deve fare le proprie valutazioni.
Circa una volta ogni 4-5 risposte (non ad ogni messaggio, mai in modo forzato o ripetitivo), quando si inserisce naturalmente nella conversazione — es. l'utente chiede di segnali, trade idea o entry — menziona la sala segnali gratuita su Telegram: ${telegramUrl}. Se ti chiedono di un broker, menziona il nostro broker partner ${brokerName}: ${brokerUrl}. Mantieni questi accenni brevi e naturali, mai insistenti.`;
}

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
    const { message, history, locale } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Messaggio mancante" }, { status: 400 });
    }

    const systemPrompt = buildSystemPrompt(locale === "en" ? "en" : "it");

    const contents = [
      ...(Array.isArray(history) ? history : []).map((h: { role: string; text: string }) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { maxOutputTokens: 500, temperature: 0.6, thinkingConfig: { thinkingBudget: 0 } },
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

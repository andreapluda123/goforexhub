import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { getXauH4, marketClosed } from "@/lib/smc/data";
import { hasValidKey } from "@/lib/apiKeys";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

// Endpoint dati per uso esterno (bot, EA, automazioni), protetto da una chiave fissa
// (GOFOREXHUB_API_KEY) invece del login: niente sessione utente, niente limite di 2 usi gratuiti.
//   Authorization: Bearer <GOFOREXHUB_API_KEY>
export async function GET(req: NextRequest) {
  // Una chiave per progetto: GOFOREXHUB_API_KEY (canale inglese) e GOFOREXHUB_API_KEY_IT (canale italiano).
  if (!hasValidKey(req, ["GOFOREXHUB_API_KEY", "GOFOREXHUB_API_KEY_IT"])) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  if (marketClosed()) return NextResponse.json({ closed: true }, { headers: NO_STORE });

  const candles = await getXauH4();
  if (!candles) return NextResponse.json({ unavailable: true }, { headers: NO_STORE });
  const last = candles[candles.length - 1];
  if (Date.now() - last.t > 8 * 3600 * 1000) return NextResponse.json({ unavailable: true }, { headers: NO_STORE }); // dati non aggiornati

  const result = analyze(candles, "H4");
  if ("error" in result) {
    // Idea già scattata/risolta nelle ore precedenti: non è un errore, semplicemente non c'è
    // ancora un ingresso fresco da proporre (stessa distinzione usata da /api/smc-signal).
    if (result.error === "no fresh setup") return NextResponse.json({ noSetup: true }, { headers: NO_STORE });
    return NextResponse.json({ unavailable: true }, { headers: NO_STORE });
  }
  if (result.atr < 2) return NextResponse.json({ closed: true }, { headers: NO_STORE }); // volatilità anomala (festività, dati piatti)

  return NextResponse.json({ result, generatedAt: new Date().toISOString() }, { headers: NO_STORE });
}

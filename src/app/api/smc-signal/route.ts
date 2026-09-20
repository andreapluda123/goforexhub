import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { analyze } from "@/lib/smc/engine";
import { describe } from "@/lib/smc/describe";
import { getXauH1, marketClosed } from "@/lib/smc/data";
import { isLocale } from "@/i18n/config";

export const dynamic = "force-dynamic";

const MAX_USES = 2;
const COOKIE = "smc_uses";
const NO_STORE = { "Cache-Control": "no-store" };

function sign(n: number) {
  const secret = process.env.CRON_SECRET || "dev-secret";
  return createHmac("sha256", secret).update(`smc:${n}`).digest("hex").slice(0, 24);
}

// Il contatore vive in un cookie firmato (non falsificabile a mano, ma azzerabile cancellando i cookie).
function readUses(req: NextRequest): number {
  const raw = req.cookies.get(COOKIE)?.value;
  if (!raw) return 0;
  const [n, sig] = raw.split(".");
  const num = parseInt(n, 10);
  if (!Number.isInteger(num) || num < 0 || !sig) return 0;
  const expected = sign(num);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return MAX_USES; // cookie manomesso
  return num;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const rawLocale = sp.get("locale") ?? "";
  const locale = isLocale(rawLocale) ? rawLocale : "it";
  const used = readUses(req);
  const status = { remaining: Math.max(0, MAX_USES - used), max: MAX_USES };

  if (sp.get("status") === "1") return NextResponse.json(status, { headers: NO_STORE });
  if (used >= MAX_USES) return NextResponse.json({ ...status, exhausted: true }, { headers: NO_STORE });
  const testMode = process.env.SMC_TEST === "1"; // solo per prove in locale
  if (!testMode && marketClosed()) return NextResponse.json({ ...status, closed: true }, { headers: NO_STORE });

  let candles = await getXauH1();
  if (candles && testMode && process.env.SMC_ASOF) {
    const asof = Date.parse(process.env.SMC_ASOF);
    candles = candles.filter((c) => c.t <= asof); // solo per prove in locale: simula un istante passato
  }
  if (!candles) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE });
  const last = candles[candles.length - 1];
  if (!testMode && Date.now() - last.t > 4 * 3600 * 1000) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE }); // dati non aggiornati: non si consuma l'analisi

  const result = analyze(candles);
  if ("error" in result) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE });
  // Volatilità anomala (festività, dati piatti): l'analisi non sarebbe significativa e non consuma un uso.
  if (result.atr < 2) return NextResponse.json({ ...status, closed: true }, { headers: NO_STORE });

  const next = used + 1;
  const res = NextResponse.json(
    { remaining: MAX_USES - next, max: MAX_USES, result, text: describe(result, locale), generatedAt: new Date().toISOString() },
    { headers: NO_STORE }
  );
  res.cookies.set(COOKIE, `${next}.${sign(next)}`, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 * 365 });
  return res;
}

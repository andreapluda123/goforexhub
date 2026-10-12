import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/smc/engine";
import { describe } from "@/lib/smc/describe";
import { volumeProfile } from "@/lib/smc/volumeProfile";
import { getCandles } from "@/lib/smc/data";
import { SYMBOLS, isClosed, parseSymbol } from "@/lib/smc/symbols";
import { isLocale } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/public";
import { isVerified } from "@/lib/verified";

export const dynamic = "force-dynamic";

const MAX_USES = 2;
const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const rawLocale = sp.get("locale") ?? "";
  const locale = isLocale(rawLocale) ? rawLocale : "it";
  const sym = parseSymbol(sp.get("symbol")) ?? SYMBOLS.XAUUSD;

  // Serve l'accesso: il contatore è salvato sul profilo dell'utente (app_metadata, scrivibile solo dal server),
  // quindi vale su qualsiasi dispositivo. Il founder (VERIFIED_USER_IDS) ha analisi illimitate.
  const supabase = await createClient();
  const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const user = data?.user ?? null;
  if (!user) return NextResponse.json({ loginRequired: true, remaining: 0, max: MAX_USES }, { headers: NO_STORE });

  const unlimited = isVerified(user.id);
  const used = Number((user.app_metadata as { smc_uses?: number } | undefined)?.smc_uses ?? 0) || 0;
  const status = unlimited ? { remaining: null, max: null, unlimited: true } : { remaining: Math.max(0, MAX_USES - used), max: MAX_USES };

  if (sp.get("status") === "1") return NextResponse.json(status, { headers: NO_STORE });
  if (!unlimited && used >= MAX_USES) return NextResponse.json({ ...status, exhausted: true }, { headers: NO_STORE });

  const testMode = process.env.SMC_TEST === "1"; // solo per prove in locale
  if (!testMode && isClosed(sym)) return NextResponse.json({ ...status, closed: true }, { headers: NO_STORE });

  let candles = await getCandles(sym.id, "4h");
  if (candles && testMode && process.env.SMC_ASOF) {
    const asof = Date.parse(process.env.SMC_ASOF);
    candles = candles.filter((c) => c.t <= asof);
  }
  if (!candles) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE });
  const last = candles[candles.length - 1];
  if (!testMode && Date.now() - last.t > 8 * 3600 * 1000) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE }); // dati non aggiornati: non si consuma l'analisi

  const result = analyze(candles, "H4"); // stesso timeframe dei segnali su Telegram
  if ("error" in result) {
    // L'ultima idea valida era già scattata (vinta, persa o ancora in corso) nelle ore precedenti:
    // non è un errore, semplicemente non c'è ancora un ingresso fresco da proporre.
    if (result.error === "no fresh setup") return NextResponse.json({ ...status, noSetup: true }, { headers: NO_STORE });
    return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE });
  }
  // Volatilità anomala (festività, dati piatti): non significativa, non consuma un uso.
  if (result.atr < sym.minAtr) return NextResponse.json({ ...status, closed: true }, { headers: NO_STORE });

  result.volumeProfile = await volumeProfile(sym, "daily", candles, result.atr).catch(() => null);

  let remaining: number | null = null;
  if (!unlimited) {
    const admin = createAdminClient();
    if (!admin) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE });
    const { error } = await admin.auth.admin.updateUserById(user.id, { app_metadata: { ...(user.app_metadata ?? {}), smc_uses: used + 1 } });
    if (error) return NextResponse.json({ ...status, unavailable: true }, { headers: NO_STORE }); // se non si riesce a contare, non si eroga
    remaining = MAX_USES - (used + 1);
  }

  return NextResponse.json(
    { remaining, max: unlimited ? null : MAX_USES, unlimited, result, symbol: sym.id, text: describe(result, locale, "H4", sym), generatedAt: new Date().toISOString() },
    { headers: NO_STORE }
  );
}

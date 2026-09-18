import { NextRequest, NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const rawNext = searchParams.get("next") ?? "";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : `/${DEFAULT_LOCALE}/community`;
  const nextLocale = next.split("/")[1];
  const locale = isLocale(nextLocale) ? nextLocale : DEFAULT_LOCALE;

  const supabase = await createClient();

  if (supabase) {
    // Flusso token_hash: funziona anche se il link viene aperto in un browser
    // diverso da quello in cui è stato richiesto l'accesso.
    if (tokenHash && type) {
      const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
      if (!error) return NextResponse.redirect(`${origin}${next}`);
    }

    // Flusso PKCE (richiede lo stesso browser della richiesta).
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/${locale}/login?error=link`);
}

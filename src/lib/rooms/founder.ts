import { createClient } from "@/lib/supabase/server";

// Chi e' il fondatore: l'utente collegato (login con email) il cui indirizzo e' in FOUNDER_EMAILS (variabile d'ambiente,
// elenco separato da virgole). Se la variabile manca o l'utente non e' collegato, nessuno e' fondatore.
// Il controllo e' SEMPRE sul server: il browser non puo' dichiararsi fondatore.
export async function getFounderEmail(): Promise<string | null> {
  const allowed = (process.env.FOUNDER_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!allowed.length) return null;
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  const email = user?.email?.toLowerCase();
  if (!user || !email || !user.email_confirmed_at) return null;
  return allowed.includes(email) ? email : null;
}

export async function isFounder(): Promise<boolean> {
  return (await getFounderEmail()) !== null;
}

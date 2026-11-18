"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/public";
import { getFounderEmail } from "@/lib/rooms/founder";
import { LEVELS } from "@/lib/rooms/access";
import { ROOM_NAMES } from "@/lib/rooms/config";
import { notifyFounders, notifyUser } from "@/lib/rooms/push";
import { path } from "@/i18n/routes";

export type ActionResult = { ok?: string; error?: string };

// L'utente collegato chiede l'accesso indicando il numero del suo conto presso il broker partner.
export async function requestAccess(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const it = String(formData.get("locale") ?? "it") !== "en";
  const supabase = await createClient();
  const { data } = supabase ? await supabase.auth.getUser() : { data: null };
  const user = data?.user;
  if (!user) return { error: it ? "Devi accedere per inviare la richiesta." : "You need to log in to send the request." };
  const account = String(formData.get("account") ?? "").replace(/\s+/g, "");
  if (!/^\d{5,12}$/.test(account)) return { error: it ? "Il numero del conto Vantage è fatto di sole cifre (da 5 a 12)." : "A Vantage account number is digits only (5 to 12)." };
  if (formData.get("consent") !== "on") return { error: it ? "Per continuare accetta le condizioni di accesso." : "To continue, accept the access conditions." };
  const db = createAdminClient();
  if (!db) return { error: it ? "Servizio non disponibile, riprova tra poco." : "Service unavailable, please try again shortly." };

  const existing = await db.from("room_access").select("status").eq("user_id", user.id).maybeSingle();
  const st = (existing.data as { status: string } | null)?.status;
  if (st === "approved" || st === "warning") return { error: it ? "Hai già l'accesso attivo." : "Your access is already active." };

  const { error } = await db.from("room_access").upsert(
    { user_id: user.id, broker: "vantage", account_number: account, status: "pending", level: 0, consent_at: new Date().toISOString(), requested_at: new Date().toISOString(), reviewed_at: null, note: null, warning_since: null },
    { onConflict: "user_id" }
  );
  if (error) {
    if (/duplicate|unique/i.test(error.message)) return { error: it ? "Questo numero di conto risulta già collegato a un altro utente." : "That account number is already linked to another user." };
    console.error("requestAccess:", error.message);
    return { error: it ? "Non sono riuscito a salvare la richiesta, riprova." : "Couldn't save the request, please try again." };
  }
  revalidatePath("/", "layout");
  // avvisa il fondatore sul telefono: c'e' una richiesta da approvare
  try { await notifyFounders((loc) => ({ title: loc === "it" ? "Nuova richiesta di accesso" : "New access request", body: loc === "it" ? `Conto •••• ${account.slice(-4)} da verificare` : `Account •••• ${account.slice(-4)} to check`, url: `${path("profilo", loc)}/admin` }), "gfh-request"); } catch { /* la notifica e' un extra */ }
  return { ok: it ? "Richiesta inviata. Controlliamo il conto e ti apriamo l'accesso, di solito entro 24 ore." : "Request sent. We'll check the account and open your access, usually within 24 hours." };
}

const STATUS_BY_ACTION = { approve: "approved", reject: "rejected", warn: "warning", remove: "removed" } as const;

// Solo il fondatore: approva, rifiuta, avvisa o rimuove. Il livello segue il deposito visto sul portale partner.
export async function reviewAccess(formData: FormData): Promise<void> {
  if (!(await getFounderEmail())) return;
  const db = createAdminClient();
  if (!db) return;
  const userId = String(formData.get("userId") ?? "");
  const action = String(formData.get("action") ?? "") as keyof typeof STATUS_BY_ACTION;
  if (!/^[0-9a-f-]{36}$/i.test(userId) || !(action in STATUS_BY_ACTION)) return;

  const num = (k: string) => { const v = String(formData.get(k) ?? "").replace(",", ".").trim(); return v === "" || Number.isNaN(Number(v)) ? null : Number(v); };
  const deposit = num("deposit");
  const lots = num("lots");
  const picked = Number(formData.get("level") ?? 0);
  const byDeposit = deposit === null ? 0 : [...LEVELS].reverse().find((l) => deposit >= l.deposit)?.id ?? 0;
  const level = Number.isInteger(picked) && picked >= 1 && picked <= 3 ? picked : byDeposit;

  const now = new Date().toISOString();
  const patch: Record<string, unknown> = { status: STATUS_BY_ACTION[action], reviewed_at: now, checked_at: now };
  if (deposit !== null) patch.deposit_seen = deposit;
  if (lots !== null) patch.lots_window = lots;
  const note = String(formData.get("note") ?? "").trim().slice(0, 300);
  if (note) patch.note = note;
  if (action === "approve") { if (level < 1) return; patch.level = level; patch.warning_since = null; }
  if (action === "warn") patch.warning_since = now;
  if (action === "reject" || action === "remove") patch.level = 0;
  await db.from("room_access").update(patch).eq("user_id", userId);
  revalidatePath("/", "layout");
  // l'utente riceve la notifica dell'approvazione, come sul servizio di riferimento
  if (action === "approve") {
    const rooms = LEVELS[level as 1 | 2 | 3].rooms.map((r) => ROOM_NAMES[r].replace("ANDREA PLUDA ", ""));
    try { await notifyUser(userId, (loc) => ({ title: loc === "it" ? "Accesso approvato ✅" : "Access approved ✅", body: loc === "it" ? `Hai sbloccato: ${rooms.join(", ")}.` : `You've unlocked: ${rooms.join(", ")}.`, url: path("sale-segnali", loc) }), "gfh-approved"); } catch { /* la notifica e' un extra */ }
  }
}

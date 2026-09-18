"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { moderateContent } from "@/lib/moderation";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";

function localeFromForm(formData: FormData): string {
  const raw = String(formData.get("locale") ?? "");
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const locale = localeFromForm(formData);
  const supabase = await createClient();

  if (!supabase) {
    return { error: "Community non ancora configurata. Vedi SETUP.md per attivare Supabase." };
  }
  if (!email) {
    return { error: "Inserisci un'email valida." };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${siteUrl}/auth/callback?next=/${locale}/community` },
  });

  if (error) return { error: error.message };
  return { success: "Ti abbiamo inviato un link di accesso via email. Controlla la posta." };
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}

export async function createThread(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return { error: "Community non ancora configurata." };

  const locale = localeFromForm(formData);
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: "Devi accedere per pubblicare." };

  const category_slug = String(formData.get("category_slug") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const instrument = String(formData.get("instrument") ?? "").trim() || null;
  const bias = String(formData.get("bias") ?? "") || null;

  if (title.length < 5 || body.length < 10) {
    return { error: "Titolo o testo troppo corti." };
  }

  const moderation = await moderateContent(`${title}\n\n${body}`);
  if (!moderation.allowed) {
    return { error: `Pubblicazione bloccata dal moderatore automatico: ${moderation.reason}` };
  }

  const { data, error } = await supabase
    .from("threads")
    .insert({ category_slug, title, body, instrument, bias, author_id: userData.user.id })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath(`/${locale}/community/${category_slug}`);
  redirect(`/${locale}/community/${category_slug}/${data.id}`);
}

export async function createReply(threadId: string, categorySlug: string, formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return { error: "Community non ancora configurata." };

  const locale = localeFromForm(formData);
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: "Devi accedere per rispondere." };

  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 1) return { error: "Scrivi una risposta." };

  const moderation = await moderateContent(body);
  if (!moderation.allowed) {
    return { error: `Risposta bloccata dal moderatore automatico: ${moderation.reason}` };
  }

  const { error } = await supabase
    .from("replies")
    .insert({ thread_id: threadId, body, author_id: userData.user.id });

  if (error) return { error: error.message };

  revalidatePath(`/${locale}/community/${categorySlug}/${threadId}`);
  return { success: true };
}

export async function voteThread(threadId: string, categorySlug: string, value: 1 | -1, locale: string = DEFAULT_LOCALE) {
  const supabase = await createClient();
  if (!supabase) return { error: "Community non ancora configurata." };

  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: "Devi accedere per votare." };

  const { error } = await supabase
    .from("votes")
    .upsert({ user_id: userData.user.id, thread_id: threadId, value }, { onConflict: "user_id,thread_id" });

  if (error) return { error: error.message };

  const safeLocale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  revalidatePath(`/${safeLocale}/community/${categorySlug}`);
  revalidatePath(`/${safeLocale}/community/${categorySlug}/${threadId}`);
  return { success: true };
}

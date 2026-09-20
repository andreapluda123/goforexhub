"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { moderateContent } from "@/lib/moderation";
import { DEFAULT_LOCALE, isLocale, Locale } from "@/i18n/config";

const MESSAGES = {
  it: {
    notConfigured: "Community non ancora configurata. Vedi SETUP.md per attivare Supabase.",
    invalidEmail: "Inserisci un'email valida.",
    magicLinkSent: "Ti abbiamo inviato un link di accesso via email. Controlla la posta.",
    rateLimited: "Troppe richieste di accesso in poco tempo. Riprova tra qualche minuto.",
    codeInvalid: "Codice non valido o scaduto. Richiedine uno nuovo.",
    loginRequiredPost: "Devi accedere per pubblicare.",
    loginRequiredReply: "Devi accedere per rispondere.",
    loginRequiredVote: "Devi accedere per votare.",
    titleTooShort: "Titolo o testo troppo corti.",
    emptyReply: "Scrivi una risposta.",
    threadBlocked: (reason: string) => `Pubblicazione bloccata dal moderatore automatico: ${reason}`,
    replyBlocked: (reason: string) => `Risposta bloccata dal moderatore automatico: ${reason}`,
  },
  en: {
    notConfigured: "Community not configured yet. See SETUP.md to enable Supabase.",
    invalidEmail: "Enter a valid email address.",
    magicLinkSent: "We sent you a login link by email. Check your inbox.",
    rateLimited: "Too many login requests in a short time. Please try again in a few minutes.",
    codeInvalid: "Invalid or expired code. Request a new one.",
    loginRequiredPost: "You must be logged in to post.",
    loginRequiredReply: "You must be logged in to reply.",
    loginRequiredVote: "You must be logged in to vote.",
    titleTooShort: "Title or text is too short.",
    emptyReply: "Write a reply.",
    threadBlocked: (reason: string) => `Post blocked by the automatic moderator: ${reason}`,
    replyBlocked: (reason: string) => `Reply blocked by the automatic moderator: ${reason}`,
  },
} as const;

function localeFromForm(formData: FormData): Locale {
  const raw = String(formData.get("locale") ?? "");
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

// Percorso di ritorno dopo l'accesso: solo percorsi interni del sito.
function nextFromForm(formData: FormData, locale: Locale): string {
  const raw = String(formData.get("next") ?? "");
  return raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("://") ? raw : `/${locale}/community`;
}

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const locale = localeFromForm(formData);
  const t = MESSAGES[locale];
  const supabase = await createClient();

  if (!supabase) {
    return { error: t.notConfigured };
  }
  if (!email) {
    return { error: t.invalidEmail };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(nextFromForm(formData, locale))}` },
  });

  if (error) {
    return { error: /rate limit/i.test(error.message) ? t.rateLimited : error.message };
  }
  return { success: t.magicLinkSent };
}

export async function verifyCode(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const token = String(formData.get("code") ?? "").replace(/\s+/g, "");
  const locale = localeFromForm(formData);
  const t = MESSAGES[locale];
  const supabase = await createClient();

  if (!supabase) return { error: t.notConfigured };
  if (!email || !token) return { error: t.codeInvalid };

  const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  if (error) return { error: t.codeInvalid };

  redirect(nextFromForm(formData, locale));
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}

export async function createThread(formData: FormData) {
  const locale = localeFromForm(formData);
  const t = MESSAGES[locale];
  const supabase = await createClient();
  if (!supabase) return { error: t.notConfigured };

  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: t.loginRequiredPost };

  const category_slug = String(formData.get("category_slug") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const instrument = String(formData.get("instrument") ?? "").trim() || null;
  const bias = String(formData.get("bias") ?? "") || null;

  if (title.length < 5 || body.length < 10) {
    return { error: t.titleTooShort };
  }

  const moderation = await moderateContent(`${title}\n\n${body}`, locale);
  if (!moderation.allowed) {
    return { error: t.threadBlocked(moderation.reason ?? "") };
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
  const locale = localeFromForm(formData);
  const t = MESSAGES[locale];
  const supabase = await createClient();
  if (!supabase) return { error: t.notConfigured };

  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: t.loginRequiredReply };

  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 1) return { error: t.emptyReply };

  const moderation = await moderateContent(body, locale);
  if (!moderation.allowed) {
    return { error: t.replyBlocked(moderation.reason ?? "") };
  }

  const { error } = await supabase
    .from("replies")
    .insert({ thread_id: threadId, body, author_id: userData.user.id });

  if (error) return { error: error.message };

  revalidatePath(`/${locale}/community/${categorySlug}/${threadId}`);
  return { success: true };
}

export async function voteThread(threadId: string, categorySlug: string, value: 1 | -1, locale: string = DEFAULT_LOCALE) {
  const safeLocale: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = MESSAGES[safeLocale];
  const supabase = await createClient();
  if (!supabase) return { error: t.notConfigured };

  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return { error: t.loginRequiredVote };

  const { error } = await supabase
    .from("votes")
    .upsert({ user_id: userData.user.id, thread_id: threadId, value }, { onConflict: "user_id,thread_id" });

  if (error) return { error: error.message };

  revalidatePath(`/${safeLocale}/community/${categorySlug}`);
  revalidatePath(`/${safeLocale}/community/${categorySlug}/${threadId}`);
  return { success: true };
}

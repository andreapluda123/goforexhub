-- ============================================================
-- GoForexHub — Acquisti prodotti digitali (Stripe)
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- Registro degli acquisti, scritto solo dal webhook Stripe (service role).
-- Nessuna policy di select pubblica: dati sensibili (email, importo), leggibili
-- solo dal server (admin client, bypassa RLS) — non servono al browser.
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  product text not null,
  stripe_session_id text not null unique,
  email text,
  amount_cents integer not null,
  currency text not null,
  -- Prova che il cliente ha acconsentito espressamente all'esecuzione immediata prima di pagare,
  -- richiesto per escludere il diritto di recesso di 14 giorni sui contenuti digitali (art. 59 Codice del Consumo).
  refund_consent boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.purchases enable row level security;

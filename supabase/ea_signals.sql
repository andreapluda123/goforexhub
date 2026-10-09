-- ============================================================
-- GoForexHub — Setup pubblicati su Telegram da un EA (solo XAUUSD) e loro esito
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- (si puo' rieseguire senza problemi)
-- ============================================================

create table if not exists public.ea_signals (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique, -- identificativo scelto dall'EA (id della posizione): rende l'invio idempotente
  symbol text not null default 'XAUUSD',
  side text not null check (side in ('buy', 'sell')),
  entry double precision not null,
  sl double precision not null,
  tp double precision not null,
  status text not null default 'open' check (status in ('open', 'tp', 'sl', 'closed')),
  published boolean not null default false, -- true = il messaggio e' arrivato su Telegram
  opened_at timestamptz not null default now(),
  closed_at timestamptz,
  exit_price double precision,
  result_r double precision, -- risultato in multipli del rischio (tp = +RR, sl = -1)
  result_pips double precision -- 1 pip = 0,10 $ sull'oro
);

create index if not exists ea_signals_opened_idx on public.ea_signals (opened_at desc);

alter table public.ea_signals enable row level security;

-- Scritta e letta solo dal server (service role). Nessuna policy pubblica: la pagina del sito la legge lato server.

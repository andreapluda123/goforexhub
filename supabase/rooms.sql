-- ============================================================
-- GoForexHub — Sale segnali: messaggi ricevuti dai canali, segnali e aggiornamenti
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- (si puo' rieseguire senza problemi)
-- Le tabelle NON sono leggibili dal pubblico: ci accede solo il server del sito (chiave di servizio).
-- ============================================================

-- Ogni messaggio ricevuto dallo script sul VPS (gia' ripulito: solo testo, senza link ne' pubblicita').
create table if not exists public.room_messages (
  id bigint generated always as identity primary key,
  dest_message_id bigint not null unique,      -- ID del messaggio nel canale VIP: e' lo spazio di ID usato dalle risposte
  source_title text not null,                  -- nome del canale sorgente (resta interno, non si mostra mai agli utenti)
  source_message_id bigint,
  reply_to_dest_id bigint,                     -- se e' una risposta: ID (nel canale VIP) del messaggio a cui risponde
  posted_at timestamptz not null,
  text text not null,
  kind text not null check (kind in ('signal', 'lead', 'update', 'comment')),
  room text check (room in ('forex', 'smc', 'levels')),
  parsed jsonb,                                -- esito della lettura del testo
  is_test boolean not null default false,      -- messaggi di prova: mai mostrati agli utenti
  created_at timestamptz not null default now(),
  edited_at timestamptz
);
create index if not exists room_messages_posted_idx on public.room_messages (posted_at desc);
create index if not exists room_messages_kind_idx on public.room_messages (kind, source_title, posted_at desc);

-- Un segnale completo (strumento, direzione, entry, stop, take profit).
create table if not exists public.room_signals (
  id bigint generated always as identity primary key,
  message_id bigint not null unique references public.room_messages (id) on delete cascade,
  lead_message_id bigint references public.room_messages (id) on delete set null, -- l'avviso primario che l'ha preceduto
  room text not null check (room in ('forex', 'smc', 'levels')),
  symbol text,
  side text not null check (side in ('buy', 'sell')),
  order_type text not null default 'unspecified',
  entry_low double precision,
  entry_high double precision,
  stop_loss double precision,
  take_profits double precision[] not null default '{}',
  tags text[] not null default '{}',
  declared_rr text,
  consistent boolean,
  status text not null default 'open' check (status in ('open', 'tp', 'breakeven', 'closed', 'target', 'stopped')),
  tp_reached int not null default 0,           -- quanti take profit risultano presi
  opened_at timestamptz not null,
  last_update_at timestamptz,
  is_test boolean not null default false
);
create index if not exists room_signals_room_idx on public.room_signals (room, opened_at desc);

-- Un aggiornamento di un segnale (TP preso, stop a pareggio, chiusura, stop colpito).
create table if not exists public.room_updates (
  id bigint generated always as identity primary key,
  message_id bigint not null unique references public.room_messages (id) on delete cascade,
  signal_id bigint references public.room_signals (id) on delete cascade, -- null se non si e' riusciti a collegarlo
  update_type text not null check (update_type in ('tp_hit', 'final_target', 'breakeven', 'close', 'stop_hit', 'progress')),
  tp_indexes int[] not null default '{}',
  pips double precision,                       -- pips dichiarati dal trader (non verificati)
  prices jsonb,
  partial boolean not null default false,
  manual boolean not null default false,
  at_entry boolean not null default false,
  also_breakeven boolean not null default false,
  late boolean not null default false,
  created_at timestamptz not null default now(),
  is_test boolean not null default false
);
create index if not exists room_updates_signal_idx on public.room_updates (signal_id, created_at);

alter table public.room_messages enable row level security;
alter table public.room_signals enable row level security;
alter table public.room_updates enable row level security;
-- nessuna policy: accesso solo con la chiave di servizio, dal server.

-- ============================================================
-- Accesso alle sale: una richiesta per utente (numero del conto presso il broker partner), approvata dal fondatore.
-- ============================================================
create table if not exists public.room_access (
  user_id uuid primary key references auth.users (id) on delete cascade,
  broker text not null default 'vantage',
  account_number text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'warning', 'removed', 'rejected')),
  level int not null default 0 check (level between 0 and 3),
  consent_at timestamptz,                        -- quando ha accettato le condizioni di accesso
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  note text,
  deposit_seen numeric,                          -- depositi netti visti dal portale partner (inseriti a mano dal fondatore)
  lots_window numeric,                           -- lotti operati nella finestra di controllo
  checked_at timestamptz,
  warning_since timestamptz,
  unique (broker, account_number)
);
create index if not exists room_access_status_idx on public.room_access (status, requested_at desc);
alter table public.room_access enable row level security;
-- nessuna policy: accesso solo con la chiave di servizio, dal server.

-- ============================================================
-- Notifiche push: un'iscrizione per dispositivo (browser o app installata sulla Home).
-- ============================================================
create table if not exists public.push_subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  locale text not null default 'it',
  is_founder boolean not null default false,
  created_at timestamptz not null default now(),
  last_ok_at timestamptz
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;
-- nessuna policy: accesso solo con la chiave di servizio, dal server.

-- ============================================================
-- Correzioni del 2026-11-16: "BE hit" (stop a pareggio colpito) ha un tipo suo; gli indici non stanno nelle sale dell'oro.
-- ============================================================
alter table public.room_updates drop constraint if exists room_updates_update_type_check;
alter table public.room_updates add constraint room_updates_update_type_check
  check (update_type in ('tp_hit', 'final_target', 'breakeven', 'be_hit', 'close', 'stop_hit', 'progress'));

-- pulizia dei messaggi gia' arrivati su strumenti diversi dall'oro nelle sale Smart Money / Levels
update public.room_messages set room = null where id in (
  select message_id from public.room_updates where signal_id in (select id from public.room_signals where symbol is not null and symbol <> 'XAUUSD' and room in ('smc', 'levels')));
delete from public.room_signals where symbol is not null and symbol <> 'XAUUSD' and room in ('smc', 'levels');
update public.room_messages set room = null where room in ('smc', 'levels') and parsed->>'symbol' is not null and parsed->>'symbol' <> 'XAUUSD';
update public.room_messages m set room = null where m.room is not null and m.kind = 'update'
  and exists (select 1 from public.room_messages t where t.dest_message_id = m.reply_to_dest_id and t.room is null);

-- ============================================================
-- Notifiche per sala (2026-11-18): l'utente sceglie quali sale lo notificano. null = tutte quelle a cui ha diritto.
-- ============================================================
alter table public.push_subscriptions add column if not exists rooms text[];

-- ============================================================
-- Sale Dan (2026-12-09): tre sale nuove alimentate dalla pagina Gold Trader Dan.
-- asia = Dan Asia Trades (oro), crypto = Dan Crypto Signals, indices = Dan Indices.
-- ============================================================
alter table public.room_messages drop constraint if exists room_messages_room_check;
alter table public.room_messages add constraint room_messages_room_check
  check (room in ('forex', 'smc', 'levels', 'asia', 'crypto', 'indices'));
alter table public.room_signals drop constraint if exists room_signals_room_check;
alter table public.room_signals add constraint room_signals_room_check
  check (room in ('forex', 'smc', 'levels', 'asia', 'crypto', 'indices'));

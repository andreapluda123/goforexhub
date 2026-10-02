-- ============================================================
-- GoForexHub — Stato dell'ultimo segnale SMC inviato su Telegram
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- (si puo' rieseguire senza problemi: crea la tabella o aggiunge solo le colonne mancanti)
-- ============================================================

-- Riga singola per strumento/timeframe: evita di rimandare lo stesso setup ogni 30 minuti e
-- segue il trade dopo il segnale (ordine in attesa -> attivo -> chiuso) per comunicare
-- TP1 / TP2 / stop loss presi. Scritta solo dal cron (service role): nessuna policy pubblica.
create table if not exists public.smc_signal_state (
  id text primary key, -- es. "XAUUSD_H4"
  setup_key text not null, -- identifica il singolo setup (direzione+entry+sl+tp arrotondati)
  updated_at timestamptz not null default now()
);

alter table public.smc_signal_state add column if not exists dir text not null default 'long';
alter table public.smc_signal_state add column if not exists entry double precision;
alter table public.smc_signal_state add column if not exists sl double precision;
alter table public.smc_signal_state add column if not exists tp1 double precision;
alter table public.smc_signal_state add column if not exists tp2 double precision;
-- pending = ordine limite in attesa, active = entry toccato, closed = concluso/annullato
alter table public.smc_signal_state add column if not exists phase text not null default 'closed';
alter table public.smc_signal_state add column if not exists tp1_hit boolean not null default false;
alter table public.smc_signal_state add column if not exists activated_at bigint; -- ms, apertura candela in cui e' scattato l'entry
alter table public.smc_signal_state add column if not exists sent_at bigint; -- ms, quando e' stato inviato il segnale
alter table public.smc_signal_state add column if not exists valid_until bigint; -- ms, scadenza dell'ordine limite

alter table public.smc_signal_state enable row level security;

-- ============================================================
-- GoForexHub — Stato dell'ultimo segnale SMC inviato su Telegram
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- Riga singola per strumento/timeframe: evita di rimandare lo stesso setup ogni 30 minuti
-- e traccia se e' già stato notificato anche il momento in cui il prezzo ha raggiunto la zona.
-- Scritta solo dal cron (service role): nessuna policy di select pubblica, non serve al browser.
create table if not exists public.smc_signal_state (
  id text primary key, -- es. "XAUUSD_H4"
  setup_key text not null, -- identifica il singolo setup (direzione+entry+sl+tp arrotondati)
  entry_notified boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.smc_signal_state enable row level security;

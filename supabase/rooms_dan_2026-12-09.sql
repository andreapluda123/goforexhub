-- ============================================================
-- GoForexHub — Sale Dan (2026-12-09): Asia, Crypto, Indices
-- Esegui questo file UNA VOLTA in: Supabase Dashboard -> SQL Editor -> New query (si puo' rieseguire senza problemi).
-- Serve prima del deploy: senza, il database rifiuta i messaggi delle sale nuove.
-- ============================================================
alter table public.room_messages drop constraint if exists room_messages_room_check;
alter table public.room_messages add constraint room_messages_room_check
  check (room in ('forex', 'smc', 'levels', 'asia', 'crypto', 'indices'));
alter table public.room_signals drop constraint if exists room_signals_room_check;
alter table public.room_signals add constraint room_signals_room_check
  check (room in ('forex', 'smc', 'levels', 'asia', 'crypto', 'indices'));

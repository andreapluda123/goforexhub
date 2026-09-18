-- ============================================================
-- GoForexHub — Schema Community/Forum per Supabase
-- Esegui questo file in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- Profilo pubblico collegato a auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "I profili sono visibili a tutti" on public.profiles;
create policy "I profili sono visibili a tutti"
  on public.profiles for select
  using (true);

drop policy if exists "Un utente crea solo il proprio profilo" on public.profiles;
create policy "Un utente crea solo il proprio profilo"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Un utente modifica solo il proprio profilo" on public.profiles;
create policy "Un utente modifica solo il proprio profilo"
  on public.profiles for update
  using (auth.uid() = id);

-- Crea automaticamente un profilo alla registrazione
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1) || '_' || substr(new.id::text, 1, 4)));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Thread del forum (analisi, trade idea, discussioni)
create table if not exists public.threads (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null,
  title text not null check (char_length(title) between 5 and 200),
  body text not null check (char_length(body) between 10 and 10000),
  instrument text, -- es. EURUSD, XAUUSD
  bias text check (bias in ('long', 'short', 'neutral')),
  author_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_reply_at timestamptz
);

alter table public.threads enable row level security;

drop policy if exists "I thread sono visibili a tutti" on public.threads;
create policy "I thread sono visibili a tutti"
  on public.threads for select
  using (true);

drop policy if exists "Solo utenti autenticati creano thread" on public.threads;
create policy "Solo utenti autenticati creano thread"
  on public.threads for insert
  with check (auth.uid() = author_id);

drop policy if exists "Solo l'autore modifica il proprio thread" on public.threads;
create policy "Solo l'autore modifica il proprio thread"
  on public.threads for update
  using (auth.uid() = author_id);

drop policy if exists "Solo l'autore elimina il proprio thread" on public.threads;
create policy "Solo l'autore elimina il proprio thread"
  on public.threads for delete
  using (auth.uid() = author_id);

-- Risposte ai thread
create table if not exists public.replies (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  author_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.replies enable row level security;

drop policy if exists "Le risposte sono visibili a tutti" on public.replies;
create policy "Le risposte sono visibili a tutti"
  on public.replies for select
  using (true);

drop policy if exists "Solo utenti autenticati rispondono" on public.replies;
create policy "Solo utenti autenticati rispondono"
  on public.replies for insert
  with check (auth.uid() = author_id);

drop policy if exists "Solo l'autore modifica la propria risposta" on public.replies;
create policy "Solo l'autore modifica la propria risposta"
  on public.replies for update
  using (auth.uid() = author_id);

drop policy if exists "Solo l'autore elimina la propria risposta" on public.replies;
create policy "Solo l'autore elimina la propria risposta"
  on public.replies for delete
  using (auth.uid() = author_id);

-- Aggiorna last_reply_at sul thread quando arriva una nuova risposta
create or replace function public.handle_new_reply()
returns trigger as $$
begin
  update public.threads set last_reply_at = new.created_at where id = new.thread_id;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_reply_created on public.replies;
create trigger on_reply_created
  after insert on public.replies
  for each row execute procedure public.handle_new_reply();

-- Voti (upvote / bias sentiment) su thread e risposte
create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  thread_id uuid references public.threads(id) on delete cascade,
  reply_id uuid references public.replies(id) on delete cascade,
  value smallint not null check (value in (-1, 1)),
  created_at timestamptz not null default now(),
  unique (user_id, thread_id),
  unique (user_id, reply_id),
  check (
    (thread_id is not null and reply_id is null) or
    (thread_id is null and reply_id is not null)
  )
);

alter table public.votes enable row level security;

drop policy if exists "I voti sono visibili a tutti" on public.votes;
create policy "I voti sono visibili a tutti"
  on public.votes for select
  using (true);

drop policy if exists "Solo utenti autenticati votano" on public.votes;
create policy "Solo utenti autenticati votano"
  on public.votes for insert
  with check (auth.uid() = user_id);

drop policy if exists "Un utente cambia solo il proprio voto" on public.votes;
create policy "Un utente cambia solo il proprio voto"
  on public.votes for update
  using (auth.uid() = user_id);

drop policy if exists "Un utente rimuove solo il proprio voto" on public.votes;
create policy "Un utente rimuove solo il proprio voto"
  on public.votes for delete
  using (auth.uid() = user_id);

-- Vista con contatori aggregati per thread (reply_count, upvotes, community bias)
create or replace view public.threads_with_stats as
select
  t.*,
  p.username as author_name,
  coalesce(r.reply_count, 0) as reply_count,
  coalesce(v.upvotes, 0) as upvotes
from public.threads t
join public.profiles p on p.id = t.author_id
left join (
  select thread_id, count(*) as reply_count
  from public.replies
  group by thread_id
) r on r.thread_id = t.id
left join (
  select thread_id, sum(value) as upvotes
  from public.votes
  where thread_id is not null
  group by thread_id
) v on v.thread_id = t.id;

-- Abilita Realtime su thread e risposte (per aggiornamenti live nel forum)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'threads'
  ) then
    alter publication supabase_realtime add table public.threads;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'replies'
  ) then
    alter publication supabase_realtime add table public.replies;
  end if;
end $$;

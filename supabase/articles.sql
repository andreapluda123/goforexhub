-- Articoli di analisi macro generati automaticamente (una riga per notizia, contenuto IT + EN).
-- Da eseguire una volta nel SQL Editor di Supabase.
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_it text not null,
  title_en text not null,
  description_it text not null,
  description_en text not null,
  body_it jsonb not null,
  body_en jsonb not null,
  assets text[] not null default '{}',
  source_name text,
  source_title text,
  source_url text unique,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists articles_created_at_idx on public.articles (created_at desc);

alter table public.articles enable row level security;

-- Lettura pubblica degli articoli pubblicati. La scrittura avviene solo dal server
-- con la chiave service role (che bypassa RLS): nessuna policy di insert/update.
drop policy if exists "articles are readable by everyone" on public.articles;
create policy "articles are readable by everyone"
  on public.articles for select
  using (published = true);

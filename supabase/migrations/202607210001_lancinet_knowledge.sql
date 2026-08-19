create table if not exists public.lancinet_knowledge (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  locale text not null default 'fr' check (locale in ('fr','en')),
  family text,
  status text not null default 'draft' check (status in ('draft','validated','archived')),
  search_vector tsvector generated always as (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(content,''))) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.lancinet_knowledge enable row level security;
revoke all on public.lancinet_knowledge from anon, authenticated;

create index if not exists lancinet_knowledge_search_idx on public.lancinet_knowledge using gin(search_vector);

create or replace function public.search_lancinet_knowledge(query_text text, match_count integer default 4, requested_locale text default 'fr')
returns table (id uuid, title text, content text, family text)
language sql
security definer
set search_path = public
as $$
  select k.id, k.title, k.content, k.family
  from public.lancinet_knowledge k
  where k.status = 'validated'
    and k.locale = case when requested_locale = 'en' then 'en' else 'fr' end
    and k.search_vector @@ websearch_to_tsquery('simple', left(coalesce(query_text,''), 500))
  order by ts_rank(k.search_vector, websearch_to_tsquery('simple', left(coalesce(query_text,''), 500))) desc
  limit least(greatest(match_count, 1), 6);
$$;

revoke all on function public.search_lancinet_knowledge(text, integer, text) from public, anon, authenticated;
grant execute on function public.search_lancinet_knowledge(text, integer, text) to service_role;

-- Run once in the Supabase SQL editor.
-- 1) Review queue for community articles (admin approves -> becomes a wiki_articles row)
create table if not exists public.article_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  cat text not null,
  title text not null check (char_length(title) between 1 and 80),
  short text not null check (char_length(short) between 1 and 200),
  body text not null check (char_length(body) between 1 and 3000),
  img_path text not null,              -- file in the 'submissions' bucket
  img_kind text not null check (img_kind in ('upload','bank')),
  related text[] not null default '{}' check (cardinality(related) <= 3)
);
alter table public.article_submissions enable row level security;

-- anyone may submit a pending article (cap on the size of the waiting queue)
create policy "anyone submits pending articles" on public.article_submissions
  for insert to anon, authenticated
  with check (status = 'pending'
    and (select count(*) from public.article_submissions where status = 'pending') < 100);

-- admins read, update, delete
create policy "admins manage articles" on public.article_submissions
  for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

-- 2) Let published wiki articles keep the related articles the author picked
alter table public.wiki_articles add column if not exists related text[] not null default '{}';

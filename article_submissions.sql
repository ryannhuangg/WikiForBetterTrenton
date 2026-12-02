create table if not exists public.article_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  cat text not null,
  title text not null check (char_length(title) between 1 and 80),
  short text not null check (char_length(short) between 1 and 200),
  body text not null check (char_length(body) between 1 and 3000),
  img_path text not null,
  img_kind text not null,
  related text[] not null default '{}' check (cardinality(related) <= 3)
);
alter table public.article_submissions enable row level security;

alter table public.article_submissions add column if not exists extra text[] not null default '{}';
alter table public.article_submissions drop constraint if exists article_submissions_img_kind_check;
alter table public.article_submissions add constraint article_submissions_img_kind_check
  check (img_kind in ('upload','bank','url') and (img_kind <> 'url' or img_path like 'https://%'));
alter table public.article_submissions drop constraint if exists article_submissions_extra_check;
alter table public.article_submissions add constraint article_submissions_extra_check check (cardinality(extra) <= 12);

grant insert on public.article_submissions to anon, authenticated;
grant select, update, delete on public.article_submissions to authenticated;

drop policy if exists "anyone submits pending articles" on public.article_submissions;
create policy "anyone submits pending articles" on public.article_submissions
  for insert to anon, authenticated
  with check (status = 'pending');

drop policy if exists "admins manage articles" on public.article_submissions;
create policy "admins manage articles" on public.article_submissions
  for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

create or replace function public.article_queue_ok() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from article_submissions where status = 'pending') >= 100 then
    raise exception 'queue_full' using errcode = '42501';
  end if;
  return new;
end $$;
drop trigger if exists article_queue_ok on public.article_submissions;
create trigger article_queue_ok before insert on public.article_submissions for each row execute function public.article_queue_ok();

do $$ begin
  if exists (select 1 from pg_proc where proname = 'submissions_rate') then
    execute 'drop trigger if exists article_rate on public.article_submissions';
    execute 'create trigger article_rate before insert on public.article_submissions for each row execute function public.submissions_rate()';
  end if;
end $$;

alter table public.wiki_articles add column if not exists related text[] not null default '{}';

alter table public.wiki_articles add column if not exists photos text[] not null default '{}';

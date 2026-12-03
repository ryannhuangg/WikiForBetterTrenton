-- Let signed-in users see their own photo and article submissions on the Account page.
-- Run once in the Supabase SQL editor. New submissions record who sent them; older ones have no owner and won't show.
begin;
alter table public.submissions add column if not exists user_id uuid default auth.uid() references auth.users(id) on delete set null;
alter table public.article_submissions add column if not exists user_id uuid default auth.uid() references auth.users(id) on delete set null;
create index if not exists submissions_user_id_idx on public.submissions(user_id);
create index if not exists article_submissions_user_id_idx on public.article_submissions(user_id);

-- Inserts must be stamped with the sender, so nobody can file a submission under someone else.
drop policy if exists "signed-in users submit pending photos" on public.submissions;
create policy "signed-in users submit pending photos" on public.submissions
  for insert to authenticated with check (status = 'pending' and user_id = auth.uid());
drop policy if exists "signed-in users submit pending articles" on public.article_submissions;
create policy "signed-in users submit pending articles" on public.article_submissions
  for insert to authenticated with check (status = 'pending' and user_id = auth.uid());

drop policy if exists "users read own photo submissions" on public.submissions;
create policy "users read own photo submissions" on public.submissions
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "users read own article submissions" on public.article_submissions;
create policy "users read own article submissions" on public.article_submissions
  for select to authenticated using (user_id = auth.uid());
grant select on public.submissions, public.article_submissions to authenticated;
commit;

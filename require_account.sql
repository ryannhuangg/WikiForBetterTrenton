-- Require an account to contribute photos and articles. Run in the Supabase SQL editor.
-- Drops every INSERT policy on the two submission tables and on the 'submissions' storage bucket,
-- then lets only signed-in users add pending items. Admin "for all" policies are untouched.
begin;
do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('submissions','article_submissions') and cmd = 'INSERT' loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
  for r in select policyname from pg_policies
           where schemaname = 'storage' and tablename = 'objects' and cmd = 'INSERT' and with_check ilike '%''submissions''%' loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

revoke insert on public.submissions, public.article_submissions from anon;
grant insert on public.submissions, public.article_submissions to authenticated;

create policy "signed-in users submit pending photos" on public.submissions
  for insert to authenticated with check (status = 'pending');
create policy "signed-in users submit pending articles" on public.article_submissions
  for insert to authenticated with check (status = 'pending');
create policy "signed-in users upload submission photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'submissions');
commit;

-- Undo (lets anyone contribute again):
-- grant insert on public.submissions, public.article_submissions to anon;
-- drop policy "signed-in users submit pending photos" on public.submissions;
-- create policy "anyone submits pending photos" on public.submissions for insert to anon, authenticated with check (status = 'pending');
-- drop policy "signed-in users submit pending articles" on public.article_submissions;
-- create policy "anyone submits pending articles" on public.article_submissions for insert to anon, authenticated with check (status = 'pending');
-- drop policy "signed-in users upload submission photos" on storage.objects;
-- create policy "anyone uploads submission photos" on storage.objects for insert to anon, authenticated with check (bucket_id = 'submissions');

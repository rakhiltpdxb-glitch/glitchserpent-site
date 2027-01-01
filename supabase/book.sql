-- Run once in the LiftKit project's Supabase SQL Editor.
-- This adds an isolated private bucket and uses the existing approval checks.
begin;
do $$
begin
  if exists (select 1 from storage.buckets where id='liftkit-books'
             and (public is distinct from false or name <> 'liftkit-books')) then
    raise exception 'A different or public bucket already exists. Check Storage first.';
  end if;
  if not (select relrowsecurity from pg_class where oid='storage.objects'::regclass) then
    raise exception 'Storage access control is disabled.';
  end if;
end $$;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('liftkit-books','liftkit-books',false,20971520,array['application/pdf'])
on conflict(id) do nothing;

-- Restrictive policies also protect this bucket if the project has broader grants.
drop policy if exists book_anon on storage.objects;
create policy book_anon on storage.objects as restrictive for all to anon
  using (bucket_id <> 'liftkit-books') with check (bucket_id <> 'liftkit-books');
drop policy if exists book_scope on storage.objects;
create policy book_scope on storage.objects as restrictive for all to authenticated
  using (bucket_id <> 'liftkit-books' or
    (name='lifting-operations.pdf' and (select liftkit_private.allowed(false))))
  with check (bucket_id <> 'liftkit-books' or
    (name='lifting-operations.pdf' and (select liftkit_private.allowed(true))));
drop policy if exists book_no_change on storage.objects;
create policy book_no_change on storage.objects as restrictive for update to authenticated
  using (bucket_id <> 'liftkit-books') with check (bucket_id <> 'liftkit-books');
drop policy if exists book_no_delete on storage.objects;
create policy book_no_delete on storage.objects as restrictive for delete to authenticated
  using (bucket_id <> 'liftkit-books');
drop policy if exists book_read on storage.objects;
create policy book_read on storage.objects for select to authenticated
  using (bucket_id='liftkit-books' and name='lifting-operations.pdf'
    and (select liftkit_private.allowed(false)));
drop policy if exists book_install on storage.objects;
create policy book_install on storage.objects for insert to authenticated
  with check (bucket_id='liftkit-books' and name='lifting-operations.pdf'
    and (select liftkit_private.allowed(true)));

-- The owner upload checks this before transmitting the file.
create or replace function public.liftkit_book_ready()
returns boolean language sql stable security definer set search_path = '' as $$
  select liftkit_private.allowed(true) and exists (
    select 1 from storage.buckets where id='liftkit-books' and public=false
  );
$$;
revoke all on function public.liftkit_book_ready() from public, anon;
grant execute on function public.liftkit_book_ready() to authenticated;
commit;

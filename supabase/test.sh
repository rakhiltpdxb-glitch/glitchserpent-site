#!/usr/bin/env bash
# Disposable, isolated Postgres with a minimal Supabase Auth fixture.
set -euo pipefail
cd "$(dirname "$0")"
pg=$(docker run -d --network none -e POSTGRES_HOST_AUTH_METHOD=trust postgres:17-alpine)
trap 'docker rm -fv "$pg" >/dev/null' EXIT
for i in {1..60}; do
  if docker exec "$pg" pg_isready -h 127.0.0.1 -U postgres >/dev/null; then break; fi
  sleep 1
done
sql() { docker exec -i "$pg" psql -X -q -v ON_ERROR_STOP=1 -U postgres; }
sql <<'SQL'
create role anon;
create role authenticated;
create schema auth;
grant usage on schema auth to authenticated;
create table auth.users(id uuid primary key,email text, email_confirmed_at timestamptz,raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
SQL
sql < setup.sql
sql <<'SQL'
insert into auth.users values
 ('00000000-0000-4000-8000-000000000001','owner@example.org',now(),null),
 ('00000000-0000-4000-8000-000000000002','member@example.org',null,'{"name":"Example","owner":true,"status":"approved"}'),
 ('00000000-0000-4000-8000-000000000003','other@example.org',now(),null);
SQL
sed 's/replace-with-your-own-email/owner@example.org/' owner.sql | sql
sql < setup.sql
sql <<'SQL'
set role anon;
do $$ begin
  perform * from public.liftkit_plans;
  raise exception 'Anonymous read';
exception when insufficient_privilege then null; end $$;
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
do $$ begin
  assert (select count(*) from public.liftkit_profiles)=1;
  assert (select not owner and not verified and status='pending' from public.liftkit_profiles);
  begin
    update public.liftkit_profiles set owner=true;
    raise exception 'Member promoted themselves';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.liftkit_equipment values (auth.uid(),'{"craneModels":[],"rigging":[]}');
    raise exception 'Pending member imported equipment';
  exception when insufficient_privilege then null; end;
end $$;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
do $$ begin
  assert (select count(*) from public.liftkit_profiles)=3;
  update public.liftkit_profiles set status='approved' where email='member@example.org';
  raise exception 'Unverified account approved';
exception when check_violation then null; end $$;
reset role;
update auth.users set email_confirmed_at=now() where email='member@example.org';
set role authenticated;
update public.liftkit_profiles set status='approved' where not owner;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
insert into public.liftkit_equipment(user_id,catalog) values (auth.uid(),'{"craneModels":["A"],"rigging":[]}') on conflict(user_id) do update set user_id=excluded.user_id,catalog=excluded.catalog;
insert into public.liftkit_plans(user_id,draft) values(auth.uid(),'{"name":"Example","loadWeight":"1","workingRadius":"","boomLength":"","craneModel":"A","rigging":""}') returning id;
update public.liftkit_plans set draft=jsonb_set(draft,'{name}','"Updated"');
do $$ begin
  assert (select draft->>'name'='Updated' from public.liftkit_plans);
  update public.liftkit_profiles set status='approved' where id=auth.uid();
  assert not found;
end $$;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000003';
do $$ begin
  assert not exists(select from public.liftkit_plans);
  assert not exists(select from public.liftkit_equipment);
  update public.liftkit_plans set draft='{}';
  assert not found;
end $$;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
do $$ begin
  assert not exists(select from public.liftkit_plans);
  update public.liftkit_profiles set status='revoked' where email='member@example.org';
  assert found;
end $$;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
do $$ begin
  assert not exists(select from public.liftkit_plans);
  assert not exists(select from public.liftkit_equipment);
end $$;
SQL
echo 'LiftKit database permissions passed'

# Mock only the storage columns the book policies use.
sql <<'SQL'
create schema storage;
create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects(bucket_id text, name text);
alter table storage.objects enable row level security;
grant usage on schema storage to anon,authenticated;
grant all on storage.objects to anon,authenticated;
SQL
sql < book.sql
sql < book.sql
sql <<'SQL'
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
do $$ begin assert public.liftkit_book_ready(); end $$;
insert into storage.objects values ('liftkit-books','lifting-operations.pdf');
reset role;
create policy broad_access on storage.objects for all using(true) with check(true);
set role anon;
do $$ begin assert not exists(select from storage.objects); end $$;
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000003';
do $$ begin
  assert not public.liftkit_book_ready();
  assert (select count(*)=1 from storage.objects);
  begin
    insert into storage.objects values ('liftkit-books','lifting-operations.pdf');
    raise exception 'Member uploaded a book';
  exception when insufficient_privilege then null; end;
  update storage.objects set name='other.pdf';
  assert not found;
  delete from storage.objects;
  assert not found;
end $$;
set request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
do $$ begin assert not exists(select from storage.objects); end $$;
reset role;
update public.liftkit_profiles set status='pending' where email='member@example.org';
set role authenticated;
do $$ begin assert not exists(select from storage.objects); end $$;
SQL
echo 'Book storage permissions passed'

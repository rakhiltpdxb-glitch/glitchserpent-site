-- LiftKit website. Run in SQL Editor on a dedicated Supabase project.
-- Keep Confirm email enabled in Authentication > Providers > Email.
begin;
create schema if not exists liftkit_private;
revoke all on schema liftkit_private from public, anon, authenticated;
grant usage on schema liftkit_private to authenticated;

create table if not exists public.liftkit_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  verified boolean not null default false,
  owner boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','rejected','revoked')),
  created timestamptz not null default now(),
  check (status <> 'approved' or verified),
  check (not owner or status = 'approved')
);
create unique index if not exists liftkit_single_owner on public.liftkit_profiles(owner) where owner;

-- Derive identity exclusively from Auth. Signup metadata can supply a display name only.
create or replace function liftkit_private.sync_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.liftkit_profiles as p (id, name, email, verified)
  values (new.id, coalesce(nullif(left(trim(new.raw_user_meta_data->>'name'),100),''),'Member'),
          coalesce(new.email,''), new.email_confirmed_at is not null and new.email is not null)
  on conflict (id) do update set
    email = excluded.email, verified = excluded.verified,
    status = case when not p.owner and
                 (p.email <> excluded.email or not excluded.verified)
             then 'pending' else p.status end;
  return new;
end;
$$;
revoke all on function liftkit_private.sync_user() from public, anon, authenticated;
drop trigger if exists liftkit_sync on auth.users;
create trigger liftkit_sync after insert or update of email, email_confirmed_at on auth.users
for each row execute function liftkit_private.sync_user();

insert into public.liftkit_profiles(id, name, email, verified)
select id, coalesce(nullif(left(trim(raw_user_meta_data->>'name'),100),''),'Member'),
       coalesce(email,''), email_confirmed_at is not null and email is not null
from auth.users on conflict (id) do nothing;

-- Check current state on every request, including requests made with a previously issued JWT.
create or replace function liftkit_private.allowed(need_owner boolean)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.liftkit_profiles
    where id = auth.uid() and verified and status = 'approved' and (not need_owner or owner));
$$;
revoke all on function liftkit_private.allowed(boolean) from public, anon, authenticated;
grant execute on function liftkit_private.allowed(boolean) to authenticated;

create table if not exists public.liftkit_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  draft jsonb not null check (
    jsonb_typeof(draft) = 'object' and pg_column_size(draft) <= 8192
    and draft ?& array['name','craneModel','loadWeight','workingRadius','boomLength','rigging']
    and length(trim(draft->>'name')) between 1 and 100
  ),
  updated timestamptz not null default now()
);
create index if not exists liftkit_user_plans on public.liftkit_plans(user_id,updated desc);
create table if not exists public.liftkit_equipment (
  user_id uuid primary key references auth.users(id) on delete cascade,
  catalog jsonb not null check (
    jsonb_typeof(catalog)='object' and catalog ?& array['craneModels','rigging']
    and jsonb_typeof(catalog->'craneModels')='array' and jsonb_typeof(catalog->'rigging')='array'
    and octet_length(catalog::text) <= 70000
  )
);
create or replace function liftkit_private.timestamp_plan()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated = now();
  return new;
end;
$$;
drop trigger if exists liftkit_updated on public.liftkit_plans;
create trigger liftkit_updated before update on public.liftkit_plans
for each row execute function liftkit_private.timestamp_plan();

alter table public.liftkit_profiles enable row level security;
alter table public.liftkit_plans enable row level security;
alter table public.liftkit_equipment enable row level security;
revoke all on public.liftkit_profiles,public.liftkit_plans,public.liftkit_equipment from public,anon,authenticated;
grant select on public.liftkit_profiles,public.liftkit_plans,public.liftkit_equipment to authenticated;
grant update(status) on public.liftkit_profiles to authenticated;
grant insert(user_id,draft),update(draft) on public.liftkit_plans to authenticated;
grant insert(user_id,catalog),update(user_id,catalog) on public.liftkit_equipment to authenticated;

drop policy if exists liftkit_view_profiles on public.liftkit_profiles;
create policy liftkit_view_profiles on public.liftkit_profiles for select to authenticated
  using (id = (select auth.uid()) or (select liftkit_private.allowed(true)));
drop policy if exists liftkit_decide on public.liftkit_profiles;
create policy liftkit_decide on public.liftkit_profiles for update to authenticated
  using (not owner and (select liftkit_private.allowed(true)))
  with check (not owner and (select liftkit_private.allowed(true)));
drop policy if exists liftkit_own_plans on public.liftkit_plans;
create policy liftkit_own_plans on public.liftkit_plans for all to authenticated
  using (user_id = (select auth.uid()) and (select liftkit_private.allowed(false)))
  with check (user_id = (select auth.uid()) and (select liftkit_private.allowed(false)));
drop policy if exists liftkit_own_equipment on public.liftkit_equipment;
create policy liftkit_own_equipment on public.liftkit_equipment for all to authenticated
  using (user_id = (select auth.uid()) and (select liftkit_private.allowed(false)))
  with check (user_id = (select auth.uid()) and (select liftkit_private.allowed(false)));
commit;

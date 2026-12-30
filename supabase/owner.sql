-- Run once in the private Supabase SQL Editor AFTER signing up and confirming
-- your email on the LiftKit website. Replace the address inside the quotes.
do $$
declare
  owner_email text := 'replace-with-your-own-email';
begin
  update public.liftkit_profiles
    set owner = true, status = 'approved'
    where lower(email) = lower(trim(owner_email)) and verified;
  if not found then
    raise exception 'No matching confirmed LiftKit user. Check the address and verify your signup first.';
  end if;
end;
$$;

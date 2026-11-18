-- Coffee Passport: username rules (SEC-004), applied in production by hand.
--
-- New or CHANGED usernames must be 3–20 characters: letters, numbers,
-- underscore (_) and period (.). Same rule as
-- lib/profile/username-rules.ts and the mobile app.
--
-- Usernames created before this rule are kept: the check only runs when
-- the username itself changes (ignoring a change of capitalisation), so
-- those users can still edit their avatar, bio, city, etc.
-- Case-insensitive uniqueness is already enforced by the existing
-- unique index profiles_username_lower_idx.
--
-- Rollback:
--   drop trigger if exists enforce_username_rules on public.profiles;
--   drop function if exists public.enforce_username_rules();

create or replace function public.enforce_username_rules()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.username is null then
    return new;
  end if;

  if old.username is not null and lower(new.username) = lower(old.username) then
    return new;
  end if;

  if new.username !~ '^[A-Za-z0-9_.]{3,20}$' then
    raise exception 'Username must be 3–20 characters: letters, numbers, underscores or periods.'
      using errcode = '23514';
  end if;

  return new;
end;
$$;

revoke execute on function public.enforce_username_rules() from public, anon;

drop trigger if exists enforce_username_rules on public.profiles;

create trigger enforce_username_rules
before update of username on public.profiles
for each row
execute function public.enforce_username_rules();

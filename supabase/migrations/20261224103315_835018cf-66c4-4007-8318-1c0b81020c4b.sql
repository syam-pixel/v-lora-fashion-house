-- 1. Role type
create type public.app_role as enum ('admin', 'customer');

-- 2. Profiles (one row per account)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (char_length(full_name) <= 120),
  phone text check (char_length(phone) <= 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select on public.profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;
grant all on public.profiles to service_role;

alter table public.profiles enable row level security;

-- 3. Roles (separate, protected table)
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

-- 4. Role check: always the signed-in caller, never another account
create or replace function public.has_role(_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = _role
  )
$$;

-- 5. Policies: profiles
create policy "Customers read their own profile"
on public.profiles for select to authenticated
using (id = auth.uid());

create policy "Customers update their own profile"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Admins read all profiles"
on public.profiles for select to authenticated
using (public.has_role('admin'));

-- 6. Policies: user_roles (read only; no insert, update or delete policy)
create policy "Users read their own roles"
on public.user_roles for select to authenticated
using (user_id = auth.uid());

create policy "Admins read all roles"
on public.user_roles for select to authenticated
using (public.has_role('admin'));

-- 7. Lock down the role check: signed-in users and the server only
do $$
begin
  if exists (
    select 1 from pg_policies
    where roles && array['public', 'anon']::name[]
      and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\('
  ) then
    raise exception 'a policy that calls has_role still applies to anon';
  end if;
end $$;

revoke execute on function public.has_role(public.app_role) from public, anon;
grant execute on function public.has_role(public.app_role) to authenticated, service_role;

-- 8. Keep updated_at current
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- 9. On sign-up: create the profile and the customer role
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(left(trim(new.raw_user_meta_data ->> 'full_name'), 120), '')
  );

  insert into public.user_roles (user_id, role)
  values (new.id, 'customer');

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.set_updated_at() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
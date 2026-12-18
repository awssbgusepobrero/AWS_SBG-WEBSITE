-- =============================================================================
-- AWS SBG Aquila: initial schema (Milestone 3 foundation, used in Milestone 4)
-- Tables: profiles, events, event_signups, certificates
-- Security model: RLS ON everywhere; deny by default; explicit policies only.
-- =============================================================================

create extension if not exists pgcrypto;

-- ---------- Roles ----------
create type public.app_role as enum ('member', 'officer', 'admin');

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null check (char_length(full_name) between 2 and 80),
  role        public.app_role not null default 'member',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Helper: is the current user an officer/admin? SECURITY DEFINER so it can read
-- profiles without recursive RLS; search_path pinned to avoid hijacking.
create or replace function public.is_officer()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('officer', 'admin')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

revoke all on function public.is_officer() from public;
revoke all on function public.is_admin() from public;
grant execute on function public.is_officer() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- ---------- Events ----------
create type public.event_type as enum ('workshop', 'study-jam', 'hackathon', 'talk', 'social');
create type public.event_status as enum ('draft', 'published', 'cancelled', 'completed');

create table public.events (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title       text not null check (char_length(title) between 3 and 120),
  type        public.event_type not null,
  summary     text not null check (char_length(summary) <= 300),
  starts_at   timestamptz not null,
  ends_at     timestamptz,
  venue       text not null,
  capacity    integer check (capacity is null or capacity > 0),
  status      public.event_status not null default 'draft',
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);

-- ---------- Event signups ----------
create table public.event_signups (
  id           uuid primary key default gen_random_uuid(),
  event_id     uuid not null references public.events (id) on delete cascade,
  full_name    text not null check (char_length(full_name) between 2 and 80),
  email        text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254),
  section      text check (char_length(section) <= 40),
  consent_at   timestamptz not null default now(),   -- RA 10173 consent timestamp
  attended_at  timestamptz,
  created_at   timestamptz not null default now(),
  unique (event_id, email)
);

create index event_signups_event_id_idx on public.event_signups (event_id);

-- ---------- Certificates ----------
create table public.certificates (
  id              uuid primary key default gen_random_uuid(),
  -- Unguessable public verification code (~128 bits), shown on the certificate/QR.
  code            text not null unique default encode(gen_random_bytes(16), 'hex'),
  event_id        uuid not null references public.events (id) on delete restrict,
  recipient_name  text not null check (char_length(recipient_name) between 2 and 80),
  issued_at       timestamptz not null default now(),
  revoked_at      timestamptz
);

-- ---------- updated_at triggers ----------
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();
create trigger events_touch before update on public.events
  for each row execute function public.touch_updated_at();

-- ---------- Prevent privilege escalation via profile self-update ----------
create or replace function public.guard_profile_role()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'only admins can change roles';
  end if;
  return new;
end;
$$;

create trigger profiles_guard_role before update on public.profiles
  for each row execute function public.guard_profile_role();

-- =============================================================================
-- Row Level Security
-- =============================================================================
alter table public.profiles       enable row level security;
alter table public.events         enable row level security;
alter table public.event_signups  enable row level security;
alter table public.certificates   enable row level security;

-- profiles: users see/update their own; officers see all; admins manage.
create policy profiles_select_own  on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_officer());
create policy profiles_update_own  on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- events: public reads published/completed only; officers full control.
create policy events_public_read on public.events for select to anon, authenticated
  using (status in ('published', 'completed') or public.is_officer());
create policy events_officer_insert on public.events for insert to authenticated
  with check (public.is_officer());
create policy events_officer_update on public.events for update to authenticated
  using (public.is_officer()) with check (public.is_officer());
create policy events_admin_delete on public.events for delete to authenticated
  using (public.is_admin());

-- event_signups: NO public read. Inserts go through a server action using the
-- server-side client (rate limited + validated); officers can read/update attendance.
create policy signups_officer_read on public.event_signups for select to authenticated
  using (public.is_officer());
create policy signups_officer_update on public.event_signups for update to authenticated
  using (public.is_officer()) with check (public.is_officer());
create policy signups_admin_delete on public.event_signups for delete to authenticated
  using (public.is_admin());

-- certificates: no table-wide public read (prevents enumeration).
-- Public verification goes through verify_certificate(code) below.
create policy certs_officer_all on public.certificates for all to authenticated
  using (public.is_officer()) with check (public.is_officer());

-- Public, exact-match certificate lookup. Returns only what's printed on the cert.
create or replace function public.verify_certificate(p_code text)
returns table (recipient_name text, event_title text, event_date timestamptz, issued_at timestamptz, valid boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select c.recipient_name, e.title, e.starts_at, c.issued_at, (c.revoked_at is null)
  from public.certificates c
  join public.events e on e.id = c.event_id
  where p_code ~ '^[a-f0-9]{32}$' and c.code = p_code
  limit 1;
$$;

revoke all on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- Lock down default grants: anon gets nothing it isn't given by a policy.
revoke all on public.event_signups from anon;
revoke all on public.certificates  from anon;
revoke all on public.profiles      from anon;

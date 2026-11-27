-- GERMAN FILE — Supabase PostgreSQL schema
-- Run this entire file once in Supabase → SQL Editor → New query → Run.
-- Uses only the free Supabase plan. The frontend never receives a service_role key.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  role text not null default 'student' check (role in ('student', 'teacher')),
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

comment on table public.profiles is 'One row per student / teacher, keyed by the Supabase Auth UUID.';

create table if not exists public.student_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

comment on column public.student_progress.data is
  'Complete learning record: completed sections, volume/unit progress, workbook, bank progress, last location, activity and weak points.';

create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.exercise_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  unit_id text,
  section text,
  exercise_id text,
  category text,
  correct boolean not null default false,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.test_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  volume_id text,
  score integer not null,
  total integer not null,
  created_at timestamptz not null default now()
);

create table if not exists public.bank_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  bank text not null check (bank in ('grammar', 'vocab', 'pron')),
  item_key text not null,
  seen_count integer not null default 1,
  last_seen_at timestamptz not null default now(),
  primary key (user_id, bank, item_key)
);

-- ---------------------------------------------------------------------------
-- 2. Indexes
-- ---------------------------------------------------------------------------

create index if not exists idx_profiles_last_active on public.profiles(last_active_at desc);
create index if not exists idx_progress_user on public.student_progress(user_id);
create index if not exists idx_progress_updated on public.student_progress(updated_at desc);
create index if not exists idx_activity_user_time on public.activity_log(user_id, created_at desc);
create index if not exists idx_answers_user_time on public.exercise_answers(user_id, created_at desc);
create index if not exists idx_answers_unit on public.exercise_answers(user_id, unit_id);
create index if not exists idx_scores_user_time on public.test_scores(user_id, created_at desc);
create index if not exists idx_scores_volume on public.test_scores(volume_id);
create index if not exists idx_bank_user on public.bank_progress(user_id, bank);

-- ---------------------------------------------------------------------------
-- 3. Helper: teacher check (SECURITY DEFINER avoids recursive RLS on profiles)
-- ---------------------------------------------------------------------------

create or replace function public.is_teacher()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'teacher'
  );
$$;

revoke all on function public.is_teacher() from public;
grant execute on function public.is_teacher() to authenticated, anon;

-- Create a profile automatically for every new Auth user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Students must not promote themselves to teacher through the client.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
    raise exception 'Only a service role can change a profile role';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

-- ---------------------------------------------------------------------------
-- 4. Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.student_progress enable row level security;
alter table public.activity_log enable row level security;
alter table public.exercise_answers enable row level security;
alter table public.test_scores enable row level security;
alter table public.bank_progress enable row level security;

-- profiles ------------------------------------------------------------------
drop policy if exists profiles_select_own_or_teacher on public.profiles;
create policy profiles_select_own_or_teacher on public.profiles
  for select using (id = auth.uid() or public.is_teacher());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- student_progress ----------------------------------------------------------
drop policy if exists progress_select_own_or_teacher on public.student_progress;
create policy progress_select_own_or_teacher on public.student_progress
  for select using (user_id = auth.uid() or public.is_teacher());

drop policy if exists progress_insert_own on public.student_progress;
create policy progress_insert_own on public.student_progress
  for insert with check (user_id = auth.uid());

drop policy if exists progress_update_own on public.student_progress;
create policy progress_update_own on public.student_progress
  for update using (user_id = auth.uid() or public.is_teacher())
  with check (user_id = auth.uid() or public.is_teacher());

-- activity_log --------------------------------------------------------------
drop policy if exists activity_select_own_or_teacher on public.activity_log;
create policy activity_select_own_or_teacher on public.activity_log
  for select using (user_id = auth.uid() or public.is_teacher());

drop policy if exists activity_insert_own on public.activity_log;
create policy activity_insert_own on public.activity_log
  for insert with check (user_id = auth.uid());

-- exercise_answers ----------------------------------------------------------
drop policy if exists answers_select_own_or_teacher on public.exercise_answers;
create policy answers_select_own_or_teacher on public.exercise_answers
  for select using (user_id = auth.uid() or public.is_teacher());

drop policy if exists answers_insert_own on public.exercise_answers;
create policy answers_insert_own on public.exercise_answers
  for insert with check (user_id = auth.uid());

-- test_scores ---------------------------------------------------------------
drop policy if exists scores_select_own_or_teacher on public.test_scores;
create policy scores_select_own_or_teacher on public.test_scores
  for select using (user_id = auth.uid() or public.is_teacher());

drop policy if exists scores_insert_own on public.test_scores;
create policy scores_insert_own on public.test_scores
  for insert with check (user_id = auth.uid());

-- bank_progress -------------------------------------------------------------
drop policy if exists bank_select_own_or_teacher on public.bank_progress;
create policy bank_select_own_or_teacher on public.bank_progress
  for select using (user_id = auth.uid() or public.is_teacher());

drop policy if exists bank_write_own on public.bank_progress;
create policy bank_write_own on public.bank_progress
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- 5. Grants
-- ---------------------------------------------------------------------------

grant usage on schema public to authenticated;
grant select, insert, update on public.profiles, public.student_progress,
  public.activity_log, public.exercise_answers, public.test_scores, public.bank_progress
  to authenticated;

-- Verify: after running this file, RLS must be enabled on every table above.

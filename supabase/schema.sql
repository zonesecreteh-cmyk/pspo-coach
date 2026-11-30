-- ============================================================================
-- PSPO Coach — Schéma Supabase (PostgreSQL + RLS + Realtime)
-- Bonnes pratiques Supabase : TO authenticated + (select auth.uid()) = user_id
-- ============================================================================

-- 1. État courant du joueur (session en cours + progression, XP, streaks, notes, favoris)
create table if not exists public.pspo_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  active jsonb,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Historique des parties terminées
create table if not exists public.pspo_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  id text not null,
  data jsonb not null,
  finished_at bigint not null,
  primary key (user_id, id)
);

create index if not exists pspo_attempts_user_finished_idx
  on public.pspo_attempts (user_id, finished_at desc);

-- 3. Sécurité : Row Level Security (TO authenticated + initPlan cache)
alter table public.pspo_state enable row level security;
alter table public.pspo_attempts enable row level security;

drop policy if exists "pspo_state_owner_all" on public.pspo_state;
drop policy if exists "pspo_state_select" on public.pspo_state;
drop policy if exists "pspo_state_insert" on public.pspo_state;
drop policy if exists "pspo_state_update" on public.pspo_state;
drop policy if exists "pspo_state_delete" on public.pspo_state;

create policy "pspo_state_select" on public.pspo_state
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "pspo_state_insert" on public.pspo_state
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "pspo_state_update" on public.pspo_state
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "pspo_state_delete" on public.pspo_state
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "pspo_attempts_owner_all" on public.pspo_attempts;
drop policy if exists "pspo_attempts_select" on public.pspo_attempts;
drop policy if exists "pspo_attempts_insert" on public.pspo_attempts;
drop policy if exists "pspo_attempts_update" on public.pspo_attempts;
drop policy if exists "pspo_attempts_delete" on public.pspo_attempts;

create policy "pspo_attempts_select" on public.pspo_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "pspo_attempts_insert" on public.pspo_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "pspo_attempts_update" on public.pspo_attempts
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "pspo_attempts_delete" on public.pspo_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 4. Synchronisation temps réel multi-PC (Supabase Realtime)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pspo_state'
  ) then
    alter publication supabase_realtime add table public.pspo_state;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pspo_attempts'
  ) then
    alter publication supabase_realtime add table public.pspo_attempts;
  end if;
end $$;

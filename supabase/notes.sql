-- Run this once in your own Supabase project: SQL Editor > New query > Run.

create table public.notes (
  id bigint generated always as identity primary key,
  -- The server fills in the owner, so the app never sends it.
  user_id uuid not null default auth.uid()
    references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  created_at timestamptz not null default now()
);

-- Without this grant the app gets error 42501 (required since October 2026).
grant select, insert, update, delete
  on public.notes to authenticated;

-- Blocks everything until a policy allows it.
alter table public.notes enable row level security;

create policy "Owners manage their notes" on public.notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

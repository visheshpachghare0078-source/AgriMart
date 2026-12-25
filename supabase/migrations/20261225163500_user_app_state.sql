create table public.user_app_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  farm_profile jsonb not null default 'null'::jsonb
    check (jsonb_typeof(farm_profile) in ('object', 'null')),
  wishlist text[] not null default '{}',
  cart jsonb not null default '[]'::jsonb
    check (jsonb_typeof(cart) = 'array'),
  demo_orders jsonb not null default '[]'::jsonb
    check (jsonb_typeof(demo_orders) = 'array'),
  updated_at timestamptz not null default now()
);

alter table public.user_app_state enable row level security;

revoke all on table public.user_app_state from public, anon, authenticated;
grant select, insert, update, delete on table public.user_app_state to authenticated;

create policy "users can read their own app state"
  on public.user_app_state for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "users can create their own app state"
  on public.user_app_state for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "users can update their own app state"
  on public.user_app_state for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "users can delete their own app state"
  on public.user_app_state for delete to authenticated
  using ((select auth.uid()) = user_id);

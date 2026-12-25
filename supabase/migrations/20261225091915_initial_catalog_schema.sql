-- Initial read-only catalog schema.
create table public.categories (
  id text primary key,
  name text not null,
  icon text not null default '',
  image text not null default '',
  subcategories jsonb not null default '[]'::jsonb
    check (jsonb_typeof(subcategories) = 'array'),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.companies (
  id text primary key,
  name text not null,
  mark text not null default '',
  region text not null default '',
  specialty text not null default '',
  since text not null default '',
  about text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id text primary key,
  name text not null,
  category_id text not null references public.categories (id),
  subcategory_id text not null default '',
  company_id text not null references public.companies (id),
  price numeric(12, 2) not null check (price >= 0),
  original_price numeric(12, 2) not null check (original_price >= price),
  crop_ids text[] not null default '{}',
  image text not null default '',
  description text not null default '',
  rating numeric(2, 1) not null default 0 check (rating between 0 and 5),
  review_count integer not null default 0 check (review_count >= 0),
  stock integer not null default 0 check (stock >= 0),
  is_new boolean not null default false,
  is_best_seller boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.schemes (
  id text primary key,
  name text not null,
  category text not null,
  category_name text not null,
  summary text not null,
  eligible_audience text not null,
  country text not null,
  location text not null,
  states text[] not null default '{}',
  application_url text not null,
  source_url text not null,
  last_verified date not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index products_category_active_idx
  on public.products (category_id, is_active);
create index products_company_active_idx
  on public.products (company_id, is_active);
create index products_subcategory_idx
  on public.products (subcategory_id);
create index schemes_country_category_idx
  on public.schemes (country, category, is_active);

alter table public.categories enable row level security;
alter table public.companies enable row level security;
alter table public.products enable row level security;
alter table public.schemes enable row level security;

create policy "public can read active categories"
  on public.categories for select to anon, authenticated
  using (is_active);
create policy "public can read active companies"
  on public.companies for select to anon, authenticated
  using (is_active);
create policy "public can read active products"
  on public.products for select to anon, authenticated
  using (is_active);
create policy "public can read active schemes"
  on public.schemes for select to anon, authenticated
  using (is_active);

revoke all on table
  public.categories,
  public.companies,
  public.products,
  public.schemes
from public, anon, authenticated;

grant select on table
  public.categories,
  public.companies,
  public.products,
  public.schemes
to anon, authenticated;

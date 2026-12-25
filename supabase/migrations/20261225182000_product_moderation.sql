alter table public.products
  add column if not exists moderation_status text not null default 'approved'
    check (moderation_status in ('pending', 'approved', 'rejected'));

create or replace function public.create_supplier_product(
  p_company_id text,
  p_name text,
  p_category_id text,
  p_subcategory_id text,
  p_price numeric,
  p_original_price numeric,
  p_stock integer,
  p_crop_ids text[],
  p_image text,
  p_description text
)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_product_id text := 'seller-' || replace(gen_random_uuid()::text, '-', '');
begin
  if not exists (
    select 1 from public.companies
    where id = p_company_id
      and owner_user_id = auth.uid()
      and approval_status = 'approved'
      and is_active
  ) then
    raise exception 'Only an approved supplier can create listings.';
  end if;
  if length(trim(coalesce(p_name, ''))) not between 2 and 120
    or p_price is null or p_price < 0
    or p_original_price is null or p_original_price < p_price
    or p_stock is null or p_stock < 0 or p_stock > 1000000
    or length(coalesce(p_description, '')) > 2000
    or not exists (
      select 1 from public.categories
      where id = p_category_id and is_active
    ) then
    raise exception 'Check the product name, category, price, stock, and description.';
  end if;

  insert into public.products (
    id, name, category_id, subcategory_id, company_id, price, original_price,
    crop_ids, image, description, rating, review_count, stock, is_new,
    is_best_seller, is_active, moderation_status
  )
  values (
    v_product_id, trim(p_name), p_category_id, coalesce(trim(p_subcategory_id), ''),
    p_company_id, p_price, p_original_price, coalesce(p_crop_ids, '{}'),
    coalesce(trim(p_image), ''), trim(coalesce(p_description, '')),
    0, 0, p_stock, true, false, false, 'pending'
  );
  return v_product_id;
end;
$$;

create or replace function public.update_supplier_product(
  p_product_id text,
  p_name text,
  p_category_id text,
  p_subcategory_id text,
  p_price numeric,
  p_original_price numeric,
  p_stock integer,
  p_crop_ids text[],
  p_image text,
  p_description text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if not exists (
    select 1
    from public.products p
    join public.companies c on c.id = p.company_id
    where p.id = p_product_id
      and c.owner_user_id = auth.uid()
      and c.approval_status = 'approved'
  ) then
    raise exception 'You cannot edit this product.';
  end if;
  if length(trim(coalesce(p_name, ''))) not between 2 and 120
    or p_price is null or p_price < 0
    or p_original_price is null or p_original_price < p_price
    or p_stock is null or p_stock < 0 or p_stock > 1000000
    or length(coalesce(p_description, '')) > 2000
    or not exists (
      select 1 from public.categories
      where id = p_category_id and is_active
    ) then
    raise exception 'Check the product name, category, price, stock, and description.';
  end if;

  update public.products
  set name = trim(p_name),
      category_id = p_category_id,
      subcategory_id = coalesce(trim(p_subcategory_id), ''),
      price = p_price,
      original_price = p_original_price,
      stock = p_stock,
      crop_ids = coalesce(p_crop_ids, '{}'),
      image = coalesce(trim(p_image), ''),
      description = trim(coalesce(p_description, '')),
      is_active = false,
      moderation_status = 'pending',
      updated_at = now()
  where id = p_product_id;
end;
$$;

create or replace function public.review_supplier_product(
  p_product_id text,
  p_approved boolean
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if not public.is_platform_admin() then
    raise exception 'Platform administrator access is required.';
  end if;
  update public.products
  set is_active = p_approved,
      moderation_status = case when p_approved then 'approved' else 'rejected' end,
      updated_at = now()
  where id = p_product_id;
  if not found then
    raise exception 'Product listing not found.';
  end if;
end;
$$;

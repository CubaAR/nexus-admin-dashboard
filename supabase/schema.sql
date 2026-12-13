-- ============================================================================
-- Nexus Admin Dashboard - Supabase PostgreSQL Schema & Row Level Security
-- ============================================================================
-- Run this script in the Supabase SQL Editor (Project -> SQL Editor).
-- All tables are strictly scoped to the authenticated user (`user_id`) via
-- Row Level Security (RLS). New accounts start with clean, empty tables.
-- ============================================================================

create extension if not exists pgcrypto;

-- Remove legacy demo auto-seed trigger and functions if previously installed.
drop trigger if exists on_auth_user_created_seed on auth.users;
drop function if exists public.handle_new_user_seed();
drop function if exists public.ensure_demo_seed();
drop function if exists public.seed_demo_workspace(uuid);

-- ----------------------------------------------------------------------------
-- 1. Shared updated_at trigger helper
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. Tables: products, customers, orders, order_items, user_settings
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  code text not null,
  name text not null check (char_length(trim(name)) between 2 and 80),
  sku text not null check (char_length(trim(sku)) between 2 and 32),
  category text not null check (char_length(trim(category)) between 2 and 40),
  description text not null check (char_length(trim(description)) between 8 and 300),
  price numeric(12, 2) not null check (price > 0 and price <= 1000000),
  stock integer not null check (stock >= 0 and stock <= 1000000),
  status text not null default 'Active' check (status in ('Active', 'Draft', 'Archived')),
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_user_code_unique unique (user_id, code)
);

create unique index if not exists products_user_sku_lower_unique_idx
  on public.products (user_id, lower(sku));

create index if not exists products_user_id_idx
  on public.products (user_id);

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  code text not null,
  name text not null check (char_length(trim(name)) >= 2),
  email text not null,
  phone text,
  registered_at date not null default current_date,
  status text not null default 'Active' check (status in ('Active', 'Inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_user_code_unique unique (user_id, code)
);

create unique index if not exists customers_user_email_lower_unique_idx
  on public.customers (user_id, lower(email));

create index if not exists customers_user_id_idx
  on public.customers (user_id);

drop trigger if exists set_customers_updated_at on public.customers;
create trigger set_customers_updated_at
  before update on public.customers
  for each row
  execute function public.set_updated_at();

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  order_number text not null,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null default '',
  order_date timestamptz not null default now(),
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  shipping numeric(12, 2) not null default 0 check (shipping >= 0),
  discount numeric(12, 2) not null default 0 check (discount >= 0),
  amount numeric(12, 2) not null check (amount >= 0),
  payment_method text not null,
  payment_status text not null check (payment_status in ('Paid', 'Pending', 'Refunded')),
  order_status text not null check (
    order_status in ('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled')
  ),
  shipping_address text not null,
  status_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_user_number_unique unique (user_id, order_number)
);

create index if not exists orders_user_date_idx
  on public.orders (user_id, order_date desc);

create index if not exists orders_customer_id_idx
  on public.orders (customer_id);

drop trigger if exists set_orders_updated_at on public.orders;
create trigger set_orders_updated_at
  before update on public.orders
  for each row
  execute function public.set_updated_at();

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  sku text not null,
  category text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  created_at timestamptz not null default now()
);

create index if not exists order_items_user_id_idx
  on public.order_items (user_id);

create index if not exists order_items_order_id_idx
  on public.order_items (order_id);

create index if not exists order_items_product_id_idx
  on public.order_items (product_id);

create table if not exists public.user_settings (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  display_name text not null default '',
  email text not null default '',
  role text not null default 'Admin',
  theme text not null default 'light' check (theme in ('light', 'dark')),
  notify_orders boolean not null default true,
  notify_products boolean not null default true,
  notify_customers boolean not null default true,
  locale text not null default 'en-IN',
  currency text not null default 'INR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_user_settings_updated_at on public.user_settings;
create trigger set_user_settings_updated_at
  before update on public.user_settings
  for each row
  execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.user_settings enable row level security;

-- Products policies
drop policy if exists "products_select_own" on public.products;
create policy "products_select_own"
  on public.products for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "products_insert_own" on public.products;
create policy "products_insert_own"
  on public.products for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "products_update_own" on public.products;
create policy "products_update_own"
  on public.products for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "products_delete_own" on public.products;
create policy "products_delete_own"
  on public.products for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Customers policies
drop policy if exists "customers_select_own" on public.customers;
create policy "customers_select_own"
  on public.customers for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "customers_insert_own" on public.customers;
create policy "customers_insert_own"
  on public.customers for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "customers_update_own" on public.customers;
create policy "customers_update_own"
  on public.customers for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "customers_delete_own" on public.customers;
create policy "customers_delete_own"
  on public.customers for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Orders policies
drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own"
  on public.orders for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "orders_insert_own" on public.orders;
create policy "orders_insert_own"
  on public.orders for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      customer_id is null
      or exists (
        select 1 from public.customers c
        where c.id = customer_id and c.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "orders_update_own" on public.orders;
create policy "orders_update_own"
  on public.orders for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      customer_id is null
      or exists (
        select 1 from public.customers c
        where c.id = customer_id and c.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "orders_delete_own" on public.orders;
create policy "orders_delete_own"
  on public.orders for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Order items policies
drop policy if exists "order_items_select_own" on public.order_items;
create policy "order_items_select_own"
  on public.order_items for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "order_items_insert_own" on public.order_items;
create policy "order_items_insert_own"
  on public.order_items for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = (select auth.uid())
    )
    and (
      product_id is null
      or exists (
        select 1 from public.products p
        where p.id = product_id and p.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "order_items_update_own" on public.order_items;
create policy "order_items_update_own"
  on public.order_items for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = (select auth.uid())
    )
  );

drop policy if exists "order_items_delete_own" on public.order_items;
create policy "order_items_delete_own"
  on public.order_items for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- User settings policies
drop policy if exists "user_settings_select_own" on public.user_settings;
create policy "user_settings_select_own"
  on public.user_settings for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "user_settings_insert_own" on public.user_settings;
create policy "user_settings_insert_own"
  on public.user_settings for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_settings_update_own" on public.user_settings;
create policy "user_settings_update_own"
  on public.user_settings for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_settings_delete_own" on public.user_settings;
create policy "user_settings_delete_own"
  on public.user_settings for delete
  to authenticated
  using ((select auth.uid()) = user_id);

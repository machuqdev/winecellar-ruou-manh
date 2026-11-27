-- WINECELLAR.VN Clone — Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor (Project -> SQL Editor -> New Query)

create extension if not exists "pgcrypto";

-- 1. Users table (supports custom JWT auth + role-based authorization)
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  full_name text not null,
  phone text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Products table (92+ spirits & wines)
create table if not exists public.products (
  id bigint primary key,
  name text not null,
  slug text not null unique,
  original_url text,
  image text not null,
  price bigint not null check (price >= 0),
  original_price bigint,
  producer text not null default '',
  producer_slug text not null default '',
  country text not null default '',
  abv text not null default '',
  volume text not null default '700ml',
  cask_number text,
  description text not null default '',
  in_stock boolean not null default true,
  badge text,
  on_sale boolean not null default false,
  categories text[] not null default '{}',
  spirit_type text not null default 'Single Malt Whisky',
  sku text not null default '',
  rating numeric(3,1) not null default 5.0,
  votes integer not null default 3,
  sort_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_producer on public.products(producer_slug);
create index if not exists idx_products_price on public.products(price);
create index if not exists idx_products_spirit_type on public.products(spirit_type);

-- 3. Orders table
create table if not exists public.orders (
  id text primary key,
  user_id uuid references public.users(id) on delete set null,
  customer_name text not null,
  phone text not null,
  email text,
  city text not null default 'Hà Nội',
  address text not null,
  delivery_method text not null default 'delivery' check (delivery_method in ('delivery', 'pickup')),
  pickup_store text,
  payment_method text not null default 'cod' check (payment_method in ('cod', 'bank')),
  note text,
  items jsonb not null default '[]'::jsonb,
  subtotal bigint not null default 0,
  discount bigint not null default 0,
  shipping_fee bigint not null default 0,
  total bigint not null default 0,
  coupon_code text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'shipping', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_status on public.orders(status);

-- 4. Promotional & Contact Leads table (#modalUuDai & /lien-he)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  message text,
  source text not null default 'modal_uu_dai',
  status text not null default 'new' check (status in ('new', 'contacted', 'converted')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.leads enable row level security;

-- Public read access to products catalog
drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  using (true);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

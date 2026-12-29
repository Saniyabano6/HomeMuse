-- Supabase schema. Run once in the SQL editor.
create table admins (user_id uuid primary key references auth.users);
alter table admins enable row level security;

create function is_admin() returns boolean language sql security definer set search_path = public
as $$ select exists(select 1 from admins where user_id = auth.uid()) $$;

create table products (
  id bigint generated always as identity primary key,
  name text not null, category text not null, description text,
  price int not null check (price > 0), mrp int not null,
  stock int not null default 0 check (stock >= 0),
  images text[] not null default '{}', active boolean not null default true,
  created_at timestamptz not null default now());

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  customer jsonb not null, total int not null,
  status text not null default 'pending'
    check (status in ('pending','paid','shipped','delivered','cancelled')),
  razorpay_order_id text, created_at timestamptz not null default now());

create table order_items (
  order_id uuid references orders on delete cascade,
  product_id bigint references products,
  qty int not null check (qty > 0), price int not null,
  primary key (order_id, product_id));

create table coupons (code text primary key, percent int not null check (percent between 1 and 90), active boolean default true);

alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table coupons enable row level security;

create policy "read products" on products for select using (active or is_admin());
create policy "admin products" on products for all using (is_admin()) with check (is_admin());
create policy "own orders" on orders for select using (user_id = auth.uid() or is_admin());
create policy "admin orders" on orders for update using (is_admin());
create policy "own items" on order_items for select using (
  exists(select 1 from orders o where o.id = order_id and (o.user_id = auth.uid() or is_admin())));
create policy "admin coupons" on coupons for all using (is_admin()) with check (is_admin());
-- Orders are inserted only by the server (service role key), which recalculates totals.

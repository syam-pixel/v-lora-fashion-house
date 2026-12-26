create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  product_id text not null check (char_length(product_id) between 1 and 120),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

grant select, insert, delete on public.wishlist_items to authenticated;
grant all on public.wishlist_items to service_role;

alter table public.wishlist_items enable row level security;

create policy "Customers read their own wishlist"
  on public.wishlist_items for select to authenticated
  using (user_id = auth.uid());

create policy "Customers add to their own wishlist"
  on public.wishlist_items for insert to authenticated
  with check (user_id = auth.uid());

create policy "Customers remove from their own wishlist"
  on public.wishlist_items for delete to authenticated
  using (user_id = auth.uid());
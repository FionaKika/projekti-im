-- Pricely schema for public product comparisons and moderated community reports.
-- Run in the Supabase SQL Editor. The app only uses a publishable key.

create table if not exists public.products (
  id text primary key,
  barcode text unique,
  name text not null,
  brand text not null,
  category text not null,
  amount text not null,
  image_url text
);

alter table public.products add column if not exists image_url text;

-- Ngarko fotot reale të paketimeve te ky bucket dhe ruaje URL-në publike te products.image_url.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Katalogu mbushet me produkte të verifikuara; barkodi vendoset kur konfirmohet.

create table if not exists public.price_reports (
  id uuid primary key default gen_random_uuid(),
  pronari_id uuid references auth.users(id) on delete cascade,
  product_id text not null references public.products(id),
  store_name text not null check (char_length(store_name) between 2 and 100),
  price numeric(10, 2) not null check (price > 0 and price < 100000),
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  evidence_path text,
  source_url text,
  expires_at date,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Fotot dhe koordinatat ruhen vetëm për shqyrtimin e raportimeve; burimet e ofertave mund të mos kenë GPS.
alter table public.products alter column barcode drop not null;
alter table public.price_reports alter column evidence_path drop not null;
alter table public.price_reports alter column latitude drop not null;
alter table public.price_reports alter column longitude drop not null;
alter table public.price_reports add column if not exists source_url text;
alter table public.price_reports add column if not exists expires_at date;

alter table public.price_reports add column if not exists pronari_id uuid references auth.users(id) on delete cascade;

create index if not exists price_reports_product_status_idx
  on public.price_reports (product_id, status, created_at desc);

alter table public.products enable row level security;
alter table public.price_reports enable row level security;

drop policy if exists "Public can read Pricely products" on public.products;
create policy "Public can read Pricely products"
  on public.products for select to anon, authenticated using (true);

drop policy if exists "Public can read approved price reports" on public.price_reports;
create policy "Public can read approved price reports"
  on public.price_reports for select to anon, authenticated using (status = 'approved');

drop policy if exists "Public can submit pending price reports" on public.price_reports;
drop policy if exists "Users can submit pending price reports" on public.price_reports;
create policy "Users can submit pending price reports"
  on public.price_reports for insert to authenticated
  with check (status = 'pending' and pronari_id = auth.uid());

grant select on public.products to anon, authenticated;
revoke select on table public.price_reports from public, anon, authenticated;
grant select (product_id, store_name, price, status, created_at, expires_at, source_url)
  on table public.price_reports to anon, authenticated;
grant insert on public.price_reports to authenticated;
revoke insert, update, delete on public.products from anon, authenticated;
revoke update, delete on public.price_reports from anon, authenticated;

-- Evidence stays private. Signed-in contributors may upload only into their own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('price-evidence', 'price-evidence', false, 5242880, array['image/jpeg'])
on conflict (id) do update set
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg'];

drop policy if exists "Submit Pricely price evidence" on storage.objects;
drop policy if exists "Users can submit Pricely price evidence" on storage.objects;
create policy "Users can submit Pricely price evidence"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'price-evidence'
    and (storage.foldername(name))[1] = auth.uid()::text
    and (storage.foldername(name))[2] = 'pending'
    and lower(storage.extension(name)) = 'jpg'
  );

grant usage on schema public to anon;
grant usage on schema storage to anon;
grant insert on storage.objects to authenticated;

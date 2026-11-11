
-- J6: Remove anonymous access and prepare report ownership

-- Add an owner to each price report
alter table public.price_reports
add column if not exists pronari_id uuid
references auth.users(id) on delete cascade;

-- Remove old J5 anonymous policies
drop policy if exists "Public can read Pricely products"
on public.products;

drop policy if exists "Public can read approved price reports"
on public.price_reports;

drop policy if exists "Public can submit pending price reports"
on public.price_reports;

drop policy if exists "Submit Pricely price evidence"
on storage.objects;

-- Remove anonymous permissions
revoke all on public.products from anon;
revoke all on public.price_reports from anon;
revoke insert on storage.objects from anon;

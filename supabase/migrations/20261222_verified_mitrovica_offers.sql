-- Store flyer prices with their source and expiry so expired offers disappear.
-- Run this migration in the Supabase SQL Editor for the Pricely project.
begin;

alter table public.price_reports
  alter column evidence_path drop not null;

alter table public.price_reports
  add column if not exists source_url text,
  add column if not exists expires_at date;

-- Keep the production schema aligned with the app's product image field.
alter table public.products
  add column if not exists image_url text;

-- Some products have no published GTIN; keep them searchable by name without inventing a barcode.
alter table public.products
  alter column barcode drop not null;

-- Publicly sourced offers do not belong to a signed-in contributor.
alter table public.price_reports
  alter column pronari_id drop not null;

-- Contributor coordinates and evidence remain private; the client reads only safe offer columns.
revoke select on table public.price_reports from public, anon, authenticated;
grant select (product_id, store_name, price, status, created_at, expires_at, source_url)
  on table public.price_reports to anon, authenticated;

-- Keep product categories in Albanian.
update public.products
set category = 'Pastrimi'
where category = 'Shtëpi';

-- Clear any old package photo attached to the six catalogue rows being reused.
update public.products
set image_url = null
where id in ('coffee', 'detergent', 'milk', 'olive-oil', 'pasta', 'shampoo');

-- Retire five old, unverified reports without deleting their records.
update public.price_reports
set status = 'rejected'
where status = 'pending'
  and id in (
    '80d32c8c-ff6f-4c1c-97b2-52a55cc53d8b',
    '0eb9dfdc-2b61-418b-8431-420dc8866c0a',
    '8fd7fe73-83ef-4efa-a7c1-399eaed88f84',
    'c8ea56dc-71f0-443e-a0df-9486fbcb17e2',
    '59fd532e-1cf6-4e55-9bd2-a4b9c3ec7817'
  );

insert into public.products (id, barcode, name, brand, category, amount, image_url)
values
  ('naimi-pete-pite-500g', '3905462990111', 'Petë për pite', 'Naimi', 'Ushqime', '500 g', null),
  ('jaffa-munchmallow-classic-105g', '8600114000020', 'Munchmallow klasik', 'Jaffa', 'Ëmbëlsira', '105 g', null),
  ('banini-trik-mix-300g', '8600462020954', 'Trik Mix', 'Banini', 'Ushqime', '300 g', null),
  ('sour-patch-kids-80g', '7622210442789', 'Karamele Sour Patch Kids', 'Sour Patch', 'Ëmbëlsira', '80 g', null),
  ('head-shoulders-menthol-fresh-250ml', '8700216307734', 'Shampo Menthol Fresh', 'Head & Shoulders', 'Kujdes personal', '250 ml', null),
  ('perwoll-color-1l', '8690572412282', 'Detergjent rrobash për ngjyra', 'Perwoll', 'Pastrimi', '1 L', null),
  ('perwoll-black-1l', '8690572412275', 'Detergjent rrobash për të zeza', 'Perwoll', 'Pastrimi', '1 L', null),
  ('lenor-spring-awakening-1491ml', '8700216724074', 'Zbutës rrobash Spring Awakening', 'Lenor', 'Pastrimi', '1.491 L', null),
  ('colgate-maxfresh-cool-mint-100ml', '8718951291010', 'Pastë dhëmbësh MaxFresh Cool Mint', 'Colgate', 'Kujdes personal', '100 ml', null),
  ('zvijezda-margarine-250g', '3858882210102', 'Margarinë tavoline', 'Zvijezda', 'Ushqime', '250 g', null),
  ('vipa-maxi-sweet-spice-115g', '3905350811009', 'Çipsa Sweet & Spice', 'Vipa Maxi', 'Ushqime', '115 g', null),
  ('vipa-maxi-chilli-lime-115g', '3905350810989', 'Çipsa Chilli & Lime', 'Vipa Maxi', 'Ushqime', '115 g', null),
  ('novi-hazelnut-chocolate-110g', '8006380213803', 'Çokollatë me lajthi', 'Novi', 'Ëmbëlsira', '110 g', null),
  ('ovako-perfetta-chicken-pate-95g', '3870114001708', 'Pashtetë pule', 'Perfetta', 'Ushqime', '95 g', null),
  ('golden-phoenix-fries-1kg', '6154000325695', 'Pomfrit i ngrirë', 'Golden Phoenix', 'Ushqime', '1 kg', null),
  ('bifa-keks-oval-lemon-180g', '8690562041928', 'Kek me mbushje limoni', 'Bifa', 'Ëmbëlsira', '180 g', null),
  ('ulker-potibor-cokokrem-229g', '8690504013402', 'Biskota Pötibör me krem çokollate', 'Ülker', 'Ëmbëlsira', '229 g', null),
  ('etc-pasta-500g', null, 'Makarona', '', 'Ushqime', '500 g', null),
  ('etc-tea-800g', null, 'Çaj', '', 'Pije', '800 g', null),
  ('etc-salt-900g', null, 'Kripë', '', 'Ushqime', '900 g', null),
  ('etc-cleaner-700ml', null, 'Detergjent pastrimi', '', 'Pastrimi', '700 ml', null),
  ('etc-bathroom-cleaner-650ml', null, 'Detergjent për banjo', '', 'Pastrimi', '650 ml', null),
  ('etc-chocolate-biscuits-170g', null, 'Biskota me çokollatë', '', 'Ëmbëlsira', '170 g', null),
  ('etc-napkins-28x28cm', null, 'Peceta tavoline', '', 'Produkte shtëpiake', '28 × 28 cm', null),
  -- Reuse the six legacy row IDs so existing saved references keep resolving.
  ('coffee', null, 'Makarona spirale', 'Ibudget', 'Ushqime', '400 g', null),
  ('detergent', null, 'Sprej për xhama', 'Koral', 'Pastrimi', '750 ml', null),
  ('milk', null, 'Krahë pule', 'Happy Chicken', 'Ushqime', '1 kg', null),
  ('olive-oil', null, 'Letër kuzhine', 'Paloma', 'Produkte shtëpiake', '2 role', null),
  ('pasta', null, 'Nuggets pule', 'Fresh Farm', 'Ushqime', '460 g', null),
  ('shampoo', null, 'Çipsa', 'Crunchips', 'Ushqime', '130 g', null)
on conflict (id) do update set
  barcode = excluded.barcode,
  name = excluded.name,
  brand = excluded.brand,
  category = excluded.category,
  amount = excluded.amount;

insert into public.price_reports (
  id, product_id, store_name, price, latitude, longitude, evidence_path,
  status, source_url, expires_at
)
values
  ('20000000-0000-4000-8000-000000000001', 'naimi-pete-pite-500g', 'Durmart Mitrovicë', 0.75, 42.86351, 20.84920, null, 'approved', 'https://fletushkat.online/en/oferta/01MA308235ZWKR5PGV9GQT2JMX', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000002', 'jaffa-munchmallow-classic-105g', 'Durmart Mitrovicë', 0.59, 42.86351, 20.84920, null, 'approved', 'https://www.fletushkat.online/sq/dyqane/01M18JWVHEA47ADQP1M5EPT3RC', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000003', 'banini-trik-mix-300g', 'Durmart Mitrovicë', 0.99, 42.86351, 20.84920, null, 'approved', 'https://www.fletushkat.online/sq/dyqane/01M18JWVHEA47ADQP1M5EPT3RC', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000004', 'sour-patch-kids-80g', 'Durmart Mitrovicë', 0.49, 42.86351, 20.84920, null, 'approved', 'https://www.fletushkat.online/sq/dyqane/01M18JWVHEA47ADQP1M5EPT3RC', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000005', 'head-shoulders-menthol-fresh-250ml', 'Durmart Mitrovicë', 1.99, 42.86351, 20.84920, null, 'approved', 'https://www.fletushkat.online/sq/dyqane/01M18JWVHEA47ADQP1M5EPT3RC', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000006', 'perwoll-color-1l', 'Interex Mitrovicë', 1.49, 42.89300, 20.87346, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M04EE41RC42FG85ZNV3AYB72', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000007', 'perwoll-black-1l', 'Interex Mitrovicë', 1.49, 42.89300, 20.87346, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M04EE41RC42FG85ZNV3AYB72', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000008', 'lenor-spring-awakening-1491ml', 'Interex Mitrovicë', 1.99, 42.89300, 20.87346, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M04EE41RC42FG85ZNV3AYB72', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000009', 'colgate-maxfresh-cool-mint-100ml', 'Interex Mitrovicë', 0.79, 42.89300, 20.87346, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M04EE41RC42FG85ZNV3AYB72', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000010', 'zvijezda-margarine-250g', 'Meridian Express Mitrovicë', 0.75, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01KZQ4HKYJMEYXN18BMVY1GVF3', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000011', 'vipa-maxi-sweet-spice-115g', 'Emona Center Mitrovicë', 0.69, 42.88957, 20.86943, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M18JWVYE6W8GF7JVXBWP1XDP', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000012', 'vipa-maxi-chilli-lime-115g', 'Emona Center Mitrovicë', 0.69, 42.88957, 20.86943, null, 'approved', 'https://www.fletushkat.online/en/dyqane/01M18JWVYE6W8GF7JVXBWP1XDP', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000013', 'novi-hazelnut-chocolate-110g', 'Meridian Express Mitrovicë', 1.39, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA24Q27BNSTTNB3STWF2193P', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000014', 'ovako-perfetta-chicken-pate-95g', 'Meridian Express Mitrovicë', 0.69, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA24KZGA9CYM5182A2B7WEH6', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000015', 'golden-phoenix-fries-1kg', 'Emona Center Mitrovicë', 0.99, 42.88957, 20.86943, null, 'approved', 'https://fletushkat.online/sq/oferta/01MA5PMGGNHS8AWX4DNCD13XEZ', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000016', 'bifa-keks-oval-lemon-180g', 'Emona Center Mitrovicë', 0.89, 42.88957, 20.86943, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MAA6W2SP08J5B6GDKM7WSQ21', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000017', 'ulker-potibor-cokokrem-229g', 'Emona Center Mitrovicë', 0.99, 42.88957, 20.86943, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MAA6W2S2DMKDBV0VHT55WAG8', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000018', 'etc-pasta-500g', 'ETC Mitrovicë', 0.79, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/894ea899-1dd6-49a4-aef1-71339e38ddcb', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000019', 'etc-tea-800g', 'ETC Mitrovicë', 6.59, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/a3ea8d53-035b-4646-a9d7-740b7f718a49', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000020', 'etc-salt-900g', 'ETC Mitrovicë', 0.39, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/e109f7a5-245e-43f9-8708-71f0366b81b4', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000021', 'etc-cleaner-700ml', 'ETC Mitrovicë', 2.49, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/ed5e9945-49de-4981-90f7-5611296f56a6', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000022', 'etc-bathroom-cleaner-650ml', 'ETC Mitrovicë', 0.99, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/01609c94-7af1-4d7c-a08a-03a7e150ddc0', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000023', 'etc-chocolate-biscuits-170g', 'ETC Mitrovicë', 0.99, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/d6b6db1f-7aa2-4caa-85e4-11be541bf436', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000024', 'etc-napkins-28x28cm', 'ETC Mitrovicë', 0.29, 42.89395, 20.87277, null, 'approved', 'https://www.harxhi.com/produkti/41d23c80-6050-4ed3-ac6c-1eaddbad9820', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000025', 'coffee', 'Interex Mitrovicë', 0.29, 42.89300, 20.87346, null, 'approved', 'https://fletushkat.online/sq/oferta/01MA2VGD2NMMYVMPVWPGA88R3S', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000026', 'detergent', 'Meridian Express Mitrovicë', 0.89, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA24ZV70XXP6710K6WHFNYFF', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000027', 'milk', 'Meridian Express Mitrovicë', 2.49, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA24H229TP6SR770ENNHSPA9', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000028', 'olive-oil', 'Meridian Express Mitrovicë', 0.69, 42.88357, 20.87108, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA24ZV6PHE10Y5PB038C5MYG', '2026-12-23'),
  ('20000000-0000-4000-8000-000000000029', 'pasta', 'Emona Center Mitrovicë', 0.99, 42.88957, 20.86943, null, 'approved', 'https://www.fletushkat.online/sq/oferta/01MA2Y9X8BTMRDK15VGTFKJEGN', '2026-12-24'),
  ('20000000-0000-4000-8000-000000000030', 'shampoo', 'Meridian Express Mitrovicë', 0.79, 42.88357, 20.87108, null, 'approved', 'https://fletushkat.online/en/oferta/01MA256R7780HYRB7YW9XWSW3G', '2026-12-23')
on conflict (id) do update set
  product_id = excluded.product_id,
  store_name = excluded.store_name,
  price = excluded.price,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  status = excluded.status,
  source_url = excluded.source_url,
  expires_at = excluded.expires_at;

commit;

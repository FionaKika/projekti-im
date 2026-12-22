-- Add sourced product photos and the published pre-sale price to the 30 offers.
-- Run this migration in the Supabase SQL Editor for the Pricely project.
begin;

alter table public.price_reports
  add column if not exists regular_price numeric(10, 2);

grant select (product_id, store_name, price, regular_price, status, created_at, expires_at, source_url)
  on table public.price_reports to anon, authenticated;

update public.price_reports as report
set regular_price = offer.regular_price
from (values
  ('20000000-0000-4000-8000-000000000001'::uuid, 1.19::numeric),
  ('20000000-0000-4000-8000-000000000002'::uuid, 0.95::numeric),
  ('20000000-0000-4000-8000-000000000003'::uuid, 1.59::numeric),
  ('20000000-0000-4000-8000-000000000004'::uuid, 0.89::numeric),
  ('20000000-0000-4000-8000-000000000005'::uuid, 3.99::numeric),
  ('20000000-0000-4000-8000-000000000006'::uuid, 3.59::numeric),
  ('20000000-0000-4000-8000-000000000007'::uuid, 3.59::numeric),
  ('20000000-0000-4000-8000-000000000008'::uuid, 4.79::numeric),
  ('20000000-0000-4000-8000-000000000009'::uuid, 2.28::numeric),
  ('20000000-0000-4000-8000-000000000010'::uuid, 1.19::numeric),
  ('20000000-0000-4000-8000-000000000011'::uuid, 1.25::numeric),
  ('20000000-0000-4000-8000-000000000012'::uuid, 1.25::numeric),
  ('20000000-0000-4000-8000-000000000013'::uuid, 2.19::numeric),
  ('20000000-0000-4000-8000-000000000014'::uuid, 1.09::numeric),
  ('20000000-0000-4000-8000-000000000015'::uuid, 1.99::numeric),
  ('20000000-0000-4000-8000-000000000016'::uuid, 1.59::numeric),
  ('20000000-0000-4000-8000-000000000017'::uuid, 1.79::numeric),
  ('20000000-0000-4000-8000-000000000018'::uuid, 0.99::numeric),
  ('20000000-0000-4000-8000-000000000019'::uuid, 7.59::numeric),
  ('20000000-0000-4000-8000-000000000020'::uuid, 0.55::numeric),
  ('20000000-0000-4000-8000-000000000021'::uuid, 3.79::numeric),
  ('20000000-0000-4000-8000-000000000022'::uuid, 1.19::numeric),
  ('20000000-0000-4000-8000-000000000023'::uuid, 1.29::numeric),
  ('20000000-0000-4000-8000-000000000024'::uuid, 0.39::numeric),
  ('20000000-0000-4000-8000-000000000025'::uuid, 0.69::numeric),
  ('20000000-0000-4000-8000-000000000026'::uuid, 1.49::numeric),
  ('20000000-0000-4000-8000-000000000027'::uuid, 4.29::numeric),
  ('20000000-0000-4000-8000-000000000028'::uuid, 1.59::numeric),
  ('20000000-0000-4000-8000-000000000029'::uuid, 2.09::numeric),
  ('20000000-0000-4000-8000-000000000030'::uuid, 1.39::numeric)
) as offer(id, regular_price)
where report.id = offer.id;

update public.products as product
set image_url = photo.image_url
from (values
  ('naimi-pete-pite-500g', 'https://fletushkat.online/storage/flyers/479/offers/005/40270-1024.webp'),
  ('jaffa-munchmallow-classic-105g', 'https://fletushkat.online/storage/flyers/479/offers/007/40304-640.webp'),
  ('banini-trik-mix-300g', 'https://fletushkat.online/storage/flyers/479/offers/008/40344-640.webp'),
  ('sour-patch-kids-80g', 'https://fletushkat.online/storage/flyers/479/offers/007/40308-640.webp'),
  ('head-shoulders-menthol-fresh-250ml', 'https://fletushkat.online/storage/flyers/479/offers/010/40378-320.webp'),
  ('perwoll-color-1l', 'https://www.fmcgstore.com/content/images/thumbs/015/0150455_x-perwoll-sivi-camasir-deterjani-1-lt-16-yikama-renkli_550.png'),
  ('perwoll-black-1l', 'https://cdn-s3.pttavm.com/pimages/592/365/506/63ce8850d924e.jpg'),
  ('lenor-spring-awakening-1491ml', 'https://www.lagunahigienia.hu/shop_ordered/35662/pic/Termekek/8700216724074.jpg'),
  ('colgate-maxfresh-cool-mint-100ml', 'https://fletushkat.online/storage/flyers/503/offers/005/42360-320.webp'),
  ('zvijezda-margarine-250g', 'https://fletushkat.online/storage/flyers/472/offers/002/39582-320.webp'),
  ('vipa-maxi-sweet-spice-115g', 'https://fletushkat.online/storage/flyers/449/offers/016/40712-1024.webp'),
  ('vipa-maxi-chilli-lime-115g', 'https://fletushkat.online/storage/flyers/449/offers/016/40712-1024.webp'),
  ('novi-hazelnut-chocolate-110g', 'https://fletushkat.online/storage/flyers/472/offers/004/39635-320.webp'),
  ('ovako-perfetta-chicken-pate-95g', 'https://fletushkat.online/storage/flyers/472/offers/003/39616-320.webp'),
  ('golden-phoenix-fries-1kg', 'https://fletushkat.online/storage/flyers/449/offers/034/41740-1600.webp'),
  ('bifa-keks-oval-lemon-180g', 'https://fletushkat.online/storage/flyers/449/offers/039/42228-1024.webp'),
  ('ulker-potibor-cokokrem-229g', 'https://fletushkat.online/storage/flyers/449/offers/039/42226-1600.webp'),
  ('etc-pasta-500g', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797598876446-pasta%2520500gr.webp&w=384&q=75'),
  ('etc-tea-800g', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797589119889-caj%2520800gr.webp&w=384&q=75'),
  ('etc-salt-900g', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797598920422-kripe%2520900gr.webp&w=384&q=75'),
  ('etc-cleaner-700ml', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797597695383-detergjent%2520pastrimi%2520700ml.webp&w=384&q=75'),
  ('etc-bathroom-cleaner-650ml', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797597673585-detergjent%2520per%2520banjo%2520650ml.webp&w=384&q=75'),
  ('etc-chocolate-biscuits-170g', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797598214317-biskota%2520me%2520cokollate%2520170gr.webp&w=384&q=75'),
  ('etc-napkins-28x28cm', 'https://www.harxhi.com/_next/image?url=https%3A%2F%2Fjxiapmmoctieqiegnsuc.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2Fflyer-crops%2Fmanual%2F2026-12-18%2F1797598722496-salveta%252028x28cm.webp&w=384&q=75'),
  ('coffee', 'https://fletushkat.online/storage/flyers/475/offers/004/39850-320.webp'),
  ('detergent', 'https://fletushkat.online/storage/flyers/472/offers/006/39661-320.webp'),
  ('milk', 'https://fletushkat.online/storage/flyers/472/offers/002/39597-320.webp'),
  ('olive-oil', 'https://fletushkat.online/storage/flyers/472/offers/006/39660-320.webp'),
  ('pasta', 'https://fletushkat.online/storage/flyers/449/offers/010/40077-1024.webp'),
  ('shampoo', 'https://fletushkat.online/storage/flyers/472/offers/007/39673-320.webp')
) as photo(id, image_url)
where product.id = photo.id;

commit;

-- 1) Yorumlara puan sütunu ekle (1 ile 5 arası, zorunlu)
alter table public.yorumlar
  add column puan smallint not null check (puan between 1 and 5);

-- 2) Her şirketin ortalamasını hesaplayan görünüm
create view public.sirket_puanlari
with (security_invoker = true) as
select
  sirket_id,
  round(avg(puan), 1) as ortalama,
  count(*) as sayi
from public.yorumlar
group by sirket_id;

-- 3) Ortalamaları herkes okuyabilsin
grant select on public.sirket_puanlari to anon, authenticated;

-- 4) Supabase yeni sütunu hemen tanısın
notify pgrst, 'reload schema';

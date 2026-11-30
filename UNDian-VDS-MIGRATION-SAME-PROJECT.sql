-- UNDian VDS - MIGRASI AMAN KE PROJECT SUPABASE VDS YANG SUDAH ADA
-- Jalankan di SQL Editor project VDS (gmpedvbzmgrpwsgsyszj).
-- Tidak membuat/mengubah auth.users atau public.profiles milik VDS.
-- Semua tabel aplikasi Undian menggunakan prefix undian_.

create extension if not exists pgcrypto;

-- Hak akses hanya memakai dua role VDS yang sudah ada: admin dan user.
-- Tidak membuat tabel profiles atau role khusus Undian.
-- admin: akses penuh termasuk hapus. user: baca/tambah/edit, tanpa hak hapus.
create or replace function public.undian_is_active_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.active is distinct from false
      and lower(coalesce(p.role, '')) in ('admin', 'user')
  );
$$;

create or replace function public.undian_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.active is distinct from false
      and lower(coalesce(p.role, '')) = 'admin'
  );
$$;

revoke all on function public.undian_is_active_user() from public;
revoke all on function public.undian_is_admin() from public;
grant execute on function public.undian_is_active_user() to authenticated;
grant execute on function public.undian_is_admin() to authenticated;

create table if not exists public.undian_prize_groups (
  id integer primary key,
  name text not null
);
create table if not exists public.undian_prizes (
  no integer primary key check (no between 1 and 120),
  group_id integer not null references public.undian_prize_groups(id),
  prize text not null
);
create table if not exists public.undian_winners (
  prize_no integer primary key references public.undian_prizes(no) on delete cascade,
  coupon text not null default '',
  winner_name text not null default '',
  phone text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
create table if not exists public.undian_audience_publication (
  id integer primary key default 1 check (id = 1),
  payload jsonb not null default '{"mode":"blank"}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

alter table public.undian_prize_groups enable row level security;
alter table public.undian_prizes enable row level security;
alter table public.undian_winners enable row level security;
alter table public.undian_audience_publication enable row level security;

-- Hapus policy lama hanya pada tabel undian_ agar migrasi bisa diulang aman.
drop policy if exists undian_staff_read_groups on public.undian_prize_groups;
drop policy if exists undian_staff_insert_groups on public.undian_prize_groups;
drop policy if exists undian_staff_update_groups on public.undian_prize_groups;
drop policy if exists undian_admin_delete_groups on public.undian_prize_groups;
create policy undian_staff_read_groups on public.undian_prize_groups for select to authenticated using (public.undian_is_active_user());
create policy undian_staff_insert_groups on public.undian_prize_groups for insert to authenticated with check (public.undian_is_active_user());
create policy undian_staff_update_groups on public.undian_prize_groups for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_admin_delete_groups on public.undian_prize_groups for delete to authenticated using (public.undian_is_admin());

drop policy if exists undian_staff_read_prizes on public.undian_prizes;
drop policy if exists undian_staff_insert_prizes on public.undian_prizes;
drop policy if exists undian_staff_update_prizes on public.undian_prizes;
drop policy if exists undian_admin_delete_prizes on public.undian_prizes;
create policy undian_staff_read_prizes on public.undian_prizes for select to authenticated using (public.undian_is_active_user());
create policy undian_staff_insert_prizes on public.undian_prizes for insert to authenticated with check (public.undian_is_active_user());
create policy undian_staff_update_prizes on public.undian_prizes for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_admin_delete_prizes on public.undian_prizes for delete to authenticated using (public.undian_is_admin());

drop policy if exists undian_staff_read_winners on public.undian_winners;
drop policy if exists undian_staff_insert_winners on public.undian_winners;
drop policy if exists undian_staff_update_winners on public.undian_winners;
drop policy if exists undian_admin_delete_winners on public.undian_winners;
create policy undian_staff_read_winners on public.undian_winners for select to authenticated using (public.undian_is_active_user());
create policy undian_staff_insert_winners on public.undian_winners for insert to authenticated with check (public.undian_is_active_user());
create policy undian_staff_update_winners on public.undian_winners for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_admin_delete_winners on public.undian_winners for delete to authenticated using (public.undian_is_admin());

drop policy if exists undian_public_read_publication on public.undian_audience_publication;
drop policy if exists undian_staff_insert_publication on public.undian_audience_publication;
drop policy if exists undian_staff_update_publication on public.undian_audience_publication;
create policy undian_public_read_publication on public.undian_audience_publication for select to anon, authenticated using (id = 1);
create policy undian_staff_insert_publication on public.undian_audience_publication for insert to authenticated with check (public.undian_is_active_user());
create policy undian_staff_update_publication on public.undian_audience_publication for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());

insert into public.undian_prize_groups (id,name) values
(1,'Kelompok 1'),(2,'Kelompok 2'),(3,'Kelompok 3'),(4,'Kelompok 4'),(5,'Kelompok 5'),(6,'Kelompok 6'),(7,'Kelompok 7'),(8,'Kelompok 8'),(9,'Kelompok 9'),(10,'Kelompok 10'),(11,'Kelompok 11'),(12,'Kelompok 12'),(13,'Kelompok 13'),(14,'Kelompok 14'),(15,'Kelompok 15')
on conflict (id) do nothing;

insert into public.undian_prizes (no,group_id,prize) values
(1,1,'1 UNIT MOBIL HONDA BRIO'),(2,2,'1 UNIT MOBIL DAIHATSU AYLA'),(3,2,'1 UNIT HONDA SCOOPY'),(4,3,'1 UNIT HONDA GENEO'),(5,3,'1 UNIT HONDA BEAT'),(6,3,'1 UNIT HONDA BEAT'),(7,4,'1 UNIT TV 55" LED'),(8,4,'1 UNIT ASUS VIVOBOOK'),(9,4,'1 UNIT ASUS VIVOBOOK'),(10,5,'1 UNIT ASUS VIVOBOOK'),(11,5,'1 UNIT VIVO SERI Y'),(12,5,'1 UNIT VIVO SERI Y'),(13,5,'1 UNIT VIVO SERI Y'),(14,6,'1 UNIT OPPO SERI A'),(15,6,'1 UNIT OPPO SERI A'),(16,6,'1 UNIT OPPO SERI A'),(17,6,'1 UNIT VIVO SERI Y'),(18,6,'1 UNIT VIVO SERI Y'),(19,7,'1 UNIT OPPO SERI A'),(20,7,'1 UNIT OPPO SERI A'),(21,7,'1 UNIT SMART WATCH'),(22,7,'1 UNIT SMART WATCH'),(23,7,'1 UNIT SMART WATCH'),(24,7,'1 UNIT SMART WATCH'),(25,7,'1 UNIT SMART WATCH'),(26,7,'1 UNIT SMART WATCH'),(27,7,'1 UNIT SMART WATCH'),(28,7,'1 UNIT SMART WATCH'),(29,8,'1 UNIT SMART WATCH'),(30,8,'1 UNIT SMART WATCH'),(31,8,'1 UNIT IONA TERMOS 5 LITER'),(32,8,'1 UNIT IONA TERMOS 5 LITER'),(33,8,'1 UNIT IONA TERMOS 5 LITER'),(34,8,'1 UNIT IONA TERMOS 5 LITER'),(35,9,'1 UNIT IONA TERMOS 5 LITER'),(36,9,'1 UNIT IONA TERMOS 5 LITER'),(37,9,'1 UNIT IONA TERMOS 5 LITER'),(38,9,'1 UNIT IONA TERMOS 5 LITER'),(39,9,'1 UNIT IONA TERMOS 5 LITER'),(40,9,'1 UNIT IONA TERMOS 5 LITER'),(41,10,'1 UNIT IONA TERMOS 5 LITER'),(42,10,'1 UNIT IONA TERMOS 5 LITER'),(43,10,'1 UNIT IONA TERMOS 5 LITER'),(44,10,'1 UNIT IONA TERMOS 5 LITER'),(45,10,'1 UNIT IONA TERMOS 5 LITER'),(46,10,'1 UNIT BLENDER'),(47,11,'1 UNIT BLENDER'),(48,11,'1 UNIT BLENDER'),(49,11,'1 UNIT BLENDER'),(50,11,'1 UNIT BLENDER'),(51,12,'1 UNIT BLENDER'),(52,12,'1 UNIT BLENDER'),(53,12,'1 UNIT BLENDER'),(54,12,'1 UNIT BLENDER'),(55,12,'1 UNIT BLENDER'),(56,12,'1 UNIT BLENDER'),(57,12,'1 UNIT BLENDER'),(58,12,'1 UNIT BLENDER'),(59,12,'1 UNIT BLENDER'),(60,12,'1 UNIT BLENDER'),(61,12,'1 UNIT BLENDER'),(62,12,'1 UNIT BLENDER'),(63,12,'1 UNIT BLENDER'),(64,12,'1 UNIT BLENDER'),(65,12,'1 UNIT BLENDER'),(66,13,'1 UNIT BLENDER'),(67,13,'1 UNIT BLENDER'),(68,13,'1 UNIT BLENDER'),(69,13,'1 UNIT BLENDER'),(70,13,'1 UNIT BLENDER'),(71,13,'1 UNIT MAGIC COM'),(72,13,'1 UNIT MAGIC COM'),(73,13,'1 UNIT MAGIC COM'),(74,13,'1 UNIT MAGIC COM'),(75,13,'1 UNIT MAGIC COM'),(76,13,'1 UNIT MAGIC COM'),(77,13,'1 UNIT MAGIC COM'),(78,13,'1 UNIT MAGIC COM'),(79,13,'1 UNIT MAGIC COM'),(80,13,'1 UNIT MAGIC COM'),(81,14,'1 UNIT MAGIC COM'),(82,14,'1 UNIT MAGIC COM'),(83,14,'1 UNIT MAGIC COM'),(84,14,'1 UNIT MAGIC COM'),(85,14,'1 UNIT MAGIC COM'),(86,14,'1 UNIT MAGIC COM'),(87,14,'1 UNIT MAGIC COM'),(88,14,'1 UNIT MAGIC COM'),(89,14,'1 UNIT MAGIC COM'),(90,14,'1 UNIT MAGIC COM'),(91,14,'1 UNIT MAGIC COM'),(92,14,'1 UNIT MAGIC COM'),(93,14,'1 UNIT MAGIC COM'),(94,14,'1 UNIT MAGIC COM'),(95,14,'1 UNIT MAGIC COM'),(96,14,'1 UNIT KIPAS ANGIN'),(97,14,'1 UNIT KIPAS ANGIN'),(98,14,'1 UNIT KIPAS ANGIN'),(99,14,'1 UNIT KIPAS ANGIN'),(100,14,'1 UNIT KIPAS ANGIN'),(101,15,'1 UNIT KIPAS ANGIN'),(102,15,'1 UNIT KIPAS ANGIN'),(103,15,'1 UNIT KIPAS ANGIN'),(104,15,'1 UNIT KIPAS ANGIN'),(105,15,'1 UNIT KIPAS ANGIN'),(106,15,'1 UNIT KIPAS ANGIN'),(107,15,'1 UNIT KIPAS ANGIN'),(108,15,'1 UNIT KIPAS ANGIN'),(109,15,'1 UNIT KIPAS ANGIN'),(110,15,'1 UNIT KIPAS ANGIN'),(111,15,'1 UNIT KIPAS ANGIN'),(112,15,'1 UNIT KIPAS ANGIN'),(113,15,'1 UNIT KIPAS ANGIN'),(114,15,'1 UNIT KIPAS ANGIN'),(115,15,'1 UNIT KIPAS ANGIN'),(116,15,'1 UNIT KIPAS ANGIN'),(117,15,'1 UNIT KIPAS ANGIN'),(118,15,'1 UNIT KIPAS ANGIN'),(119,15,'1 UNIT KIPAS ANGIN'),(120,15,'1 UNIT KIPAS ANGIN')
on conflict (no) do nothing;

insert into public.undian_audience_publication (id,payload)
values (1,'{"mode":"blank"}'::jsonb)
on conflict (id) do nothing;


-- Hak SQL dasar. RLS di atas tetap menjadi pembatas utama tiap operasi.
grant select, insert, update, delete on public.undian_prize_groups to authenticated;
grant select, insert, update, delete on public.undian_prizes to authenticated;
grant select, insert, update, delete on public.undian_winners to authenticated;
grant select, insert, update on public.undian_audience_publication to authenticated;
grant select on public.undian_audience_publication to anon;

-- Aktifkan Realtime hanya untuk snapshot hasil yang sudah dipublikasikan.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'undian_audience_publication'
  ) then
    alter publication supabase_realtime add table public.undian_audience_publication;
  end if;
end $$;

-- Catatan: jangan jalankan SQL starter Undian versi project baru pada project VDS.
-- Jangan pernah menaruh service_role/secret key di file HTML atau browser.

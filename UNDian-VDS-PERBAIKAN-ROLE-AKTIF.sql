-- PERBAIKAN KEAMANAN UNDian VDS
-- Jalankan pada project Supabase VDS yang sama, setelah memastikan project benar.
-- Tidak membuat/mengubah public.profiles dan tidak mengubah data hadiah/pemenang.
-- Hanya role VDS 'admin' dan 'user' yang aktif yang diizinkan.

begin;

-- Akun hanya dianggap aktif jika active benar-benar TRUE.
create or replace function public.undian_is_active_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.active is true
      and lower(coalesce(p.role, '')) in ('admin', 'user')
  );
$$;

-- Hak khusus admin hanya untuk role VDS admin yang aktif.
create or replace function public.undian_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.active is true
      and lower(coalesce(p.role, '')) = 'admin'
  );
$$;

revoke all on function public.undian_is_active_user() from public;
revoke all on function public.undian_is_admin() from public;
grant execute on function public.undian_is_active_user() to authenticated;
grant execute on function public.undian_is_admin() to authenticated;

-- Rebuild policies with names matching the actual VDS roles.
-- admin + user: SELECT / INSERT / UPDATE.
-- admin only: DELETE.
-- This only touches policies on the four undian_* tables.

drop policy if exists undian_staff_read_groups on public.undian_prize_groups;
drop policy if exists undian_staff_insert_groups on public.undian_prize_groups;
drop policy if exists undian_staff_update_groups on public.undian_prize_groups;
drop policy if exists undian_admin_delete_groups on public.undian_prize_groups;
drop policy if exists undian_admin_read_groups on public.undian_prize_groups;
drop policy if exists undian_user_read_groups on public.undian_prize_groups;
drop policy if exists undian_admin_insert_groups on public.undian_prize_groups;
drop policy if exists undian_user_insert_groups on public.undian_prize_groups;
drop policy if exists undian_admin_update_groups on public.undian_prize_groups;
drop policy if exists undian_user_update_groups on public.undian_prize_groups;
drop policy if exists undian_admin_delete_groups_v2 on public.undian_prize_groups;
create policy undian_read_groups on public.undian_prize_groups
  for select to authenticated using (public.undian_is_active_user());
create policy undian_insert_groups on public.undian_prize_groups
  for insert to authenticated with check (public.undian_is_active_user());
create policy undian_update_groups on public.undian_prize_groups
  for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_delete_groups_admin_only on public.undian_prize_groups
  for delete to authenticated using (public.undian_is_admin());

drop policy if exists undian_staff_read_prizes on public.undian_prizes;
drop policy if exists undian_staff_insert_prizes on public.undian_prizes;
drop policy if exists undian_staff_update_prizes on public.undian_prizes;
drop policy if exists undian_admin_delete_prizes on public.undian_prizes;
drop policy if exists undian_read_prizes on public.undian_prizes;
drop policy if exists undian_insert_prizes on public.undian_prizes;
drop policy if exists undian_update_prizes on public.undian_prizes;
drop policy if exists undian_delete_prizes_admin_only on public.undian_prizes;
create policy undian_read_prizes on public.undian_prizes
  for select to authenticated using (public.undian_is_active_user());
create policy undian_insert_prizes on public.undian_prizes
  for insert to authenticated with check (public.undian_is_active_user());
create policy undian_update_prizes on public.undian_prizes
  for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_delete_prizes_admin_only on public.undian_prizes
  for delete to authenticated using (public.undian_is_admin());

drop policy if exists undian_staff_read_winners on public.undian_winners;
drop policy if exists undian_staff_insert_winners on public.undian_winners;
drop policy if exists undian_staff_update_winners on public.undian_winners;
drop policy if exists undian_admin_delete_winners on public.undian_winners;
drop policy if exists undian_read_winners on public.undian_winners;
drop policy if exists undian_insert_winners on public.undian_winners;
drop policy if exists undian_update_winners on public.undian_winners;
drop policy if exists undian_delete_winners_admin_only on public.undian_winners;
create policy undian_read_winners on public.undian_winners
  for select to authenticated using (public.undian_is_active_user());
create policy undian_insert_winners on public.undian_winners
  for insert to authenticated with check (public.undian_is_active_user());
create policy undian_update_winners on public.undian_winners
  for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());
create policy undian_delete_winners_admin_only on public.undian_winners
  for delete to authenticated using (public.undian_is_admin());

-- Penonton hanya dapat membaca satu snapshot publikasi.
-- Penulisan/pembaruan publikasi hanya untuk akun VDS aktif (admin/user).
drop policy if exists undian_public_read_publication on public.undian_audience_publication;
drop policy if exists undian_staff_insert_publication on public.undian_audience_publication;
drop policy if exists undian_staff_update_publication on public.undian_audience_publication;
drop policy if exists undian_read_publication_public on public.undian_audience_publication;
drop policy if exists undian_insert_publication_active_users on public.undian_audience_publication;
drop policy if exists undian_update_publication_active_users on public.undian_audience_publication;
create policy undian_read_publication_public on public.undian_audience_publication
  for select to anon, authenticated using (id = 1);
create policy undian_insert_publication_active_users on public.undian_audience_publication
  for insert to authenticated with check (public.undian_is_active_user());
create policy undian_update_publication_active_users on public.undian_audience_publication
  for update to authenticated using (public.undian_is_active_user()) with check (public.undian_is_active_user());

commit;

-- Catatan:
-- RLS tetap menjadi pembatas operasi; jangan menaruh service_role/secret key di browser.
-- Perubahan ini tidak menyatukan sesi login VDS lintas domain dengan sendirinya.

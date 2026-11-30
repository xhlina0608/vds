-- HAK AKSES GRANULAR WEBSITE UNDIAN VDS
-- Jalankan sekali di Supabase SQL Editor pada project VDS yang sama.
-- Tidak mengubah data hadiah, pemenang, kelompok, atau akun.
-- Hak akses dibaca dari public.profiles.permissions (JSONB).

begin;

create or replace function public.undian_has_permission(permission_key text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.active is true
      and (
        lower(coalesce(p.role,'')) = 'admin'
        or coalesce((p.permissions ->> permission_key)::boolean, false) is true
      )
  );
$$;

create or replace function public.undian_is_active_user()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.active is true
      and lower(coalesce(p.role,'')) in ('admin','user')
      and (lower(coalesce(p.role,'')) = 'admin' or coalesce((p.permissions ->> 'siteUndian')::boolean,false) is true)
  );
$$;

create or replace function public.undian_is_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.active is true and lower(coalesce(p.role,'')) = 'admin'
  );
$$;

create or replace function public.undian_get_permissions()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select case when lower(coalesce(p.role,'')) = 'admin' then
    '{"undianView":true,"undianEditPrize":true,"undianManageGroups":true,"undianEditWinner":true,"undianDeleteWinner":true,"undianPublish":true,"undianStandby":true,"undianPrint":true,"undianBackupExport":true,"undianBackupRestore":true}'::jsonb
    else coalesce(p.permissions,'{}'::jsonb) end
  from public.profiles p where p.id = auth.uid() and p.active is true limit 1;
$$;

create or replace function public.undian_update_prize_name(p_no integer, p_prize text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.undian_has_permission('undianEditPrize') then raise exception 'Akses edit nama hadiah ditolak.'; end if;
  update public.undian_prizes set prize = coalesce(p_prize,'') where no = p_no;
  if not found then raise exception 'Nomor hadiah tidak ditemukan.'; end if;
end; $$;

create or replace function public.undian_update_prize_group(p_no integer, p_group_id integer)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.undian_has_permission('undianManageGroups') then raise exception 'Akses edit kelompok hadiah ditolak.'; end if;
  update public.undian_prizes set group_id = p_group_id where no = p_no;
  if not found then raise exception 'Nomor hadiah tidak ditemukan.'; end if;
end; $$;


create or replace function public.undian_restore_backup(p_groups jsonb, p_prizes jsonb, p_winners jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.undian_has_permission('undianBackupRestore') then raise exception 'Akses pemulihan backup ditolak.'; end if;
  delete from public.undian_winners;
  delete from public.undian_prizes;
  delete from public.undian_prize_groups;
  insert into public.undian_prize_groups(id,name)
    select (x->>'id')::integer, coalesce(x->>'name','') from jsonb_array_elements(coalesce(p_groups,'[]'::jsonb)) x;
  insert into public.undian_prizes(no,group_id,prize)
    select (x->>'no')::integer, coalesce((x->>'group')::integer,1), coalesce(x->>'prize','') from jsonb_array_elements(coalesce(p_prizes,'[]'::jsonb)) x;
  insert into public.undian_winners(prize_no,coupon,winner_name,phone,updated_by,updated_at)
    select (x->>'prize_no')::integer, coalesce(x->>'coupon',''), coalesce(x->>'winner_name',''), coalesce(x->>'phone',''), auth.uid(), now()
    from jsonb_array_elements(coalesce(p_winners,'[]'::jsonb)) x
    where coalesce(x->>'coupon','') <> '' or coalesce(x->>'winner_name','') <> '' or coalesce(x->>'phone','') <> '';
end; $$;

revoke all on function public.undian_has_permission(text) from public;
revoke all on function public.undian_is_active_user() from public;
revoke all on function public.undian_is_admin() from public;
revoke all on function public.undian_get_permissions() from public;
revoke all on function public.undian_update_prize_name(integer,text) from public;
revoke all on function public.undian_update_prize_group(integer,integer) from public;
revoke all on function public.undian_restore_backup(jsonb,jsonb,jsonb) from public;
grant execute on function public.undian_has_permission(text) to authenticated;
grant execute on function public.undian_is_active_user() to authenticated;
grant execute on function public.undian_is_admin() to authenticated;
grant execute on function public.undian_get_permissions() to authenticated;
grant execute on function public.undian_update_prize_name(integer,text) to authenticated;
grant execute on function public.undian_update_prize_group(integer,integer) to authenticated;
grant execute on function public.undian_restore_backup(jsonb,jsonb,jsonb) to authenticated;

-- Kelompok: hanya user dengan izin kelola kelompok atau admin.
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
drop policy if exists undian_read_groups on public.undian_prize_groups;
drop policy if exists undian_insert_groups on public.undian_prize_groups;
drop policy if exists undian_update_groups on public.undian_prize_groups;
drop policy if exists undian_delete_groups_admin_only on public.undian_prize_groups;
create policy undian_read_groups on public.undian_prize_groups for select to authenticated using (public.undian_is_active_user());
create policy undian_manage_groups_insert on public.undian_prize_groups for insert to authenticated with check (public.undian_has_permission('undianManageGroups'));
create policy undian_manage_groups_update on public.undian_prize_groups for update to authenticated using (public.undian_has_permission('undianManageGroups')) with check (public.undian_has_permission('undianManageGroups'));
create policy undian_manage_groups_delete on public.undian_prize_groups for delete to authenticated using (public.undian_has_permission('undianManageGroups'));

-- Hadiah: dapat dibaca oleh pemilik akses Undian. Perubahan nama/kelompok lewat RPC terpisah.
drop policy if exists undian_staff_read_prizes on public.undian_prizes;
drop policy if exists undian_staff_insert_prizes on public.undian_prizes;
drop policy if exists undian_staff_update_prizes on public.undian_prizes;
drop policy if exists undian_read_prizes on public.undian_prizes;
drop policy if exists undian_insert_prizes on public.undian_prizes;
drop policy if exists undian_update_prizes on public.undian_prizes;
drop policy if exists undian_delete_prizes_admin_only on public.undian_prizes;
create policy undian_read_prizes on public.undian_prizes for select to authenticated using (public.undian_is_active_user());
create policy undian_insert_prizes_admin on public.undian_prizes for insert to authenticated with check (public.undian_is_admin());
create policy undian_update_prizes_admin on public.undian_prizes for update to authenticated using (public.undian_is_admin()) with check (public.undian_is_admin());
create policy undian_delete_prizes_admin on public.undian_prizes for delete to authenticated using (public.undian_is_admin());

-- Pemenang: input/edit dan hapus adalah dua izin berbeda.
drop policy if exists undian_staff_read_winners on public.undian_winners;
drop policy if exists undian_staff_insert_winners on public.undian_winners;
drop policy if exists undian_staff_update_winners on public.undian_winners;
drop policy if exists undian_admin_delete_winners on public.undian_winners;
drop policy if exists undian_read_winners on public.undian_winners;
drop policy if exists undian_insert_winners on public.undian_winners;
drop policy if exists undian_update_winners on public.undian_winners;
drop policy if exists undian_delete_winners_admin_only on public.undian_winners;
create policy undian_read_winners on public.undian_winners for select to authenticated using (public.undian_is_active_user());
create policy undian_edit_winners_insert on public.undian_winners for insert to authenticated with check (public.undian_has_permission('undianEditWinner'));
create policy undian_edit_winners_update on public.undian_winners for update to authenticated using (public.undian_has_permission('undianEditWinner')) with check (public.undian_has_permission('undianEditWinner'));
create policy undian_delete_winners on public.undian_winners for delete to authenticated using (public.undian_has_permission('undianDeleteWinner'));

-- Publikasi: mode standby dan publikasi hasil memiliki izin terpisah.
drop policy if exists undian_public_read_publication on public.undian_audience_publication;
drop policy if exists undian_staff_insert_publication on public.undian_audience_publication;
drop policy if exists undian_staff_update_publication on public.undian_audience_publication;
drop policy if exists undian_read_publication_public on public.undian_audience_publication;
drop policy if exists undian_insert_publication_active_users on public.undian_audience_publication;
drop policy if exists undian_update_publication_active_users on public.undian_audience_publication;
create policy undian_read_publication_public on public.undian_audience_publication for select to anon, authenticated using (id = 1);
create policy undian_publish_insert on public.undian_audience_publication for insert to authenticated with check (
  public.undian_is_admin() or (payload->>'mode' = 'standby' and public.undian_has_permission('undianStandby')) or (coalesce(payload->>'mode','results') <> 'standby' and public.undian_has_permission('undianPublish'))
);
create policy undian_publish_update on public.undian_audience_publication for update to authenticated using (public.undian_is_active_user()) with check (
  public.undian_is_admin() or (payload->>'mode' = 'standby' and public.undian_has_permission('undianStandby')) or (coalesce(payload->>'mode','results') <> 'standby' and public.undian_has_permission('undianPublish'))
);

commit;

-- Catatan: layar penonton tetap publik hanya-baca untuk snapshot hasil publikasi.
-- Admin tetap memiliki seluruh izin otomatis. User harus diberi siteUndian + undianView.

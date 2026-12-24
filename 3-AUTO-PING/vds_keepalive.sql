-- VDS Supabase Keep-Alive
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor.
-- Fungsi hanya membaca jumlah baris app_state; tidak mengubah data aplikasi.

create or replace function public.vds_keepalive()
returns integer
language sql
security definer
set search_path = ''
as $$
  select count(*)::integer from public.app_state;
$$;

revoke all on function public.vds_keepalive() from public;
grant execute on function public.vds_keepalive() to anon;

-- VDS Undian 2026 V12: enable Supabase Realtime for shared admin data.
-- Run once in the SAME Supabase project used by VDS/Undian.
-- This only adds existing Undian tables to the Realtime publication; it does not alter or delete rows.

do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='undian_winners') then
    alter publication supabase_realtime add table public.undian_winners;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='undian_prizes') then
    alter publication supabase_realtime add table public.undian_prizes;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='undian_prize_groups') then
    alter publication supabase_realtime add table public.undian_prize_groups;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='undian_audience_publication') then
    alter publication supabase_realtime add table public.undian_audience_publication;
  end if;
end $$;

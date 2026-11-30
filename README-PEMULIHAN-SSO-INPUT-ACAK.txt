PEMULIHAN SSO + INPUT ACAK UNDIAN 2026

Paket ini dibuat dari baseline VDS-UNDIAN-2026-SAME-SUPABASE-DEPLOY yang memakai alur login VDS sebelumnya.
Hanya file undian/index.html yang diganti dengan versi input acak. File utama VDS, fungsi auth VDS, konfigurasi Supabase, SQL, dan Edge Functions dipertahankan dari baseline.

Perubahan fitur: nomor undian dapat diisi acak; tidak wajib mengisi 120 nomor secara berurutan.
Tidak ada SQL/migrasi baru dan tidak ada perubahan polling/realtime.

Upload isi ZIP ini ke root repository GitHub (bukan folder pembungkus). Setelah deploy, tes login Admin VDS dan pengisian nomor acak.

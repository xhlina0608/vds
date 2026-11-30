PAKET VDS + UNDIAN 2026 — SAME SUPABASE PROJECT

ISI
- index.html                 Website VDS dengan tombol UNDIAN 2026 pada portal.
- undian/index.html          Website Undian di path /undian/ pada origin yang sama.
- UNDian-VDS-MIGRATION-SAME-PROJECT.sql
- UNDian-VDS-PERBAIKAN-ROLE-AKTIF.sql

KONFIGURASI YANG DIGUNAKAN
- Supabase project VDS: gmpedvbzmgrpwsgsyszj
- Tidak menggunakan project bxdvrsoykbdswcmkiluw (sudah dihapus).
- Undian memakai public.profiles dan auth.users VDS yang sudah ada.
- Data Undian disimpan di tabel undian_* dalam project Supabase VDS.
- Tidak ada service_role/secret key di browser.

PENTING UNTUK DEPLOY
1. Backup repository VDS/GitHub terlebih dahulu.
2. Upload isi folder vds-main ini ke root repository VDS, pertahankan folder undian/.
3. Deploy ke Vercel seperti biasa. Undian akan berada di URL yang sama dengan VDS ditambah /undian/
   contoh: https://DOMAIN-VDS/undian/
4. Login melalui VDS. Dari portal PILIH WEBSITE klik UNDIAN 2026.
5. Akun harus memiliki public.profiles.active = TRUE dan role admin atau user.
   Admin dapat menghapus; user hanya baca/tambah/edit (dibatasi RLS).
6. Pastikan SQL migrasi same-project sudah dijalankan pada project gmpedvbzmgrpwsgsyszj.
   Jika tabel undian_* sudah ada, jangan jalankan starter project baru.
   File PERBAIKAN ROLE AKTIF hanya dijalankan jika policy/function Undian belum diperbaiki.
7. Untuk penonton, gunakan URL /undian/?mode=audience. Penonton tidak perlu login.

CATATAN UJI
- SSO mengandalkan sesi Supabase VDS pada origin yang sama. Karena itu folder /undian/ harus
  di-deploy di project/domain VDS yang sama, bukan domain terpisah.
- Perubahan pemenang/hadiah memakai query langsung ke tabel undian_*.
- Layar penonton hanya membaca snapshot undian_audience_publication; pembaruan memakai Realtime.
- Realtime dibatasi pada satu tabel publikasi agar beban tidak bertambah pada semua tabel.
- Paket ini belum diuji terhadap project Supabase produksi secara langsung. Uji login, simpan,
  refresh halaman, dan layar penonton setelah deploy sebelum dipakai acara.

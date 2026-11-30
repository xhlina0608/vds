PEMBARUAN UNDIAN VDS — SSO + DATA CLOUD

Paket ini mempertahankan website VDS utama dan memperbarui undian/index.html.

PERUBAHAN:
- Undian memakai sesi login VDS pada origin/domain yang sama; tidak ada PIN/login kedua.
- Validasi akun memakai auth.users dan public.profiles pada project Supabase VDS gmpedvbzmgrpwsgsyszj.
- Role yang diterima: admin dan user, dengan active bukan false.
- Data kategori, hadiah, dan pemenang dibaca/disimpan pada tabel undian_* di project VDS.
- Tombol Simpan hanya menyimpan draft ke database; tidak mengubah layar penonton.
- Tombol Tampilkan ke layar menerbitkan snapshot hasil.
- Mode Standby menerbitkan status standby sehingga layar penonton langsung kembali ke background.
- Layar penonton membaca snapshot publikasi; Realtime hanya mendengarkan tabel undian_audience_publication.
- Tidak ada service_role/secret key di browser dan tidak ada polling berkala.

PENTING:
1. Upload isi folder vds-main ke root repository GitHub, pertahankan folder undian/.
2. Tidak perlu menjalankan SQL lagi jika migrasi UNDian-VDS-MIGRATION-SAME-PROJECT.sql sudah berhasil dijalankan di project gmpedvbzmgrpwsgsyszj.
3. Jika tabel undian_* belum ada, jalankan migrasi yang disertakan SATU KALI di SQL Editor project tersebut. Jangan membuat project Supabase baru.
4. Pastikan URL VDS dan /undian/ berada pada domain/origin yang sama agar localStorage sesi VDS dapat dibaca.
5. Setelah deploy: login VDS, buka menu Undian 2026, tes Simpan tanpa Tampilkan, lalu Tampilkan ke layar dan Standby.

BATASAN VERIFIKASI:
Paket sudah diperiksa secara statis dan JavaScript diperiksa sintaksnya. Koneksi langsung ke project Supabase produksi dan pengujian browser tidak dilakukan dari sini.

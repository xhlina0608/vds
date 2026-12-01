UPDATE RESPONSIVE HASIL UNDIAN PER KELOMPOK
==========================================

File yang diperbarui:
- undian/index.html

Perubahan:
1. Kelompok 1 tabel: ukuran tampilan dipertahankan seperti versi sebelumnya.
2. Kelompok 2 tabel: dua tabel disusun berdampingan pada layar landscape; pada layar portrait disusun vertikal.
3. Kelompok 3 tabel: tiga tabel menyesuaikan lebar pada landscape; disusun vertikal pada portrait.
4. Kelompok 4 tabel: empat tabel menyesuaikan lebar pada landscape; disusun vertikal pada portrait.
5. Kelompok 5 dan 10 tabel: aturan layout lama dipertahankan.
6. Setiap barang/baris hadiah di kelompok yang dipilih admin menjadi satu tabel tersendiri di layar penonton, termasuk jika nama barang sama tetapi nomor undiannya berbeda.
7. Publikasi tetap memakai kelompok yang dipilih admin. Tidak mengubah skema Supabase, login SSO, hak akses, atau data undian.

CARA DEPLOY
1. Backup file undian/index.html yang sedang aktif.
2. Di project GitHub/Vercel, ganti file undian/index.html dengan file undian/index.html dari ZIP ini.
3. Commit/push dan tunggu deployment selesai.
4. Buka halaman admin dan layar penonton, lalu lakukan hard refresh (Ctrl+F5).
5. Pilih kelompok yang berisi 2, 3, atau 4 barang, lalu tekan "Tampilkan kelompok ke layar".
6. Uji tampilan portrait di HP/tablet serta landscape di laptop/LED.

Catatan:
- ZIP ini adalah paket project lengkap berdasarkan backup yang digunakan sebagai sumber.
- Perubahan kode hanya pada undian/index.html dan file petunjuk ini.

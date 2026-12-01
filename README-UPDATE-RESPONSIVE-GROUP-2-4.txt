PERBAIKAN FINAL HASIL UNDIAN BERDASARKAN KELOMPOK
================================================

Yang diperbaiki:
1. Tombol “Tampilkan ke layar” pada setiap baris sekarang memublikasikan seluruh hadiah dalam kelompok yang sama sesuai pengaturan admin (bukan mengelompokkan berdasarkan nama barang).
2. Tombol “Tampilkan kelompok ke layar” pada filter kelompok memakai logika publikasi yang sama.
3. Kelompok berisi 1 hadiah tetap memakai tampilan satu tabel yang lama.
4. Kelompok 2 hadiah: 2 tabel ringkas berdampingan pada landscape dan bertumpuk pada portrait.
5. Kelompok 3 hadiah: 3 kolom pada landscape; 2 kolom pada portrait dengan tabel terakhir di tengah.
6. Kelompok 4 hadiah: grid 2 x 2 agar seluruh tabel terlihat dan tetap terbaca.
7. Kelompok 5 dan 10 hadiah tidak diubah aturan dasarnya.
8. Perubahan hanya pada undian/index.html. Tidak ada perubahan skema, isi, atau konfigurasi Supabase.

CARA UPLOAD
1. Extract ZIP ini.
2. Upload seluruh isi project ke project GitHub/Vercel yang sama (folder undian harus tetap berada di root project).
3. Pastikan file yang terganti adalah undian/index.html, BUKAN index.html utama VDS di root.
4. Deploy ulang. Setelah selesai, buka URL /undian/?mode=audience dan lakukan hard refresh.
5. Di admin, pilih filter kelompok yang berisi 2/3/4 hadiah, lalu klik “Tampilkan kelompok ke layar”; atau tekan tombol “Tampilkan kelompok ke layar” pada salah satu baris di kelompok tersebut.

Catatan: file root index.html dan file konfigurasi proyek tetap dipertahankan dari backup project lengkap yang menjadi dasar perbaikan.

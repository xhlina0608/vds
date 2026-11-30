UPDATE HAK AKSES WEBSITE UNDIAN 2026

Isi perubahan:
1. Menu Manajemen Akun VDS memiliki pilihan Akses Website Undian 2026.
2. Hak akses Undian dapat dipilih per fitur untuk setiap akun User.
3. Admin tetap otomatis memiliki semua hak akses.
4. Undian menggunakan sesi login VDS yang sama; tidak ada login kedua.
5. Layar penonton tetap hanya-baca dan tidak mendapat akses admin.
6. Izin Undian diverifikasi dari Supabase RLS/RPC, bukan hanya menyembunyikan tombol.

FITUR YANG DAPAT DIBERIKAN:
- Akses Website Undian 2026 (wajib)
- Lihat daftar hadiah & pemenang (wajib untuk membuka daftar)
- Edit nama barang / hadiah
- Kelola kelompok hadiah
- Input / edit kupon, nama pemenang & nomor HP
- Hapus data pemenang (terpisah dari izin input/edit)
- Tampilkan / publikasikan hasil ke layar penonton
- Atur layar penonton ke mode standby
- Export PDF / cetak
- Unduh backup data
- Pulihkan backup data

LANGKAH DEPLOY:
A. BACKUP dahulu project VDS dan data Undian.
B. Buka Supabase project VDS yang sama, menu SQL Editor.
C. Jalankan file UNDian-VDS-PERMISSION-MANAGEMENT.sql satu kali.
D. Upload/deploy isi ZIP ke GitHub/Vercel seperti update VDS sebelumnya.
E. Logout lalu login kembali agar sesi dan daftar izin terbaru dimuat.
F. Buka Manajemen Akun > Atur Izin pada user. Centang Akses Website Undian 2026 dan Lihat daftar hadiah & pemenang, lalu centang fitur lain yang dibutuhkan. Simpan Izin.

CATATAN:
- Admin otomatis memiliki semua izin.
- User harus memiliki dua izin dasar: Akses Website Undian 2026 dan Lihat daftar hadiah & pemenang.
- Jika user hanya diberi akses melihat, tabel tetap read-only.
- Untuk input/edit pemenang, centang Input/edit. Untuk menghapus, centang juga Hapus data pemenang.
- Penonton tetap menggunakan URL layar publikasi (?mode=audience), tanpa akun dan tanpa tombol admin.
- File SQL hanya mengubah fungsi/policy akses tabel undian_* dan tidak menghapus isi tabel/data hadiah/pemenang.

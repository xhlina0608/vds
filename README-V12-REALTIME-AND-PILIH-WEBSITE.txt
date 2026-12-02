VDS UNDIAN 2026 - V12 REALTIME + PILIH WEBSITE

PERBAIKAN:
1. Undian admin sekarang berlangganan perubahan Realtime Supabase pada tabel:
   - undian_winners
   - undian_prizes
   - undian_prize_groups
   - undian_audience_publication
2. Saat User A menyimpan/mengubah/menghapus data, halaman User B memuat perubahan otomatis.
3. Langganan realtime dibuat satu kali agar tidak menumpuk setiap kali data dimuat ulang.
4. Ada notifikasi ketika koneksi Realtime aktif atau terputus.
5. Saat sedang mengetik di satu kolom, refresh realtime mempertahankan isi kolom yang sedang aktif.
6. Tombol Pilih Website muncul pada halaman admin Undian hanya untuk Admin atau User yang memiliki akses minimal dua website.
7. Tombol tersebut kembali ke portal VDS dengan pilihan website yang sesuai izin akun.
8. Tombol Pilih Website di Bidding/Dana juga mendukung kombinasi akses minimal dua website, termasuk Undian.
9. Pemulihan sesi portal memilih Bidding atau Dana sesuai hak akses user, sehingga user Dana + Undian tidak gagal diverifikasi karena sistem mencoba membaca Bidding.

FILE YANG DIUPLOAD:
- vdsfix/index.html -> ganti index.html utama website VDS.
- vdsfix/undian/index.html -> ganti undian/index.html.

LANGKAH SUPABASE (WAJIB SATU KALI):
1. Buka Supabase project VDS yang sama: gmpedvbzmgrpwsgsyszj.
2. Buka SQL Editor.
3. Jalankan file UNDian-REALTIME-AND-WEBSITE-SWITCH-V12.sql.
   SQL ini hanya menambahkan empat tabel yang sudah ada ke publication supabase_realtime.
   Tidak menghapus data dan tidak mengubah role atau RLS.
4. Deploy dua file HTML di atas ke GitHub/Vercel.
5. Logout lalu login kembali pada User A dan User B, atau refresh halaman dengan Ctrl+F5.

CARA UJI:
A. Login User A dan User B pada dua browser/perangkat berbeda.
B. Buka Undian pada keduanya. Pada halaman admin seharusnya muncul notifikasi "Realtime aktif".
C. User A ubah nomor kupon/nama/HP lalu tekan Simpan.
D. Perubahan harus muncul otomatis pada tabel User B tanpa refresh manual.
E. Uji juga perubahan nama barang/kelompok dan penghapusan.
F. Login dengan akun yang memiliki dua akses website. Tombol Pilih Website harus muncul pada halaman Undian dan Bidding/Dana. Akun satu akses tetap langsung masuk ke website yang diizinkan.

CATATAN:
- Penonton tetap hanya menerima data yang dipublikasikan; realtime tabel admin tidak dibuka untuk layar penonton.
- Tidak mengubah struktur role admin/user, akun, data hadiah, data pemenang, atau background V8.

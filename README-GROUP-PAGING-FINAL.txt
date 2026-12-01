PERBAIKAN FINAL TAMPILAN KELOMPOK UNDIAN
========================================

Perubahan pada undian/index.html:
- Kelompok berisi 2 sampai 10 hadiah ditampilkan sebagai SATU tabel.
- Header "Nama Pemenang" dan "Nomor Kupon" hanya muncul SATU KALI.
- Setiap hadiah/pemenang menjadi satu baris data di bawah header tersebut.
- Tabel menampilkan maksimal 10 baris pada satu waktu.
- Perpindahan kelompok halaman otomatis mengikuti input/publikasi pemenang:
  * awal: nomor 1-10
  * ketika pemenang nomor/urutan 11 diinput dan dipublikasikan: otomatis tampil 11-20
  * ketika urutan 21 diinput dan dipublikasikan: otomatis tampil 21-30 (atau sisa data, misalnya 21-25)
- Tidak ada tombol Sebelumnya/Berikutnya. Mekanisme publikasi yang sudah ada tetap digunakan.
- Kelompok dengan 15 hadiah: 1-10, lalu 11-15.
- Kelompok dengan 20 hadiah: 1-10, lalu 11-20.
- Kelompok dengan 25 hadiah: 1-10, lalu 11-20, lalu 21-25.
- Kelompok satu hadiah tetap memakai tampilan satu hadiah yang lama.
- Background, gambar, publikasi Supabase, dan form admin tidak diubah.

UPLOAD:
1. Backup repository/project terlebih dahulu.
2. Extract ZIP.
3. Ganti HANYA file undian/index.html pada project yang sama.
4. Jangan mengganti index.html utama VDS di root.
5. Deploy ulang Vercel.
6. Buka /undian/?mode=audience dan lakukan hard refresh (Ctrl+F5).
7. Uji satu kelompok dengan 2, 3, 4, 5, 10, 15, 20, atau 25 hadiah.

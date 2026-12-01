UPDATE UNDIAN - TAMPILKAN HASIL BERDASARKAN KELOMPOK

1. Deploy seluruh isi ZIP ke Vercel seperti biasa.
2. Login sebagai Admin di VDS, lalu buka halaman Undian 2026.
3. Pada filter Kelompok, pilih kelompok hadiah yang sudah diatur Admin.
4. Tekan tombol "Tampilkan kelompok ke layar".
5. Layar penonton menampilkan semua jenis hadiah dalam kelompok tersebut.
   Hadiah dengan nama yang sama digabung dalam satu tabel, dengan satu baris
   untuk setiap nomor undian/hadiah yang termasuk di dalamnya.
6. Data pemenang yang belum diisi tetap ditampilkan sebagai baris kosong.
7. Tombol per baris "Tampilkan ke layar" tetap tersedia untuk publikasi satu hadiah.

Perubahan:
- Tidak mengubah skema Supabase, login VDS, maupun hak akses.
- Tampilan 1, 2, 3, dan 4 tabel dibuat responsif untuk HP, tablet, laptop,
  dan LED landscape.
- Pada layar HP, tabel multi-hadiah ditata grid 2 kolom agar tidak membesar
  memenuhi layar dan tidak meninggalkan ruang kosong yang berlebihan.

UPDATE UNDIAN - TAMPILKAN HASIL BERDASARKAN KELOMPOK (FINAL)

1. Deploy project seperti biasa.
2. Login sebagai Admin di VDS, lalu buka halaman Undian 2026.
3. Pilih kelompok hadiah pada filter Kelompok.
4. Tekan tombol "Tampilkan kelompok ke layar" atau tombol publikasi pada baris hadiah.
5. Kelompok dengan 2-10 hadiah tampil sebagai SATU tabel, dengan satu header Nama Pemenang dan Nomor Kupon, lalu satu baris per hadiah/pemenang.
6. Maksimal 10 baris tampil sekaligus. Saat pemenang urutan ke-11 disimpan dan dipublikasikan, layar otomatis menampilkan urutan 11-20. Saat urutan ke-21 dipublikasikan, layar otomatis menampilkan urutan 21-30 atau sisa data.
7. Contoh kelompok 25 hadiah: 1-10, 11-20, lalu 21-25. Tidak ada tombol navigasi tambahan.
8. Data pemenang yang belum diisi tetap ditampilkan sebagai baris kosong dalam rentang 10 yang sedang aktif.

Perubahan hanya pada undian/index.html. Tidak mengubah skema Supabase, login VDS, hak akses, form admin, atau background layar penonton.

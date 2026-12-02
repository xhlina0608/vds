UPDATE V10 - VALIDASI SIMPAN DAN TAMPILKAN

- Tombol Simpan memperbolehkan nomor kupon kosong. Nama pemenang dan nomor HP juga opsional.
- Nomor kupon jika diisi harus angka maksimal 5 digit. Nomor HP maksimal 15 digit.
- Tombol Tampilkan ke layar hanya memublikasikan baris yang memiliki nomor kupon valid.
- Jika nama/nomor HP diisi tetapi kupon kosong, publikasi ditolak dan nomor baris diberitahukan.
- Nama pemenang dan nomor HP boleh kosong saat nomor kupon tersedia.
- Nomor kupon saja sudah cukup untuk muncul di layar penonton.
- Baris draft yang seluruhnya kosong tidak ikut dipublikasikan.
- Penghapusan data hanya dilakukan melalui tombol Hapus, bukan saat menyimpan draft kosong.
- Tidak ada perubahan SQL, tabel, policy, autentikasi, atau konfigurasi Supabase.

Upload folder undian/index.html ke repository VDS, menggantikan file yang lama.

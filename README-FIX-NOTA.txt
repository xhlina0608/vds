VDS Dana Paramita - perbaikan rincian nota
==========================================
File yang diganti: index.html pada root repository.

Perbaikan:
- Hilangkan awalan nomor urut seperti "2." atau "1." dari baris barang.
- Hilangkan akhiran "* 2" yang berasal dari qty transaksi lama.
- Pecah daftar barang berdasarkan titik koma/baris baru.
- Ambil harga satuan dari Daftar Harga dan hitung subtotal tiap barang.
- Format: NAMA BARANG Rp HARGA x QTY = Rp SUBTOTAL.
- Total nota tetap di bagian atas; tidak menambahkan total kedua.
- Perubahan hanya pada tampilan nota Dana Paramita; tampilan Bidding tidak berubah.

Catatan:
Kode sumber yang diunggah memiliki invoiceCopies.item sebagai teks gabungan, bukan
array terstruktur barang. Patch ini memformat teks gabungan yang sudah tersimpan
dan mengambil harga dari Daftar Harga. Jika nama barang tidak cocok persis dengan
Daftar Harga, baris tetap ditampilkan tanpa harga/subtotal agar tidak mengarang harga.

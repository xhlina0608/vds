PERBAIKAN REKONSILIASI CASH – VDS

File yang diganti:
- index.html (file index.html di folder utama repository GitHub)

Perubahan:
- Selisih cash diperbarui langsung saat nominal "Uang cash yang ada" diketik.
- Nilai kas fisik disimpan ke state lokal dan disinkronkan ke cloud melalui mekanisme persist yang sudah ada.
- Tidak perlu klik Refresh atau menunggu input kehilangan fokus.
- Tidak mengubah transaksi, perhitungan total cash, invoice, atau desain halaman.

Upload:
1. Ekstrak ZIP.
2. Ganti file index.html di root repository GitHub dengan index.html dari ZIP.
3. Commit perubahan dan tunggu Vercel deploy.

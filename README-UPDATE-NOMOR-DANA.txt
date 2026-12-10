UPDATE VDS - RESET NOMOR TESTING DAN FORMAT DANA PARAMITA

Perubahan:
- Bersihkan Data Testing kini menghapus transaksi dan riwayat serta mereset counter BID/ORDER dan faktur pada website yang dibersihkan.
- Dana Paramita: ORDER NO berikutnya 001, 002, 003, ...
- Dana Paramita: nomor faktur berikutnya 26001, 26002, ...
- Bidding tetap menggunakan BID NO 01, 02, ... dan nomor faktur mulai 2601.
- Master daftar harga/item, stok dasar, akun, dan pengaturan tetap dipertahankan.

Deploy:
1. Upload seluruh isi ZIP ke root repository GitHub (bukan folder pembungkus).
2. Deploy ulang Supabase Edge Function vds-api dari supabase/functions/vds-api.
3. Pastikan migration supabase/migrations/002_concurrent_numbering.sql sudah dijalankan.
4. Jalankan Bersihkan Data Testing melalui aplikasi. Counter akan direset otomatis untuk website yang dibersihkan.
5. Uji transaksi Dana Paramita: ORDER NO 001 dan nomor faktur 26001.

Jangan reset counter manual setelah transaksi produksi berjalan, karena nomor yang sudah digunakan dapat terulang.

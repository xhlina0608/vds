VDS + UNDIAN 2026 — FULL PROJECT (UPDATED)

Paket ini berisi seluruh project VDS, bukan hanya file HTML undian.
Halaman undian di folder undian/index.html sudah diperbarui dengan perbaikan nomor urut di dalam kolom Nama Pemenang tanpa karakter/titik tambahan.

ISI UTAMA:
- index.html: website utama VDS
- undian/index.html: halaman Undian 2026 yang sudah diperbaiki
- undian/mobile-audience-background.jpg dan undian/mobile-audience-background-portrait.jpg: aset background lokal
- vds-api/: source Edge Function
- supabase/: konfigurasi dan SQL/migrations
- 3-BACKUP/: salinan file backup project
- file README/petunjuk deploy dan catatan perbaikan

CARA UPLOAD KE VERCEL:
1. Ekstrak ZIP ini.
2. Buka folder vdsfix hasil ekstrak.
3. Pastikan index.html utama dan folder undian berada dalam folder yang sama.
4. Upload folder vdsfix ke Vercel (Deploy Project / drag-and-drop).
5. URL halaman undian tetap menggunakan rute /undian/.

PENTING:
- Jangan upload hanya folder undian jika tujuan Anda memperbarui seluruh project VDS.
- File SQL di dalam paket adalah file sumber/petunjuk; tidak perlu dijalankan ulang hanya untuk memperbarui tampilan ini.
- Data pemenang dan konfigurasi cloud tetap berada di Supabase; ZIP ini tidak memuat salinan data pemenang cloud.

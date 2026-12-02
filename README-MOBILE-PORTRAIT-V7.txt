VDS UNDIAN 2026 — MOBILE PORTRAIT REWORK V7

Perbaikan utama:
- Mengatasi CSS portrait lama yang saling menimpa; override V7 ditempatkan paling akhir pada tiga entry point HTML.
- Menggunakan artwork portrait V7 baru dengan ornamen lebih rapi dan area tengah bersih.
- Judul Selamat kepada Pemenang dirender sebagai teks HTML agar tidak bergantung pada tulisan di gambar.
- Ukuran papan kelompok 2–10 hadiah dan panel satu pemenang diringkas di HP/tablet portrait.
- Logika undian, data, Supabase, SSO, dan tampilan desktop landscape tidak diubah.

Upload isi folder vdsfix sesuai struktur deployment sebelumnya. Untuk deployment root gunakan index.html dan asset di root; untuk route /undian gunakan undian/index.html dan asset di folder undian. Nama asset V7 unik untuk menghindari cache gambar lama.

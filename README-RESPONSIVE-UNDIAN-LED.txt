UPDATE VDS UNDIAN - RESPONSIVE DISPLAY

Perubahan pada undian/index.html:
- Tampilan layar penonton landscape menggunakan kanvas 16:9 yang menyesuaikan viewport.
- Ukuran judul, header, dan teks tabel mengikuti tinggi kanvas agar tetap proporsional pada laptop kecil maupun LED panggung besar.
- Baris tabel menggunakan ruang yang tersedia dan tidak memakai tinggi pixel tetap untuk mode satu hadiah.
- Tampilan portrait HP dan alur admin/publikasi tidak diubah.
- Tidak ada perubahan skema Supabase, autentikasi SSO, hak akses, maupun data undian.

Deploy: ganti file undian/index.html di project Vercel dengan file dari paket ini.

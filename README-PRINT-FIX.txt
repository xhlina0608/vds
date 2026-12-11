VDS DANA PARAMITA - PRINT CROSS-PRINTER FIX

Isi ZIP:
- index.html : file website utama yang sudah diperbaiki.

Cara pasang:
1. Ekstrak ZIP.
2. Buka repository GitHub VDS yang terhubung ke Vercel.
3. Ganti file index.html di ROOT repository dengan index.html dari ZIP ini.
4. Commit perubahan dan tunggu Vercel selesai deploy.
5. Di setiap komputer, refresh website dengan Ctrl+F5 sebelum mencetak.

Catatan pengaturan dialog cetak:
- Paper size: A4
- Orientation: Portrait
- Scale: 100% / Default
- Margins: None (jika tersedia)
- Matikan Header and Footer
- Gunakan printer dan ukuran kertas yang sama.

Perubahan:
- Menormalkan ukuran bidang nota Dana Paramita dalam satuan mm saat proses print.
- Menghindari ketergantungan pada cqw ketika mencetak.
- Menyamakan font, line-height, ukuran textarea, dan posisi bidang nota.
- Hanya memengaruhi cetak nota Dana Paramita; Bidding tidak diubah.

Pemeriksaan:
- Sintaks JavaScript inline lulus node --check.
- ZIP berisi 2 file.
- Belum diuji pada printer fisik dan berbagai browser; lakukan tes cetak 1 nota terlebih dahulu.

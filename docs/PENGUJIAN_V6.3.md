# Pengujian V6.3 — Living Habitats

## Pengujian otomatis
- Build Tailwind berhasil; 18 pengujian Node.js lulus.
- Seluruh 31 kombinasi zona masih menghasilkan rute minimum yang valid; route-engine dan seed tidak berubah dari V6.2.
- 12 spesies representatif cocok dengan takson dan habitat data katalog. Semua 5 habitat memiliki artwork; SVG utama mencakup animasi terartikulasi, preview tidak mengandung animasi native atau target interaktif. Perubahan takson admin tidak memicu ilustrasi yang keliru.

## Pengujian browser Chromium lokal
- Desktop 1536 × 1000: peta SVG sekitar 133 KB markup, 12 objek interaktif dan 29 animateTransform; posisi native transform pada penyu berubah sewaktu animasi berjalan.
- Klik objek penyu membuka profil ringkas; fokus spesies memperbesar peta menjadi 220%; pilihan mode Habitat menyembunyikan rute rekomendasi tanpa menghapus seleksi.
- Jeda/putar native SMIL, pause otomatis saat peta keluar viewport, reset zoom, pilihan rute melalui klik titik habitat, serta mode peta lebar berfungsi.
- Klik suara Harimau Sumatera memutar berkas MP3 lokal tanpa error; pemutaran hanya dipicu oleh tindakan pengguna.
- Unduh SVG mandiri menghasilkan file statis sekitar 120 KB, tanpa permintaan jaringan tambahan.
- Seluler 390 × 844: lebar konten 390 px tanpa overflow; pilihan fokus habitat menghasilkan zoom 240%, reset mengembalikan pilihan, pilihan elang serta fokus spesies berfungsi.
- Preferensi reduced motion menyebabkan animasi native dijeda pada awal halaman. Tidak ada error JavaScript pada skenario browser tersebut.
- Peta mini halaman detail statis tanpa target klik internal (tautannya membuka halaman peta).
- 335 varian foto/gambar dan 11 MP3 sama persis dengan V6.2 berdasarkan SHA-256.
- Target paket Node.js 22, pengujian lokal Node.js 24. Belum dilakukan deployment atau pengujian akun Firebase/Vercel pengguna.

Ilustrasi asli programatik, bukan peta GIS, animasi 3D atau rekaman video perilaku hewan. Skala, posisi, penempatan tanaman dan animasi bersifat edukatif, sedangkan jarak rute menggunakan graf simulasi terpisah.

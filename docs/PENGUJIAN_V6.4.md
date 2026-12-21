# Pengujian V6.4 — Fluid Wildlife

## Hasil validasi
- Build CSS dan `npm test`: 18 tes lulus, tanpa kegagalan. Termasuk seluruh 31 kombinasi habitat, reservasi/otorisasi, CRUD, login/register, kuis, manifest audio dan HTTP Range, migrasi foto, dan peta lokal.
- Chromium headless desktop 1536 × 1000: 38 foto carousel berhasil didekode, `object-fit: contain`, tidak ada elemen blur; 56 spesies tetap tampil di galeri. Foto pilihan: 38 carousel, 52 preview beranda.
- Peta utama: 198 elemen SVG saat semua habitat dipilih (V6.3 sekitar 1043 pada pengujian sebelumnya), markup SVG sekitar 28 KB (sebelumnya sekitar 132 KB). Terrain dan 12 sprite sekitar 602 KB dalam total 13 WebP. Tidak ada animasi berjalan pada kondisi diam.
- Semua 12 atraksi diuji klik dan masing-masing memicu gerak satu kali; setiap atraksi selesai, klik ulang berfungsi, tombol jeda membatalkan gerak. Mode habitat, zoom, drag, fokus/seleksi rute, perubahan overlay tanpa mengganti DOM SVG, ekspor SVG berisi 13 gambar tersemat turut diuji.
- Pemutar suara: semua 16 MP3 lokal dapat dimuat dan mulai diputar di Chromium; opsi suara saat klik diuji memakai rekaman harimau dan berpindah ke penyu yang tidak memiliki suara. Tidak ada suara buatan untuk spesies yang tidak tersedia.
- Mobile 390 × 844 dan prefers-reduced-motion: tidak ada overflow horizontal, peta dapat diklik, gerak tetap dijeda.
- Mode komersial: skrip `npm run audio:commercial` diuji di salinan; lima rekaman CC BY-NC dihapus dari file, manifest, dan kredit. Sebelas rekaman lain tersisa.
- Tidak ada JavaScript page error pada skenario browser yang diuji.

## Keterbatasan
Pengukuran DOM/markup tidak sama dengan jaminan FPS. Tidak diuji pada laptop/HP fisik pengguna, Firebase produksi, atau deployment Vercel aktual. Peta ilustratif dan atraksi memakai sprite 2D, bukan model 3D atau video dokumenter. Suara berasal dari media teratribusi; dapat mengandung latar. Rekaman gajah adalah referensi Gajah Asia. Audio tambahan khusus nonkomersial; untuk transaksi tiket nyata periksa lisensi dan buang audio NC. 

# Hasil pengujian upgrade V6.1

- Node.js lingkungan pengujian: 24.24.0; target deployment sesuai package.json: Node 22.x (22.13+).
- npm ci: berhasil. npm run build: berhasil. npm test: 13/13 lulus (11 tes sebelumnya, 2 tes audio).
- 223 foto dari ZIP V6 dibandingkan menggunakan SHA-256; seluruh hash identik.
- 11 file MP3 diperiksa dengan FFmpeg/FFprobe (durasi valid, audio bukan silence, volume terukur).
- HTTP HEAD, Content-Type audio/mpeg, GET range/suffix, byte range invalid (416) dan GET normal diuji pada server lokal.
- Chromium headless menguji 11 file secara terpisah: metode play berhasil, currentTime maju, durasi sesuai file, tidak ada media error. Harimau Sumatera diuji juga seek ke 8 detik. Tampilan seluler 390 px diperiksa, dan pemutar tidak melampaui lebar layar.
- Tab Ada suara menampilkan tepat 11 kartu. Komodo (belum memiliki rekaman) menampilkan status unavailable dan tautan menuju tab tersebut. Peta dan Beranda berhasil dirender tanpa error JavaScript.
- Catatan: pengujian browser menggunakan perangkat audio virtual/headless; tidak dilakukan uji speaker fisik atau telepon pengguna.
- Firebase dan Vercel belum terhubung akun pemilik, sehingga pengujian end-to-end cloud masih perlu dilakukan sesuai panduan.

Rekaman merupakan contoh suara, bukan koleksi lengkap semua satwa. Untuk Gajah Sumatera yang tersedia adalah rekaman Gajah Asia (subspesies tidak diketahui); identitas itu dinyatakan di pemutar. Beberapa panggilan asli, misalnya orangutan Sumatera, berukuran sangat pendek karena berasal dari contoh panggilan ilmiah. Tidak ada suara yang dibuat-buat atau diganti dengan rekaman spesies berbeda.

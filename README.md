# Zooniverse

Website informasi flora dan fauna berbahasa Indonesia: katalog spesies, peta zona, konservasi, cerita dan fakta, info kunjungan, dan kuis kecil ZooQuest. Dibuat untuk tugas akhir mata kuliah Desain Front-End, Informatika, Universitas Teknologi Yogyakarta. Isinya hanya front-end (HTML, Tailwind CSS, JavaScript), tanpa tiket, login, atau pembayaran.

## Isi folder

```
index.html            kerangka halaman (navbar, footer, tempat konten)
css/tailwind.css      hasil build Tailwind (sudah jadi, tidak perlu diedit)
css/style.css         CSS tambahan: font lokal, fokus, animasi
js/fotos.js           daftar foto lokal (diisi oleh tools/ambil-foto.py)
js/data.js            data spesies, zona, fasilitas, jadwal, artikel
js/components.js      kartu, breadcrumb, ikon, pemuat foto
js/peta.js            peta zona ilustratif (SVG), zoom, geser, rute
js/pages.js           semua halaman dan kuis
js/app.js             tombol, event, router, inisialisasi
assets/fonts/         Inter dan Poppins
assets/img/           tempat foto spesies
tools/                skrip pengunduh foto
tailwind.config.js    warna dan pengaturan Tailwind
```

## Peta Zona

Petanya digambar lewat kode (SVG), jadi tajam di ukuran berapa pun dan tidak butuh berkas gambar. Isinya jalur dengan plaza, danau, enam zona dengan ikon satwa masing-masing, kubah burung, kebun bunga, dan enam fasilitas berkode warna.

- Klik zona (di peta atau di daftar) untuk melihat ringkasan, spesies, dan rute dari pintu masuk. Klik lagi untuk membatalkan.
- Tombol + dan - mengatur zoom, tombol bingkai mengembalikan tampilan penuh. Peta bisa digeser dengan menyeret, dan Ctrl + roda mouse (atau cubit di trackpad) juga memperbesar.
- Tab Fasilitas menampilkan daftar fasilitas, dan mengklik salah satunya membawa peta ke lokasinya. Chip di legenda menyembunyikan atau menampilkan tiap jenis fasilitas.
- Tombol unduh menyimpan peta sebagai SVG. Tombol layar penuh membuka peta satu layar.
- Alamat `#peta-primata` dan sejenisnya langsung membuka peta dengan zona itu terpilih.

Letak zona, jalur, dan fasilitas ada di `js/peta.js` (objek `ZG`, `PT`) dan `js/data.js` (daftar `FAC`). Ubah angkanya, lalu muat ulang halaman.

## Membuka di komputer

Klik dua kali `index.html`. Tidak perlu install apa pun. Kalau mau lewat server lokal: `python -m http.server 8000`, lalu buka `http://localhost:8000`.

## Foto

Situs mencari foto dengan urutan ini: folder `assets/img`, lalu Wikipedia (online), lalu kotak berlabel kalau keduanya gagal.

Supaya foto tersimpan di proyek dan tidak bergantung pada internet pengunjung, jalankan sekali dari folder utama (butuh Python 3 dan internet):

```
python tools/ambil-foto.py
```

Skrip mengunduh foto utama dan beberapa foto galeri tiap spesies, memperbarui `js/fotos.js`, dan menulis kredit fotonya ke `assets/img/CREDITS.md`. Setelah itu commit folder `assets/img` dan `js/fotos.js`. Pakai `--paksa` kalau ingin mengunduh ulang. Judul artikel Wikipedia yang dipakai ada di `tools/daftar-foto.json`.

Kalau skrip tidak dijalankan, foto tetap muncul di situs yang sudah online selama pengunjungnya tersambung internet.

## Deploy ke GitHub Pages

1. Buat repositori baru di GitHub, lalu dari folder proyek:
   ```
   git init
   git add .
   git commit -m "Zooniverse"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Di repositori, buka Settings, lalu Pages. Pada Source pilih "Deploy from a branch", branch `main`, folder `/ (root)`, lalu Save.
3. Tunggu sekitar satu menit. Alamatnya `https://USERNAME.github.io/NAMA-REPO/`.

Semua tautan memakai alamat relatif dan rute `#`, jadi aman di subfolder dan tidak perlu pengaturan tambahan.

## Mengubah tampilan

Kelas Tailwind ada di `index.html` dan `js/*.js`. Setelah mengubahnya, bangun ulang CSS:

```
npm install        (cukup sekali)
npm run build:css
```

`npm run watch:css` membangun ulang otomatis saat file disimpan. Warna ada di `tailwind.config.js`. Tanpa Node.js pun situs tetap jalan, karena `css/tailwind.css` sudah disertakan.

## Menambah spesies

Salin satu objek di array `S` pada `js/data.js`, lalu ubah isinya. Isi `w` dengan judul artikel Wikipedia bahasa Inggris untuk spesies itu (dipakai untuk mencari foto), dan tambahkan judul yang sama di `tools/daftar-foto.json` kalau ingin fotonya ikut diunduh.

## Rute halaman

| Rute | Halaman |
|---|---|
| `#beranda` | Beranda |
| `#eksplorasi` | Eksplorasi Flora & Fauna |
| `#fauna-komodo`, `#flora-bunga-bangkai` | Detail spesies (id ada di `js/data.js`) |
| `#peta`, `#peta-primata` | Peta Zona, tanpa dan dengan zona terpilih |
| `#zona-primata` | Detail Zona |
| `#konservasi`, `#konservasi-glosarium` | Konservasi dan Glosarium |
| `#cerita`, `#artikel-<id>` | Cerita & Fakta dan detail artikel |
| `#kunjungan` | Info Kunjungan |
| `#zooquest` | ZooQuest |

Alamat yang tidak dikenal menampilkan halaman 404, dan kegagalan render menampilkan halaman "Halaman gagal dimuat" dengan tombol Coba Lagi.

## Catatan

- Data spesies, zona, jadwal, dan artikel adalah data contoh.
- Pemutar suara di halaman detail fauna masih contoh, belum ada berkas audio.
- Peta zona berupa ilustrasi SVG. Tombol unduh menyimpan petanya sebagai berkas SVG.
- Foto dari Wikipedia dan Wikimedia Commons memakai lisensi masing-masing, lihat `assets/img/CREDITS.md` setelah foto diunduh.

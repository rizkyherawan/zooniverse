# Zooniverse

Website informasi flora dan fauna berbahasa Indonesia: katalog spesies, peta zona, konservasi, cerita dan fakta, info kunjungan, dan kuis kecil ZooQuest. Dibuat untuk tugas akhir mata kuliah Desain Front-End, Informatika, Universitas Teknologi Yogyakarta. Isinya hanya front-end (HTML, Tailwind CSS, JavaScript), tanpa tiket, login, atau pembayaran.

## Isi folder

```
index.html            kerangka halaman (navbar, footer, tempat konten)
css/tailwind.css      hasil build Tailwind (sudah jadi, tidak perlu diedit)
css/style.css         CSS tambahan: font lokal, fokus, animasi
js/fotos.js           daftar foto lokal (diisi oleh tools/ambil-foto.py)
js/data.js            zona, fasilitas, jadwal, artikel, status konservasi, glosarium
js/spesies.js         56 spesies: taksonomi, deskripsi, habitat, ekosistem, fakta
js/components.js      kartu, breadcrumb, ikon, pemuat foto
js/peta.js            peta zona ilustratif (SVG), zoom, geser, rute
js/pages.js           semua halaman dan kuis
js/app.js             tombol, event, router, inisialisasi
assets/fonts/         Inter dan Poppins
assets/img/           tempat foto spesies
assets/sound/         berkas suara satwa (mis. harimau_sumatera.mp3)
tools/                skrip pengunduh foto
tailwind.config.js    warna dan pengaturan Tailwind
```

## Peta Zona

Petanya digambar lewat kode (SVG), jadi tajam di ukuran berapa pun dan tidak butuh berkas gambar. Isinya jalur kerikil dengan plaza dan air mancur, danau dan sungai kecil berjembatan, enam zona berpagar tanaman dengan ikon satwa masing-masing, kubah burung, kebun bunga dan rumah kaca, bangunan fasilitas, area parkir, serta pengunjung dan burung yang bergerak pelan (dimatikan otomatis bagi pengguna yang menonaktifkan animasi).

- Klik zona (di peta atau di daftar) untuk melihat ringkasan, rute dari pintu masuk, dan daftar lengkap flora dan fauna di zona itu. Daftarnya bisa disaring per jenis dan tiap itemnya tertaut ke halaman detail. Klik lagi untuk membatalkan.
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

Skrip mengunduh foto utama dan beberapa foto galeri tiap spesies, dengan melewati berkas yang kemungkinan perangko, ilustrasi, peta, atau lukisan, memperbarui `js/fotos.js`, dan menulis kredit fotonya ke `assets/img/CREDITS.md`. Setelah itu commit folder `assets/img` dan `js/fotos.js`. Pakai `--paksa` kalau ingin mengunduh ulang. Judul artikel Wikipedia yang dipakai ada di `tools/daftar-foto.json`.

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

## Isi data

Setiap spesies di `js/spesies.js` punya nama dan nama latin, kelas, status konservasi, zona, habitat, deskripsi ringkas dan lengkap, lima fakta singkat, fakta unik, lima tab (karakteristik, habitat, pola makan, perilaku, upaya konservasi), peran dalam ekosistem, dan klasifikasi ilmiah (kerajaan sampai genus). Halaman detail memakai semuanya, dan bagian Spesies terkait dihitung dari klasifikasi itu: satu genus tampil lebih dulu, lalu satu famili, satu ordo, dan satu kelas.

Untuk menambah spesies, salin satu objek di array `S` pada `js/spesies.js` lalu ubah isinya.

- `tx` berisi `'Ordo|Famili|Genus'`. Kerajaan, filum, dan kelas diambil dari kelas di `CL` (`js/components.js`). Untuk kelompok yang berbeda, misalnya ikan bertulang rawan atau tumbuhan runjung, isi `o:['Kerajaan','Filum','Kelas']`.
- `w` berisi judul artikel Wikipedia bahasa Inggris untuk mencari foto. Isi lebih dari satu judul kalau ragu, situs mencoba satu per satu.
- `z` adalah id zona (`mamalia`, `primata`, `burung`, `reptil`, `cakar`, `flora`), `h` salah satu dari lima habitat.

Tambahkan juga judul yang sama di `tools/daftar-foto.json` kalau fotonya ingin ikut diunduh oleh skrip.

## ZooQuest

Soal dibuat otomatis dari data spesies, jadi setiap tambahan spesies langsung ikut masuk kuis. Ada sebelas jenis soal: status konservasi, nama latin, zona, kelas, habitat, famili, ordo, jenis makanan, persebaran, fakta unik, dan menebak spesies dari deskripsinya. Soal tebak foto muncul untuk spesies yang fotonya sudah tersimpan. Pilihan jumlah soal 5, 10, 15, atau 20, dan satu spesies paling banyak muncul dua kali dalam satu kuis.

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
- Pemutar suara di halaman detail fauna mendukung berkas audio lokal melalui properti `a` di `js/spesies.js` (sudah terpasang untuk Harimau Sumatera di `assets/sound/harimau_sumatera.mp3`); spesies lain dengan `a:1` masih memakai pemutar contoh.
- Peta zona berupa ilustrasi SVG. Tombol unduh menyimpan petanya sebagai berkas SVG.
- Foto dari Wikipedia dan Wikimedia Commons memakai lisensi masing-masing, lihat `assets/img/CREDITS.md` setelah foto diunduh.

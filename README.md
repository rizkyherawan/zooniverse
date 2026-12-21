# Zooniverse V6.5 — Living Wildlife

Proyek edukasi flora & fauna UTY, upgrade dari V5 yang mengembalikan peta ilustrasi hidup dari V3, memperbaiki foto beranda dan mengganti fitur favorit/paspor dengan alat interaktif. Detail spesies, artikel, font, foto, kredit, akun, tiket dan ZooQuest tetap dipertahankan. Aplikasi ini **prototipe akademik**, bukan sistem operasional kebun binatang sungguhan.

## Pembaruan V6.5 — Living Wildlife

<<<<<<< HEAD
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
=======
- **Hero hijau jade tua** dengan judul putih dan aksen hijau muda, ruang tulisan luas dan foto terpisah dari teks. **18 foto pilihan** lanskap mendekati 3:2 menampilkan subjek utuh (bukan potret yang terpotong); berganti otomatis setiap 3 detik. `object-fit: contain` mempertahankan gambar asli tanpa zoom, crop, atau latar blur. Foto katalog lainnya tidak dihapus, tetapi tidak dipaksakan masuk carousel.
- **56/56 spesies** memiliki foto galeri beranda. Empat yang sebelumnya tidak diberi preview (Arwana Asia, Macan Dahan Sunda, Raja Laut, Sanca Kembang) dipulihkan menggunakan foto lokal yang tersedia. Raja Laut adalah spesimen museum dan Macan Dahan Sunda memakai dokumentasi lapangan, bukan foto studio. Foto referensi ditandai sesuai metadata. Jika thumbnail gagal, gunakan foto penuh atau alternatif milik spesies yang sama; spesies baru tanpa foto tetap ditandai apa adanya.
- **Habitat hidup:** 12 sprite WebP naturalistik punya animasi idle berbeda, termasuk langkah kaki harimau berlapis dan gerak komodo secara stilisasi, kepakan sayap elang berlapis, sirip renang penyu, gerak hiu paus, lompatan jalak, ayunan bekantan serta goyangan flora. Saat diketuk, terjadi atraksi lain (auman/cakar visual, salto, terbang tinggi, berenang, kilau bunga). Setelah selesai kembali ke idle. Ilustrasi dibuat dengan AI; gerakan merupakan efek edukasi 2D, bukan rekaman biologis atau animasi anatomis akurat.
- **Ringan:** aset peta lokal WebP (terrain + 12 sprite sekitar 602 KB), lapisan kaki/sayap/sirip memanfaatkan ulang gambar yang sama, tidak ada video/GIF tambahan atau filter bergerak. Animasi transform dijeda ketika keluar viewport/tab disembunyikan, saat drag, melalui tombol Jeda animasi atau bila preferensi OS mengurangi gerakan. Rute diubah pada overlay saja. Zoom, drag satu update per frame, peta lebar, mode tampilan, dan unduh SVG mandiri tetap ada.
- **Daftar spesies per habitat kembali:** klik titik habitat atau tombol Lihat spesies, lalu telusuri seluruh flora/fauna habitat tersebut. Daftar dapat juga dipilih secara independen tanpa mengubah rute. Setiap spesies menautkan langsung ke profil. Jumlah mengikuti katalog/database aktif.
- Tombol **Suara nonaktif/aktif** memberi opsi mendengarkan cuplikan rekaman asli hingga 5 detik apabila satwa memiliki rekaman. Suara hanya dimulai setelah tindakan pengguna; pemutar penuh tersedia di detail.
- **16 rekaman asli lokal**, termasuk 5 tambahan: buaya muara, kakatua jambul kuning, katak merah, katak pohon terbang, merak hijau. Lima tambahan berlisensi CC BY-NC 4.0, sehingga khusus prototipe akademik nonkomersial. Tombol pemutar menyatakan lisensi. Tidak ada suara generik atau tiruan satwa. Audio lapangan dapat memuat suara latar; Gajah Sumatera masih memakai referensi Gajah Asia, bukan konfirmasi subspesies.
- **Sebelum penggunaan komersial** (tiket berbayar nyata, monetisasi, dan sebagainya): buat salinan proyek, jalankan `npm run audio:commercial` di folder salinan untuk menghapus lima rekaman NC dari file dan manifest. Cek juga kredit foto dan ketentuan hosting. Jangan gunakan sumber NC dalam deployment komersial tanpa izin. Data tiket masih simulasi.
- Tidak ada perubahan skema database. Login, profil, Zoo Guide, Bandingkan, Rencana Kunjungan, CRUD, tiket dan ZooQuest dipertahankan.

## Pembaruan V6.2 — Forest Serenity (dipertahankan)

- Palet sepuluh tingkat hijau dari forest gelap hingga mint hampir putih; kontras status konservasi, keberhasilan/kesalahan, dan pembeda zona peta tetap dipertahankan.
- Hero responsif dua panel. Teks tidak tertimpa foto; foto tidak tertutup overlay hijau. Pada V6.5 foto yang tak cocok tidak dimasukkan ke carousel.
- **56 spesies (40 fauna, 16 flora)** di katalog; V6.5 menggunakan 18 foto pilihan pada carousel, berganti otomatis setiap 3 detik. Kontrol sebelumnya/berikutnya, jeda dan pemutar langsung melalui daftar pilihan. Preferensi gerakan terbatas dihormati.
- Semua spesies langsung tampil pada galeri beranda; tab Semua/Fauna/Flora, pencarian nama umum atau ilmiah, serta tautan ke detail tiap spesies.
- 56 sampul WebP dan 56 thumbnail; 28 dari rekaman foto iNaturalist berlisensi terbuka, 8 dari file sumber Wikimedia Commons, 20 dipilih ulang dari foto V6.1. Foto arsip tidak dihapus. Kredit dan lisensi setiap foto bisa ditemukan di lightbox atau `public/assets/img/CREDITS.md`.
- Foto spesies langka tidak selalu merupakan potret hidup terbaru: Badak Jawa memakai dokumentasi historis, Raja Laut memakai spesimen museum, Babirusa dan Tarsius bertanda foto referensi takson. Foto kantong semar dapat memperlihatkan hibrida. Tidak ada gambar AI yang disamarkan sebagai foto spesies.
- Migrasi katalog menggunakan marker `photos-v62`; otomatis pada SQLite, dan lewat `npm run seed:firebase` pada Firebase. Hanya daftar foto bawaan lama yang sama persis diperbarui; pilihan foto admin, data spesies lain, akun, reservasi, dan skor tidak ditimpa. Backup database sebelum memperbarui.

## Pembaruan V6.1 — Suara satwa asli (dipertahankan)

Pemutar simulasi diganti dengan **11 rekaman nyata** dalam MP3 lokal: Harimau Sumatera, Orangutan Kalimantan, Orangutan Sumatera, Owa Jawa, Gajah Sumatera (referensi Gajah Asia; subspesies belum terkonfirmasi), Burung Enggang, Rangkong Gading, Elang Jawa, Jalak Bali, Kasuari Gelambir Ganda, dan Katak Pohon Raksasa. Rekaman merupakan contoh panggilan/komunikasi; audio lapangan mungkin mengandung suara latar. Pemutar mendukung play, pause, seek, volume, dan durasi asli, serta mengumumkan kegagalan memuat. Gunakan tab **Ada suara** di Eksplorasi untuk menemukan semuanya. Satwa yang belum mempunyai rekaman berlisensi yang sesuai ditandai tanpa suara; tidak ada audio generik atau simulasi.

Sumber, nama takson, durasi, lisensi dan pengubahan audio tercantum dalam `public/assets/audio/CREDITS.md` dan manifest. File lokal tidak membutuhkan unduhan tambahan. Backend lokal mendukung HTTP byte range untuk MP3. Semua 223 foto asli tetap disimpan, tetapi foto yang kurang relevan tidak dipakai dalam galeri bawaan V6.2.

**Hasil tes terbaru:** [docs/PENGUJIAN_V6.5.md](docs/PENGUJIAN_V6.5.md).

**Panduan deployment lengkap khusus CMD Windows:** [docs/PANDUAN_FIREBASE_VERCEL.md](docs/PANDUAN_FIREBASE_VERCEL.md).

## 1. Langsung jalankan di Windows

**Tidak perlu Python, tidak perlu mengunduh foto, tidak perlu akun cloud.**

1. Ekstrak ZIP ke folder yang kamu inginkan.
2. Instal Node.js 22 LTS (minimal **22.13**, gunakan patch terbaru dalam seri 22) dari https://nodejs.org/ jika belum punya.
3. Buka folder `zooniverse-v6.5` di VS Code, pilih Terminal > Select Default Profile > Command Prompt, kemudian New Terminal.
4. Jalankan:

```bat
node -v
npm start
>>>>>>> dac6996d8aeb99c14bb61545fa58c6769d4cf8f3
```

5. Buka **http://127.0.0.1:3000**. Tekan Ctrl+C di terminal untuk menghentikan.
   Jika port 3000 terpakai, jalankan `set PORT=3001` lalu `npm start` dan buka port 3001.

Mode lokal dapat berjalan tanpa `npm install` karena menggunakan modul SQLite bawaan Node.js dan CSS hasil build yang sudah disertakan. Jika mau mengedit CSS, menjalankan backend Firebase, atau deploy, jalankan:

```bat
npm ci
npm run build
npm test
npm start
```

> Apabila PowerShell memblokir npm.ps1, gunakan `npm.cmd start`, `npm.cmd ci`, dan `npm.cmd test`. Tidak perlu mengubah kebijakan keamanan PowerShell.

Database lokal dibuat otomatis di `.data/zooniverse.db`. Seed hanya sekali; perubahan admin dan reservasi tetap ada setelah server dimatikan. Backup database ketika server berhenti. Aplikasi lokal bind ke 127.0.0.1 (tidak membuka demo admin ke jaringan). Untuk demo, tidak perlu file `.env`.

### Akun lokal

| Role | Email | Password |
|---|---|---|
| Admin | admin@zooniverse.test | AdminDemo2026! |
| Guest | guest@zooniverse.test | GuestDemo2026! |

Akun demo **hanya tersedia di SQLite lokal**. Jangan gunakan kredensial ini pada cloud produksi. Pengunjung anonim dapat membaca katalog, peta, artikel, dan mengerjakan ZooQuest; pengunjung yang login dapat membuat dan melihat reservasi sendiri. Admin memiliki akses pengelolaan data.

## 2. Fitur baru V6

| Fitur | Implementasi |
|---|---|
| Beranda baru | Foto lokal pilihan, komposisi layar terbagi, wajah satwa terlihat jelas. Carousel otomatis tiap 3 detik dengan crossfade, pergeseran lembut, tombol sebelumnya/berikutnya, indikator slide, jeda dan dukungan reduced motion. |
| Peta ilustrasi animasi | Habitat organik dengan pohon, sungai, danau, gunung, ikon satwa, fasilitas, pengunjung dan garis rute bergerak. Pilih habitat lewat ikon atau checklist. Zoom 100–300%, geser setelah zoom, reset, jeda, unduh SVG. Dijkstra tetap menghitung rute dari graf berarah berdasarkan habitat. |
| Zoo Guide | Tanya jawab berdasarkan data katalog; mendukung pertanyaan makanan, habitat, ukuran, status, ciri, fakta, peran ekologis, tiket, dan rute. Pertanyaan lanjutan mengingat spesies sebelumnya. Bukan AI generatif, tidak memakai API key. |
| Bandingkan spesies | Dua profil yang dapat dipilih dan ditukar, perbandingan kelas, habitat, konservasi, persebaran, karakteristik sepadan dan peran ekologis. Tersedia juga dari detail spesies. |
| Rencana kunjungan | Masukkan durasi, anggaran, jumlah orang, minat, serta habitat wajib opsional. Enumerasi kombinasi lima habitat dan pilih rute dengan jumlah spesies relevan terbanyak dalam batas. Tampilkan alternatif, estimasi biaya dan waktu. Terapkan langsung ke peta atau tiket. |
| Login & registrasi | Nama panggilan, email, password dan konfirmasi, sesi server, role guest/admin. |
| Profil | Nama, bio, avatar, riwayat ZooQuest, skor terbaik, tiket, pintasan fitur interaktif dan pengaturan peringkat publik. |
| ZooQuest | Latihan anonim; akun login memperoleh penilaian server, sesi dapat dilanjutkan, riwayat, skor dan peringkat opt-in. |
| Admin | CRUD spesies/artikel, kelola harga, kapasitas dan status zona, transaksi reservasi dan statistik komunitas. |

Paspor dan favorit tidak lagi ditampilkan. Endpoint/database legacy tetap tersedia untuk kompatibilitas dan agar data pengguna V5 tidak dihapus. Ketiga alat baru bisa digunakan tanpa akun; Guide dan Planner memakai backend saat terhubung dan katalog lokal sebagai fallback. Percakapan dan hasil rencana sementara tidak disimpan antar-sesi; riwayat kuis dan reservasi tetap tersimpan.

### Demo V6 yang disarankan

<<<<<<< HEAD
- Data spesies, zona, jadwal, dan artikel adalah data contoh.
- Pemutar suara di halaman detail fauna mendukung berkas audio lokal melalui properti `a` di `js/spesies.js` (sudah terpasang untuk Harimau Sumatera di `assets/sound/harimau_sumatera.mp3`); spesies lain dengan `a:1` masih memakai pemutar contoh.
- Peta zona berupa ilustrasi SVG. Tombol unduh menyimpan petanya sebagai berkas SVG.
- Foto dari Wikipedia dan Wikimedia Commons memakai lisensi masing-masing, lihat `assets/img/CREDITS.md` setelah foto diunduh.
=======
1. Buka Beranda, tunggu 3 detik dan uji jeda/prev/next.
2. Buka Peta & Rute. Klik zona, kosongkan/pilih semua, perbesar dan seret peta, jeda animasi. Lihat urutan dan jarak.
3. Buka Zoo Guide, tanya “Apa makanan Komodo?” lalu “Bagaimana habitatnya?”
4. Buka Bandingkan, pilih Harimau Sumatera dan Orangutan Kalimantan. Tukar posisi atau buka detail.
5. Buka Rencana Kunjungan, pilih durasi 150 menit, anggaran Rp75.000 untuk 1 orang. Terapkan rekomendasi ke peta atau buka tiket. Uji juga anggaran yang terlalu rendah.
6. Login/daftar, edit profil, pesan tiket, kerjakan ZooQuest 5 soal, lihat riwayat dan peringkat (opt-in).
7. Masuk admin untuk menguji CRUD dan pengelolaan reservasi.

## 3. Fitur V4 yang dipertahankan

| Masukan | Implementasi V6 |
|---|---|
| Zona berdasarkan habitat | Hutan Hujan Tropis (38), Savana (5), Lahan Basah (3), Pegunungan (4), Pesisir & Laut (6). Mapping berdasarkan habitat utama dalam data V3, bukan klasifikasi baru yang lengkap. |
| Rute paling cepat | Dijkstra pada state (titik, himpunan zona yang sudah dikunjungi), graf berarah dan berbobot meter. Seluruh kombinasi zona mencari jarak minimum dari pintu masuk ke pintu keluar. |
| Jalur khusus per zona | Cabang khusus habitat dengan checkpoint, jalan utama dan shortcut, peta dan urutan dinamis, dapat unduh SVG dan pilih zona langsung. |
| Transaksi tiket | Reservasi per zona dan jumlah pengunjung, harga dihitung server, kuota per tanggal, status menunggu/dikonfirmasi/dibatalkan/check-in. |
| Login admin / guest | RBAC server-side, login dan pendaftaran guest, session HttpOnly; admin dapat CRUD spesies/artikel, mengatur harga, kuota, status zona, mengelola reservasi, melihat log. |
| ZooQuest | Tropis dan Subtropis, kategori lama tetap tersedia. Jumlah soal disesuaikan dengan pool. |
| Logo Mitra | Placeholder di beranda dan konservasi dihapus. |
| Carousel | Lima foto hero berputar setiap 3 detik, tombol manual dan jeda, berhenti ketika tab tersembunyi. |
| Foto | 223 aset foto asli + 112 varian WebP baru (56 sampul dan 56 thumbnail); foto yang ditampilkan dikurasi. Tidak ada permintaan foto otomatis ke Wikipedia. |

### Rute dan tiket simulasi

Graf adalah model ilustrasi, bukan denah aktual/GPS. Semua jalur diarahkan untuk sirkulasi satu arah; jarak maksimum dan waktu berjalan berdasarkan bobot yang ditetapkan untuk demo. Dengan semua zona, rute 2.765 m, sekitar 40 menit berjalan, tanpa mengulang segmen (belum termasuk waktu melihat koleksi). Pilihan satu habitat juga diberi jalur khusus. Kuota dan harga awal merupakan **asumsi**, bukan tarif nyata:

| Habitat | Tarif simulasi / pengunjung | Kuota / hari |
|---|---:|---:|
| Hutan Hujan Tropis | Rp25.000 | 180 |
| Savana | Rp20.000 | 120 |
| Lahan Basah | Rp15.000 | 90 |
| Pegunungan | Rp15.000 | 90 |
| Pesisir & Laut | Rp20.000 | 120 |

Reservasi menahan kuota sampai dibatalkan; pending belum otomatis kedaluwarsa. Admin dapat konfirmasi (bukan konfirmasi pembayaran), membatalkan, atau check-in pada tanggal kunjungan. Pembayaran selalu **belum ditagih**. Tidak ada payment gateway, QR validasi produksi, ataupun pengiriman email. Harga lama tersimpan walau harga zona diubah.

### Sumber iklim

Kategori tropis mengikuti konteks katalog Indonesia yang diwarisi; tag subtropis adalah contoh jangkauan yang dapat tumpang tindih dengan tropis: penyu hijau, hiu paus, dan bakau. Tag ini bukan pengelompokan eksklusif dan belum merupakan audit seluruh persebaran spesies.

- Penyu hijau: https://www.boem.gov/newsroom/ocean-science-news/green-sea-turtles
- Hiu paus: https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/
- Bakau: https://pza.sanbi.org/rhizophora-mucronata

## 4. Demo rute dan reservasi

1. Buka Beranda dan tunggu 5 detik: foto hero berganti otomatis.
2. Klik Peta Zona, pilih 2–5 habitat, tunjukkan urutan dan estimasi jarak.
3. Pilih Reservasi zona terpilih lalu atur tanggal/pengunjung.
4. Masuk akun guest dan buat reservasi. Salin kode reservasi.
5. Keluar dan masuk akun admin. Dashboard > Reservasi > Konfirmasi. Jika tanggal hari ini (WIB), pilih Check-in.
6. Dashboard > Spesies: tambahkan data, edit, kemudian hapus data demo; foto dapat dipilih dari aset lokal. Dashboard > Zona & tarif: ubah harga, kapasitas dan status. Lima zona adalah node tetap graf, jadi zona tidak dihapus/dibuat tanpa perubahan graf.
7. Buka kembali ZooQuest, pilih Tropis/Subtropis dan jawab soal.

## 5. Deployment Firebase + Vercel

Baca panduan langkah demi langkah: **[docs/PANDUAN_FIREBASE_VERCEL.md](docs/PANDUAN_FIREBASE_VERCEL.md)**.

Arsitektur: browser HTML/Tailwind/JavaScript → REST API Node.js di Vercel → Firebase Authentication + Cloud Firestore. Mode lokal menggunakan API yang sama dengan SQLite. Seluruh foto disajikan dari file statis Vercel; tidak membutuhkan Firebase Storage.

## 6. Pengembangan dan struktur

```text
zooniverse-v6/
  public/             Frontend statis + foto lokal, kredit, CSS, JS
    js/route-engine.js  Dijkstra, graf jalur
    js/fullstack.js     Halaman tiket, admin, peta
    js/engagement.js    Akun, profil, ZooQuest
    js/peta.js         Ilustrasi peta dan animasi
    js/experience.js  UI hero, peta, guide, compare, planner, profil
    js/experience-engine.js  Logika guide/planner yang dipakai server dan klien
    css/v6.css         Tampilan V6
  api/service.mjs     Entry point Vercel Function
  server/
    service.cjs       Validator, API, reservasi, RBAC
    engagement.cjs    Profil, penilaian kuis dan peringkat, kompatibilitas data lama
    auth.cjs          Firebase Auth / akun SQLite lokal
    store.cjs         Firestore / SQLite
    seed.json         Katalog awal
    images.json       Daftar aset foto yang diizinkan
    local.cjs         Server lokal
  scripts/setup-firebase.cjs
  tests/              Pengujian API + semua kombinasi rute
  docs/               Panduan & desain backend
  tools/              Unduhan foto V3 (arsip lama, tidak diperlukan)
  firestore.rules     Tolak akses langsung klien
  vercel.json         Build, output publik, header dasar
```

- `npm start` : server lokal.
- `npm run dev` : server restart ketika file backend berubah.
- `npm run build` : compile Tailwind CSS.
- `npm test` : pengujian otomatis backend dan graf.

Lihat [docs/ARSITEKTUR_BACKEND.md](docs/ARSITEKTUR_BACKEND.md) untuk skema database, endpoint, transaksi, dan batasan.

## 7. Migrasi dari V4/V5

- File foto, ID katalog, dan struktur transaksi lama dipertahankan. V6 memakai marker seed-v4 agar data lama tidak tertimpa.
- Bila menggunakan SQLite V4/V5 dan ingin mempertahankan akun/reservasi, hentikan server lama, buat backup folder .data, lalu salin .data ke folder V6 sebelum memulai server. Jangan menimpa database V6 yang sudah berisi aktivitas tanpa backup.
- Jika Firebase dari V4/V5 telah berjalan, gunakan konfigurasi Firebase yang sama (jangan bagikan kredensial). Koleksi baru dibuat otomatis pada pemakaian pertama. Profil akun lama dibuat jika belum ada. Tidak perlu membuat akun baru.
- Jika memakai repo GitHub V4/V5, gunakan branch/copy yang aman untuk upgrade. Pastikan file private tidak ter-commit.
- Riwayat kuis latihan V4 yang sebelumnya tidak tersimpan tidak bisa dipulihkan; hanya sesi server V5 yang selesai masuk riwayat.

## 8. Catatan pengujian dan batasan

- 18 pengujian otomatis lulus pada Node.js 24: katalog, akun, RBAC, CRUD, harga, idempotensi, kuota bersamaan, grading kuis, peringkat opt-in, semua 31 kombinasi rute, tanya jawab kontekstual, dan rekomendasi dalam batas waktu/biaya.
- Lihat laporan pengujian V6.5 untuk hasil Chromium headless, 56 foto galeri, 18 carousel, animasi dan interaksi peta, daftar lima habitat, audio, serta ekspor SVG. Fitur backend diperiksa oleh pengujian Node.js. Tidak diuji pada perangkat Android/iOS fisik.
- Cloud belum dipasang pada akun Firebase/Vercel pengguna; pengujian end-to-end cloud harus dilakukan setelah konfigurasi.
- V6.5 menyertakan 16 rekaman asli (11 awal + 5 khusus nonkomersial); spesies lainnya belum mempunyai audio yang cocok dan dapat digunakan. Data spesies, jadwal, kontak, alamat dan denah adalah data edukasi/prototipe. Periksa ulang status IUCN dan fakta ilmiah sebelum publikasi.
- Kredit foto asli tersedia di `public/assets/img/CREDITS.md`. Jangan gunakan untuk penjualan sungguhan sebelum audit lisensi, atribusi, dan hak penggunaan komersial setiap foto.
- Jangan menyimpan rahasia dalam Git, JS browser, atau folder public. Jangan upload file .data, .env, atau service-account.json.

- Guide hanya merespons data katalog/aturan yang dikenal; bukan chatbot AI umum. Planner menggunakan estimasi durasi dan tarif simulasi, tidak memeriksa ketersediaan kuota hingga pemesanan. Peta bukan GPS.
- Peringkat bersifat opt-in dan berbasis skor terbaik per kategori pada 5 soal. Pengguna dapat mencari jawaban dalam katalog; sistem bukan ujian proctored.
- Backend demo memuat dokumen pribadi pengguna dan agregat admin dalam satu permintaan; untuk skala produksi perlu pagination, agregasi terindeks, rate limit terdistribusi, monitoring dan pengujian keamanan. Mode Firebase belum diuji dengan akun nyata.
>>>>>>> dac6996d8aeb99c14bb61545fa58c6769d4cf8f3

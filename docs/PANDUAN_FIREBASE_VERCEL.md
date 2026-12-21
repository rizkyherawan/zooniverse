# Deploy Zooniverse V6.5 ke Firebase + Vercel (Windows CMD)

**Penting:** versi ini memuat 5 rekaman CC BY-NC untuk demo akademik. Sebelum penggunaan berbayar/komersial, jalankan `npm run audio:commercial` pada salinan proyek dan periksa semua kredit media. Gunakan path folder aktual yang berisi `package.json`; contoh path di bawah hanya bila hasil ekstrak berada di Downloads.

Panduan untuk pemula. Ikuti urutan; jangan lanjut jika langkah sebelumnya menghasilkan error. Proyek bersifat prototipe akademik, pembayaran tiket belum terhubung ke payment gateway.

- Firebase Authentication: login dan register.
- Cloud Firestore: katalog, reservasi, profil, kuis, dan data lain.
- Vercel: frontend, gambar/audio lokal, dan API Node.js.
- SQLite: mode demo di laptop saja, tidak dipakai dalam Vercel.

**Jangan upload .env, private key JSON, password, atau database lokal ke GitHub. Jangan kirim rahasia ke chat.**

## 1 — Ekstrak dan jalankan lokal tanpa Firebase

1. Ekstrak ZIP V6.5 ke lokasi yang benar-benar ada. Contoh: folder Downloads. Jangan mengetik path Documents bila kamu belum memindahkan proyek ke sana.
2. Gunakan folder baru `zooniverse-v6.5` yang berisi package.json dan public. Pertahankan folder zooniverse-v4 sebagai backup; jangan tertimpa.
3. Buka Command Prompt: Windows + R, ketik `cmd`, Enter. Alternatif VS Code: Terminal > Select Default Profile > Command Prompt, kemudian New Terminal. Jangan gunakan PowerShell.
4. Jalankan:

```bat
cd /d "C:\Users\HP\Downloads\Zooniverse_V6.5_Living_Wildlife\zooniverse-v6.5"
dir /a
node -v
npm -v
git --version
```

Pastikan package.json, package-lock.json, server, public, api, vercel.json, .env.example, dan firestore.rules tampil. Jika folder berbeda, sesuaikan path. Instal Node.js versi 22 LTS (22.13 atau lebih baru dalam seri 22) dari https://nodejs.org/ dan Git dari https://git-scm.com/download/win bila perintah tidak dikenal; tutup dan buka ulang CMD.

```bat
npm ci
npm run build
npm test
npm start
```

Buka http://127.0.0.1:3000. Pastikan log memuat mode sqlite. Klik Eksplorasi > Ada suara > Harimau Sumatera, lalu Play. Tes Orangutan, Owa Jawa, Jalak Bali, dan satwa lain yang berkredit audio. Tidak perlu Python, download foto, atau download audio. Album suara adalah rekaman yang disertakan. Satwa tanpa rekaman menampilkan keterangan belum tersedia.

Akun lokal: admin@zooniverse.test / AdminDemo2026!, guest@zooniverse.test / GuestDemo2026!. Ini **hanya** akun demo SQLite, bukan akun cloud.

Tekan Ctrl+C untuk menghentikan server sebelum lanjut. Bila port 3000 digunakan, di CMD: `set PORT=3001`, lalu `npm start`. Setelah selesai, `set PORT=` untuk menghapus pengaturan sementara.

## 2 — Buat atau pilih proyek Firebase

Buka https://console.firebase.google.com/ dan masuk memakai akun Google.

Jika sudah memiliki proyek Firebase Zooniverse V4/V5/V6 dan ingin mempertahankan data cloud yang ada, pilih proyek itu; jangan membuat database kedua. Jika belum pernah punya, klik Create a project, beri nama Zooniverse, pilih project ID unik. Analytics boleh dimatikan. Gunakan Spark untuk demo selama pemakaian masih dalam kuota; tidak perlu billing, Firebase Hosting atau Firebase Storage.

1. **Authentication** > Get started > Sign-in method > Email/Password > Enable > Save. Jangan pilih Email link.
2. **Firestore Database** > Create database > Standard edition/default database > pilih lokasi yang dekat dengan Indonesia dan tersedia, misalnya Jakarta bila ditawarkan. Pilih production mode.
3. Buka Firestore > Rules. Di CMD buka `notepad firestore.rules`. Salin seluruh isi aturan ke Firebase Console > Rules > Publish. Aturan sengaja menolak akses langsung dari klien; Firebase Admin SDK di backend mengakses melalui IAM. Jangan ubah menjadi public read/write.
4. ⚙ Project settings > General > Your apps > ikon Web (</>) > Register app, beri nama Zooniverse Web. Jangan centang Firebase Hosting. Salin nilai **apiKey** dari firebaseConfig (bukan appId, projectId, atau measurementId).
5. Buat folder pribadi di luar proyek:

```bat
mkdir "C:\Users\HP\Documents\private"
```

6. Masuk Project settings > Service accounts > Firebase Admin SDK > Generate new private key. Simpan JSON ke `C:\Users\HP\Documents\private\zooniverse-service-account.json` (pindahkan dari Downloads bila diperlukan). Jangan membagikan isi atau screenshot. Jika organisasi melarang key creation, jangan bypass; minta admin organisasi.

## 3 — Hubungkan proyek lokal dengan Firebase dan seed

Di CMD (tetap folder V6.5):

```bat
copy .env.example .env
notepad .env
```

GANTI semua isi dengan empat baris berikut. Ubah hanya nilai API_KEY_MILIKMU sesuai project yang sama; pastikan path sesuai nama file asli, tanpa .json ganda.

```dotenv
DATA_MODE=firebase
PORT=3000
FIREBASE_WEB_API_KEY=API_KEY_MILIKMU
FIREBASE_SERVICE_ACCOUNT_PATH=C:/Users/HP/Documents/private/zooniverse-service-account.json
```

Simpan dan tutup Notepad. Jangan menampilkan isi file .env di terminal/screenshot. Periksa file key ada (perintah hanya menunjukkan nama file):

```bat
dir "C:\Users\HP\Documents\private\zooniverse-service-account.json"
npm run seed:firebase
```

Katalog awal berhasil diimpor, atau sistem memeriksa migrasi foto bawaan V6.2. Jika menggunakan Firebase lama, backup data terlebih dahulu. Marker photos-v62 memastikan migrasi hanya berjalan sekali; daftar foto yang telah diedit admin tidak diubah. Cek Firebase > Firestore > Data: species, zones, articles, meta. Data SQLite lama tidak otomatis disalin ke Firestore. Seed lama memakai marker seed-v4; data admin yang sudah di Firebase dipertahankan.

## 4 — Buat admin cloud dan tes lokal mode Firebase

1. Firebase > Authentication > Users > Add user. Masukkan email admin yang kamu miliki dan password unik/kuat.
2. Jalankan (ganti contoh email dengan email yang dibuat):

```bat
npm run admin:firebase -- admin-email-kamu@example.com
npm start
```

3. Terminal harus menunjukkan mode firebase. Buka http://127.0.0.1:3000 dan http://127.0.0.1:3000/api/service?action=config; cek mode firebase dalam JSON.
4. Login admin di website, lihat menu CRUD. Setelah perubahan hak admin, logout lalu login kembali.
5. Daftar akun guest baru dari website, booking tiket simulasi, dan lihat reservasi, profil, serta akun pada console Firebase. Uji peta, audio dan ZooQuest. Bila semua berhasil, tekan Ctrl+C.

## 5 — Upload kode ke GitHub

Buka https://github.com/new, buat repository private kosong bernama `zooniverse`. Jangan centang Add README, .gitignore, dan license pada pembuatan repo baru karena proyek sudah punya file sendiri.

Di CMD folder V6.5:

```bat
git init
git add .
git status --short
```

**BERHENTI dahulu dan periksa output.** .env, node_modules, .data, file private key JSON, .vercel tidak boleh ada dalam daftar file staged; .env.example boleh. public/assets/img dan public/assets/audio harus ikut di-upload. Bila file rahasia ter-stage, gunakan `git rm --cached "nama-file-rahasia"`, perbaiki .gitignore, dan jangan push sebelum bersih.

Setelah dipastikan bersih:

```bat
git commit -m "Zooniverse V6.5 - Living Wildlife and Firebase deployment"
git branch -M main
git remote add origin https://github.com/USERNAME/zooniverse.git
git push -u origin main
```

Ganti USERNAME dengan username GitHub. Jika Git meminta nama/email, isi identitas milikmu menggunakan `git config --global user.name "Nama Kamu"` dan `git config --global user.email "email-github-kamu@example.com"`, kemudian ulangi commit. Login lewat dialog Git Credential Manager bila muncul; jangan menempel password GitHub ke terminal. Jika repository sudah pernah dipakai, jangan force push; cek origin dan riwayat dahulu.

## 6 — Import ke Vercel

1. Buka https://vercel.com/dashboard. Masuk via akun GitHub dan izinkan akses ke repo Zooniverse saja jika diminta.
2. Klik Add New > Project > Import repository zooniverse.
3. Pengaturan (file vercel.json sudah menyertakan build/install/output; tidak perlu mengubah source):
   - Framework Preset: Other.
   - Root Directory: . (root repository, lokasi package.json). Jika repo berisi satu folder pembungkus, pilih folder yang benar.
   - Build Command: npm run build.
   - Install Command: npm ci.
   - Output Directory: public.
   - Node.js: 22.x (engines pada package.json).
4. Sebelum klik Deploy, buka Environment Variables. Tambah tiga baris di Production:

| Name | Value |
| --- | --- |
| DATA_MODE | firebase |
| FIREBASE_WEB_API_KEY | apiKey yang sama dengan .env lokal |
| FIREBASE_SERVICE_ACCOUNT_JSON | seluruh JSON service account, bukan path dan bukan nama file |

Tandai Sensitive bila tersedia. Untuk mendapatkan satu baris JSON dari CMD tanpa menampilkan private key ke terminal:

```bat
node -e "process.stdout.write(JSON.stringify(JSON.parse(require('node:fs').readFileSync(process.argv[1],'utf8'))))" "C:\Users\HP\Documents\private\zooniverse-service-account.json" | clip
```

Paste isi clipboard ke Value FIREBASE_SERVICE_ACCOUNT_JSON di Vercel, simpan, kemudian bersihkan clipboard: `type nul | clip`. Jangan paste di chat/screenshot. Jangan masukkan FIREBASE_SERVICE_ACCOUNT_PATH di Vercel. Aktifkan Preview hanya jika diizinkan menggunakan database tersebut, lebih baik gunakan project staging terpisah.

5. Klik Deploy, tunggu build selesai. Buka domain HTTPS dari Vercel.
6. Jika env baru diubah setelah deploy, buka Deployments > deployment terakhir > Redeploy.

## 7 — Checklist setelah live

- Buka https://DOMAIN.vercel.app/api/service?action=config, pastikan JSON mode firebase.
- Buka Beranda dan Eksplorasi, pastikan gambar dan carousel tampil.
- Eksplorasi > Ada suara, putar Harimau Sumatera, jeda dan geser posisi audio, lalu cek suara satwa lain.
- Uji register/login guest, edit profil, reservasi tiket, hasil ZooQuest, peta, Zoo Guide, Bandingkan, Rencana Kunjungan.
- Login admin, test CRUD pada data uji dan periksa Firestore.
- Pastikan akun demo lokal tidak bisa digunakan di cloud.
- Untuk kasus pembayaran riil, sistem belum menagih uang. Butuh payment gateway, verifikasi transaksi server, audit keamanan/privasi dan izin lisensi aset. Periksa kuota serta plan komersial sebelum aktivasi.

## Troubleshooting

| Masalah | Langkah |
| --- | --- |
| npm.ps1 cannot be loaded | Pakai CMD, bukan PowerShell. |
| node:sqlite tidak ditemukan | Pastikan Node.js 22.13+ dalam major 22. |
| npm ci gagal | Baca pesan error, cek versi Node dan koneksi registry npm; jangan hapus lockfile secara sembarang. |
| API config 500/503 | Cek Vercel Logs, 3 environment variables, project ID yang konsisten, seed, IAM. Jangan share secret. Redeploy setelah perubahan env. |
| Firestore kosong | Jalankan npm run seed:firebase dari laptop setelah .env benar. |
| Login gagal | Cek Email/Password aktif dan apiKey sesuai proyek. |
| Admin tampil guest | Jalankan admin:firebase untuk email yang benar; logout/login. |
| Audio gagal dimainkan di cloud | Cek public/assets/audio ikut Git, file /assets/audio/harimau-sumatera.mp3 terbuka, dan root directory benar. Cari browser console/network. |
| Ingin demo offline | Hentikan server, jangan hapus .env; backup/rename sementara .env di luar repo, lalu npm start dengan DATA_MODE=sqlite. |

Dokumentasi resmi: https://firebase.google.com/docs/admin/setup ; https://firebase.google.com/docs/auth/web/password-auth ; https://firebase.google.com/docs/firestore/security/get-started ; https://firebase.google.com/pricing ; https://vercel.com/docs/environment-variables ; https://vercel.com/docs/functions/runtimes/node-js/node-js-versions ; https://vercel.com/docs/plans/hobby

Catatan pengujian: deployment ke akun Firebase atau Vercel milik pengguna belum dijalankan. Proses membutuhkan autentikasi akun pemilik. SQLite lokal tidak dipakai di Vercel.

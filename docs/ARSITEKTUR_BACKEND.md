# Arsitektur backend Zooniverse V6

## Sistem

```mermaid
flowchart LR
 B[Browser guest / admin] -->|HTTPS JSON + HttpOnly session| API[Node.js REST API /api/service]
 API --> R[RBAC + validation + transaction service]
 R -->|Local| SQL[(SQLite)]
 R -->|Cloud| FA[Firebase Authentication]
 R -->|Cloud| FS[(Cloud Firestore)]
 B --> P[Public photo and font assets]
 B --> G[Directed route graph + Dijkstra]
```

Frontend vanilla JavaScript dan Tailwind. Tidak perlu React/Next karena website V3 sudah SPA. API Node.js di Vercel menggunakan adapter store Firestore; server lokal memakai SQLite. Tidak ada credential Firebase Admin dalam browser.

## Skema dokumen

| Koleksi | ID | Field penting |
|---|---|---|
| species | slug spesies | n,l,k,t,s,z,h,climate,photos,tx,d,ds,fa,tb,f,ek |
| zones | slug habitat (tetap) | n,hb,im,c,d,w,price,capacity,active |
| articles | slug artikel | n,g,d,r,sp,im,im2,p,h,q |
| bookings | hash uid + requestId | code,uid,email,date,quantity,items,total,status,paymentStatus,createdAt,updatedAt |
| inventory | tanggal_zona | date,zoneId,reserved |
| audit | UUID | actor,operation,entity,target,at |
| profiles | hash uid | uid,name,bio,avatar,publicRanking,createdAt,updatedAt |
| favorites | hash uid + speciesId | uid,speciesId,createdAt,updatedAt |
| observations | hash uid + speciesId | uid,speciesId,note,createdAt,updatedAt |
| quiz_attempts | UUID | uid,category,questions (private),answers,score,status,startedAt,completedAt |
| quiz_active | hash uid | attemptId (sesi aktif) |
| quiz_scores | hash uid + category | uid,category,score,total,name,avatar,visible,completedAt |
| meta | seed-v4 | marker seed, tetap dipakai untuk migrasi aman |
| accounts (lokal) | hash email | uid,email,role,password hash+scrypt salt |
| sessions (lokal) | hash token | uid,email,expires |

SQLite menyimpan struktur dokumen tersebut dalam tabel `documents(collection,id,data)` dengan primary key gabungan dan transaksi write-lock. Firestore memakai collection/document asli. Cloud Auth terpisah dari Firestore (tidak menyimpan password di Firestore). Default zona tetap terikat ke node graf; admin dapat mengubah tarif, kuota, deskripsi, status, tapi bukan topologi.

## API kontrak

Setiap respons JSON `{ok:true,data:...}` atau `{ok:false,error:"..."}`. Endpoint: `/api/service?action=...`. Mutasi POST JSON dan cookie sesi.

| Method | action | Role | Keterangan |
|---|---|---|---|
| GET | config | publik | Mode, tanggal WIB, maxDate |
| GET | catalog | publik | Spesies, zona, artikel |
| GET | me | publik | User aktif atau null |
| GET | availability&date=YYYY-MM-DD | publik | Kuota tersedia per zona |
| POST | register | publik | email,password; role guest |
| POST | login | publik | email,password |
| POST | logout | login | Hapus sesi |
| GET | bookings | login | Hanya reservasi sendiri |
| POST | reserve | login | date,quantity,zones,requestId |
| POST | transition | login/admin | id,status; guest hanya batal pending sendiri |
| GET | account | login | Profil sendiri, favorit, paspor, statistik dan 50 sesi selesai, reservasi sendiri |
| POST | profile | login | name,bio,avatar,publicRanking |
| POST | guide | publik | question,context; tanya jawab deterministik dari katalog |
| POST | planner | publik | minutes,budget,visitors,interest,required; enumerasi subset habitat |
| POST | favorite (legacy) | login | speciesId,enabled |
| POST | passport (legacy) | login | speciesId,enabled,note |
| GET | quiz-active | login | Soal aktif (tanpa jawaban benar) |
| POST | quiz-start | login | category,total; resume jika ada sesi aktif |
| POST | quiz-answer | login | id,index,choice; dinilai server, transaksi |
| POST | quiz-abandon | login | id; akhiri sesi tanpa hasil |
| GET | leaderboard&category=campuran | publik | Top 20 opt-in, nama panggilan dan avatar, skor 5 soal |
| GET | admin | admin | Transaksi, log terbaru, foto lokal, statistik komunitas agregat |
| POST | mutate | admin | collection,op,data/id |

Reservasi: validasi tanggal hari ini sampai +90 hari WIB, pengunjung 1–10, zona unik, zona aktif, total dihitung menggunakan harga database, snapshot harga. Dalam satu transaksi baca booking idempotensi, data zona dan kuota; sebelum menulis tolak jika kapasitas kurang; tulis kuota + booking atomik. Saat batal, kurangi reserved dalam transaksi. Konfirmasi hanya oleh admin, check-in hanya pada tanggal reservasi. Tidak menganggap pembayaran berhasil. Reservasi pending belum memiliki masa kedaluwarsa otomatis.

## Algoritma rute

Graf berarah berbobot nonnegatif (meter). State `(node, mask)` merepresentasikan node dan bitmask habitat terpilih yang sudah dilewati. Priority queue sederhana (urut biaya) mengekspansi sisi dengan jarak minimum. Sisi khusus habitat hanya dapat dilalui jika habitat tersebut dipilih. Kondisi goal adalah `exit` dengan seluruh bit terisi. Predecessor menelusuri kembali urutan node. Karena jalur berarah mengikuti sirkulasi satu arah, tidak ada siklus/backtracking pada konfigurasi graf saat ini. Kompleksitas state ~ |V|*2^k; 5 habitat = maksimal 32 mask. Estimasi waktu = ceil(jarak / 70 m per menit). Pengujian membandingkan hasil Dijkstra dengan Bellman-Ford independen pada seluruh 31 kombinasi nonkosong.

## Keamanan dan batasan

- Session HttpOnly, SameSite Lax; Secure pada Vercel. Cloud memeriksa signature, masa berlaku dan revocation Firebase cookie. Role admin dari custom claims; guest tidak dapat mengatur role.
- Password lokal di-hash scrypt + salt; session token acak dan hash di SQLite. Akun lokal hanya tersedia via loopback. Tidak ada data demo admin cloud.
- API periksa role dan ownership, JSON, ukuran body, Origin pada mutasi browser, data input dan referensi. Tidak menyimpan nomor kartu.
- Harga selalu dari database, bukan total dari browser. Idempotency key untuk mencegah double booking retries. Dokumen inventory mencegah overbooking di transaksi bersamaan.
- Firestore rules menolak akses langsung browser; Admin SDK dengan credential server memiliki akses sesuai IAM. Rahasia hanya di env server.
- Prototype: tidak ada CAPTCHA/distributed rate-limit, MFA, email verification/password reset UI, pagination skala besar, expiry otomatis, payment webhook atau hosting production monitoring. Daftar transaksi/admin memuat seluruh dokumen (cocok untuk demo kecil; gunakan pagination dan query index untuk produksi).
- Saat koordinator mengurangi kapasitas di bawah jumlah reserved, existing booking tetap dihormati dan tidak ada reservasi tambahan sampai tersedia kuota. Zona tertutup tidak menghapus data transaksi yang sudah ada.
- Perubahan foto di admin memakai file yang telah tersedia, belum memiliki fitur upload ke cloud storage. Bila perlu foto baru, tambahkan aset berlisensi, update manifest server/images.json, deploy ulang.

## Alur akun dan ZooQuest (V6)

Setelah login/registrasi, server membuat profil default jika belum tersedia. Endpoint favorit dan catatan paspor legacy (tidak tampil di UI V6) menggunakan hash gabungan uid/speciesId; kepemilikan ditentukan dari session, bukan input uid. Profil publik tidak diaktifkan default. Ketika pengguna mengubah pengaturan peringkat, metadata nama, avatar dan visibility untuk skor kategori existing diperbarui dalam transaksi.

Kuis login dibuat dari katalog saat ini. Setiap attempt menyimpan soal dan kunci jawaban di backend, tetapi API hanya mengirim satu soal dan opsi tanpa correctIndex. Pemilihan opsi dikirim ke server; transaksi memeriksa pemilik, urutan, masa berlaku 2 jam, jawaban duplikat, dan menghitung skor. Setelah soal terakhir, riwayat tercatat dan pointer aktif dihapus. Hanya percobaan 5 soal yang dapat memperbarui skor terbaik per kategori. Jika skor sama, skor terdahulu dipertahankan. Sesi tidak selesai tidak masuk riwayat. Guest anonim tetap memakai latihan V4 tanpa riwayat.

Papan peringkat mengembalikan maksimal 20 nama panggilan, avatar, peringkat, skor dan total; tidak mengeluarkan email, UID, bio, catatan, tiket. Admin menerima jumlah agregat global, bukan isi catatan pribadi. Ini bukan sistem ujian proctored; peserta dapat membaca katalog saat kuis berlangsung.

Untuk produksi gunakan query/pagination dan aggregate count Firestore agar pembacaan tidak memuat seluruh dokumen, rate limiter terdistribusi, penghapusan data akun, password reset/verifikasi email, dan uji beban. Foto avatar dipilih dari aset spesies yang sudah tersedia, bukan unggah foto pribadi.

## Alat interaktif V6

Guide mengekstrak nama spesies, kata kunci dan konteks percakapan terakhir, lalu memilih field informasi dari katalog saat ini. Tidak memanggil LLM. Planner menguji seluruh subset habitat aktif (maksimal 31) dan menjalankan Dijkstra untuk masing-masing. Total biaya = jumlah tarif zona × orang; total menit = estimasi berjalan + durasi jelajah tiap zona. Hasil feasible diurutkan menurut kecocokan jumlah spesies, jumlah habitat, waktu, lalu biaya. Tidak ada penyimpanan percakapan/rencana di server; data katalog dibaca ulang. Klien menggunakan engine yang sama ketika backend tidak terhubung.

# Pengujian Zooniverse V6.5 — Living Wildlife

Tanggal pengujian: 19 Desember 2026. Backend lokal SQLite, Node.js 24.24.0. Browser Chromium headless; desktop 1536 × 1000 dan viewport mobile 390 × 844.

## Hasil
- Build Tailwind berhasil; CSS hasil build sudah disertakan.
- **18/18** pengujian otomatis Node.js lulus, termasuk API, autentikasi/RBAC, CRUD, tiket, kuota/idempotensi, ZooQuest, rute, Zoo Guide, planner, migrasi, serta integritas aset.
- Beranda: **56/56** kartu foto berhasil didekode, termasuk 4 yang sebelumnya kosong. Tidak ada placeholder seed; gambar memakai contain. **18/18** gambar carousel berhasil didekode, rasio 1,49–1,51 dan tanpa elemen blur/crop tambahan. Auto-slide 3 detik, kontrol jeda dan pemilihan langsung berfungsi.
- Hero jade tua dan teks terang diperiksa visual desktop dan viewport HP; tidak ada overflow horizontal pada tampilan HP yang diuji.
- Peta: 12 sprite naturalistik, 20 animasi transform ringan (12 idle + 8 lapisan kaki, sayap, sirip). 12/12 atraksi klik diuji dan kembali ke idle. Hitbox tidak ikut bergerak.
- Daftar seluruh spesies berdasarkan habitat: Hutan Hujan Tropis 38, Savana 5, Lahan Basah 3, Pegunungan 4, Pesisir & Laut 6; pemilihan tab tidak mengubah pilihan rute. Klik pin memperbarui daftar zona.
- Peta tetap memanfaatkan 13 file WebP yang sama, tanpa aset GIF/video baru. Terrain + sprite berjumlah sekitar 602 KB. Overlay rute tetap memakai node peta yang sama. Zoom, drag, reset, jeda, berhenti ketika keluar viewport, dan mode gerakan terbatas berhasil.
- Ekspor SVG mandiri berhasil: 13 aset peta tertanam.
- 16 MP3 lokal diuji muat dan playback; suara atraksi tidak aktif secara default. Lima rekaman tambahan khusus nonkomersial; detail kredit ada di assets/audio/CREDITS.md.
- Tidak ada error JavaScript dalam rangkaian pengujian browser.

## Cara menjalankan
Pengguna tidak memerlukan Python. Ekstrak ZIP, buka CMD di folder zooniverse-v6.5, pastikan Node.js 22.13+ dalam seri 22 terpasang, lalu jalankan npm start.

Untuk pengembangan: npm ci, npm run build, npm test.

Pengujian browser dapat diulang dengan Python + Playwright + Chromium (opsional untuk developer); server lokal dijalankan pada port 39565. Tengok tools/test-browser-v65.py.

## Batasan
Foto Raja Laut adalah foto spesimen museum, bukan potret individu hidup. Atraksi berupa ilustrasi edukatif 2D (aset AI, efek dan transform berlapis); bukan dokumentasi biomekanika nyata. Performa FPS di HP fisik belum diukur, dan penerapan Firebase/Vercel pada akun pengguna belum diuji. Peta, rute, harga dan tiket masih simulasi.

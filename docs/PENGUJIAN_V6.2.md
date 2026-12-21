# Pengujian V6.2 — Forest Serenity

- 15 pengujian otomatis Node.js lulus (termasuk API, akses akun, tiket, audio, kuis, rekomendasi rute, planner, 56 sampul dan migrasi foto).
- Build Tailwind berhasil.
- Chromium desktop 1440 × 900: setiap 56 slide dipilih dan foto berhasil didekode, autoplay berpindah dalam interval 3 detik, judul berada sepenuhnya dalam kolom kiri. Filter semua/fauna/flora menghasilkan 56/40/16 kartu; pencarian nama cocok dan kondisi kosong diuji.
- Peta zoom menjadi 135%; detail Harimau Sumatera tetap mempunyai pemutar audio.
- Chromium seluler 390 × 844: lebar dokumen 390 px, tanpa overflow horizontal; judul, pencarian, tombol, dan panel foto berada pada alur vertikal.
- Tidak ada error JavaScript pada skenario browser di atas.
- File asli 223 aset foto dan 11 MP3 dipertahankan tanpa perubahan berdasarkan perbandingan SHA-256 dengan paket V6.1.
- Migrasi diuji memakai SQLite: foto default berubah, foto pilihan admin/teks/reservasi tetap, dan migrasi ulang tidak menimpa data.
- Pengujian lokal memakai lingkungan Node.js 24; target Windows/Vercel tetap Node.js 22 sesuai paket. Firebase/Vercel belum dideploy atau diuji dengan project cloud pengguna.

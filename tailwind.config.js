/** Konfigurasi Tailwind. Warna mengikuti design system Zooniverse. */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        g9: '#14452F', g7: '#1F6B45', g5: '#2E8B57', g1: '#E3F2E9', // hijau hutan
        y6: '#B8821F', y5: '#D9A441', y1: '#FBEFD2',                // kuning sawo
        tx: '#1C2B24', mu: '#5C6B63', bd: '#DCE3DD',                // teks, teks redup, garis
        sage: '#F1F6F0',                                            // latar seksi selang-seling
      },
    },
  },
  plugins: [],
};

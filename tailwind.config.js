/** Konfigurasi Tailwind. Warna mengikuti design system Zooniverse. */
module.exports = {
  content: ['./public/index.html', './public/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        g9: '#123D2D', g7: '#27674D', g5: '#62A784', g1: '#E8F4EC', // hijau hutan
        y6: '#3C8564', y5: '#B2DCC3', y1: '#D1EBDA',                // aksen mint
        tx: '#173B2B', mu: '#536C5F', bd: '#DAE8DF',                // teks, teks redup, garis
        sage: '#F5FAF7',                                            // latar seksi selang-seling
      },
    },
  },
  plugins: [],
};

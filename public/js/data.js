/* Data dummy Zooniverse: status konservasi, zona, spesies, fasilitas, jadwal, artikel, koordinat peta.
   Judul Wikipedia di properti w dipakai untuk mencari foto. */
const ST={CR:['Kritis','#B71C1C','Berisiko sangat tinggi punah di alam liar.'],EN:['Terancam Punah','#E65100','Berisiko tinggi punah di alam liar.'],VU:['Rentan','#F9A825','Bisa terancam punah bila tekanan terhadap populasinya berlanjut.'],NT:['Hampir Terancam','#7CB342','Hampir masuk kategori terancam.'],LC:['Risiko Rendah','#2E7D32','Populasinya relatif aman.'],DD:['Data Kurang','#757575','Datanya belum cukup untuk menilai risiko.']};
const KL=['Mamalia','Aves','Reptil','Amfibi','Pisces','Invertebrata','Tumbuhan'],HB=['Hutan Hujan Tropis','Savana','Lahan Basah','Pegunungan','Pesisir'];
const G=[['Ekosistem','Satu kesatuan makhluk hidup dan lingkungan tempat mereka tinggal.'],['Endemik','Hanya ditemukan di satu wilayah tertentu dan tidak hidup alami di tempat lain.'],['Habitat','Tempat alami suatu makhluk hidup tinggal dan mencari makan.'],['Karnivora','Hewan pemakan daging.'],['Omnivora','Hewan pemakan tumbuhan dan daging.'],['Penyerbuk','Hewan yang memindahkan serbuk sari antarbunga sehingga bunga bisa berbuah.'],['Taksonomi','Ilmu yang mengelompokkan makhluk hidup berdasarkan ciri dan kekerabatannya.'],['Famili','Tingkat pengelompokan di atas genus. Spesies sekeluarga punya banyak ciri yang sama.'],['Genus','Kelompok spesies yang sangat dekat kekerabatannya. Nama genus adalah kata pertama pada nama ilmiah.'],['Ordo','Tingkat pengelompokan di atas famili, misalnya Carnivora untuk pemakan daging.'],['Subspesies','Anggota satu spesies yang hidup di wilayah berbeda dan punya ciri khas sendiri.'],['Pemangsa puncak','Pemangsa di puncak rantai makanan yang hampir tidak punya pemangsa alami.'],['Epifit','Tumbuhan yang menempel pada pohon lain tanpa menghisap makanan dari pohon itu.'],['Herbivora','Hewan pemakan tumbuhan.'],['Liana','Tumbuhan memanjat berkayu yang menjalar pada pohon.']];
const Z=[
  {
    "id": "hutan-tropis",
    "n": "Hutan Hujan Tropis",
    "hb": "Hutan Hujan Tropis",
    "im": "orangutan-kalimantan",
    "c": "#22643E",
    "d": "Jelajahi tajuk hutan, primata, kucing besar, dan flora tropis.",
    "w": "60 menit",
    "price": 25000,
    "capacity": 180,
    "active": true
  },
  {
    "id": "savana",
    "n": "Savana",
    "hb": "Savana",
    "im": "komodo",
    "c": "#A27830",
    "d": "Kenali penghuni padang rumput dan kawasan terbuka.",
    "w": "35 menit",
    "price": 20000,
    "capacity": 120,
    "active": true
  },
  {
    "id": "lahan-basah",
    "n": "Lahan Basah",
    "hb": "Lahan Basah",
    "im": "buaya-muara",
    "c": "#137D7F",
    "d": "Temukan kehidupan rawa, sungai, dan habitat perairan tawar.",
    "w": "30 menit",
    "price": 15000,
    "capacity": 90,
    "active": true
  },
  {
    "id": "pegunungan",
    "n": "Pegunungan",
    "hb": "Pegunungan",
    "im": "edelweis-jawa",
    "c": "#79644B",
    "d": "Pelajari adaptasi flora dan fauna di dataran tinggi.",
    "w": "35 menit",
    "price": 15000,
    "capacity": 90,
    "active": true
  },
  {
    "id": "pesisir",
    "n": "Pesisir & Laut",
    "hb": "Pesisir",
    "im": "penyu-hijau",
    "c": "#226B99",
    "d": "Temukan kehidupan pantai, hutan bakau, dan laut.",
    "w": "40 menit",
    "price": 20000,
    "capacity": 120,
    "active": true
  }
];
const FAC=[{n:'Toilet',g:'toilet',k:'#1565C0',d:'Tersedia di jalur utama kawasan.',x:482,y:650,bd:[44,0]},{n:'Musala',g:'moon',k:'#2E7D32',d:'Tempat wudu tersedia.',x:372,y:448,bd:[-46,8]},{n:'Penyewaan Kereta Bayi',g:'stroller',k:'#00838F',d:'Bisa disewa di jalur utama.',x:392,y:702,bd:[-46,4]},{n:'P3K',g:'cross',k:'#C62828',d:'Petugas berjaga selama jam buka.',x:492,y:486,bd:[0,38]},{n:'Kantin & Resto',g:'food',k:'#E65100',d:'Menu makanan dan minuman.',x:800,y:398,bd:[0,-42]},{n:'Gerai Suvenir',g:'bag',k:'#7B1FA2',d:'Pernak-pernik bertema satwa.',x:590,y:416,bd:[-56,-12]}];
const SCH=[{"n":"Presentasi satwa hutan","h":"Sabtu-Minggu","j":"10.00 WIB","z":"hutan-tropis"},{"n":"Edukasi satwa savana","h":"Setiap hari","j":"11.30 WIB","z":"savana"},{"n":"Edukasi pesisir","h":"Sabtu-Minggu","j":"14.00 WIB","z":"pesisir"}];
const AR=[
{id:'hutan-sehat-rumah-orangutan',n:'Hutan sehat, rumah orangutan',g:'Konservasi',d:'12 Mei 2026',r:5,c:'#1F6B45',sp:'orangutan-kalimantan',im:'orangutan-kalimantan',im2:'hutan',p:['Orangutan menghabiskan hampir seluruh hidupnya di atas pohon. Mereka makan buah, daun, dan kulit kayu, lalu menyebarkan biji lewat kotorannya.','Saat hutan dibuka untuk kebun atau permukiman, orangutan kehilangan makanan dan jalur berpindah. Populasinya turun, dan pemulihannya lambat.'],h:'Apa yang terjadi kalau hutannya hilang?',q:'Orangutan betina melahirkan sekali dalam 6 sampai 9 tahun, jadi populasi yang menyusut sulit pulih cepat.'},
{id:'mengapa-bunga-bangkai-beraroma-kuat',n:'Mengapa bunga bangkai beraroma kuat?',g:'Fakta Unik',d:'28 April 2026',r:4,c:'#7F1D1D',sp:'bunga-bangkai',im:'bunga-bangkai',im2:'rafflesia-arnoldii',p:['Bunga bangkai berbau busuk untuk memancing kumbang dan lalat yang biasa mencari bangkai. Serangga itu membawa serbuk sari dari satu bunga ke bunga lain.','Baunya paling tajam saat bunga mekar penuh, biasanya pada malam hari.'],h:'Kenapa jarang terlihat mekar?',q:'Umbinya perlu bertahun-tahun mengumpulkan energi, lalu bunganya layu setelah beberapa hari.'},
{id:'belang-harimau-tak-pernah-sama',n:'Belang harimau tak pernah sama',g:'Species Story',d:'15 April 2026',r:3,c:'#B45309',sp:'harimau-sumatera',im:'harimau-sumatera',im2:'hutan',p:['Pola belang tiap harimau berbeda, mirip sidik jari. Peneliti memakainya untuk mengenali individu dari foto kamera jebak.','Belang tidak hanya ada di bulu. Kulit di bawahnya juga bergaris.'],h:'Dipakai untuk apa?',q:'Dengan foto kamera jebak, peneliti bisa menghitung harimau tanpa harus menangkapnya.'},
{id:'kantong-semar-pemakan-serangga',n:'Kantong semar, tanaman pemakan serangga',g:'Flora',d:'3 Maret 2026',r:4,c:'#3F6212',sp:'kantong-semar',im:'kantong-semar',im2:'anggrek-bulan',p:['Kantong semar menjebak serangga di dalam kantong berisi cairan pencerna. Tumbuhan ini tumbuh di tanah miskin hara, jadi serangga membantu memenuhi kebutuhan nitrogennya.','Bibir kantong licin sehingga serangga yang hinggap mudah tergelincir masuk.'],h:'Bagaimana cara kerjanya?',q:'Cairan dalam kantong mencerna serangga pelan-pelan, dan tumbuhan menyerap sarinya.'}];
const X={hutan:['Tropical rainforest'],plastik:['Plastic pollution'],kayu:['Sustainable forest management'],keluarga:['Zoo']};

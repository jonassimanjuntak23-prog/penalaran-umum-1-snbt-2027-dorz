import { QuestionItem } from '../types/exam';

export const QUESTIONS_PART_2: QuestionItem[] = [
  {
    id: 16,
    number: 16,
    topic: 'Penalaran Kausal (Paling Mungkin Benar)',
    stem: 'Perusahaan ABC adalah perusahaan yang paling banyak menghasilkan produk gawai yang berkualitas. Makin banyak menghasilkan produk gawai yang berkualitas, makin tinggi angka penjualan di perusahaan tersebut,\nBerdasarkan informasi di atas, manakah pernyataan sebab-akibat berikut yang PALING MUNGKIN BENAR?',
    choices: [
      { key: 'A', text: 'Banyaknya gawai berkualitas yang dihasilkan oleh perusahaan ABC berkontribusi pada tingginya angka penjualan di perusahaan tersebut.' },
      { key: 'B', text: 'Perusahaan ABC memiliki jaringan distribusi yang lebih baik daripada perusahaan lain.' },
      { key: 'C', text: 'Tingkat penjualan perusahaan gawai lain lebih rendah.' },
      { key: 'D', text: 'Rendahnya tingkat penjualan di perusahaan lain pasti disebabkan oleh gawai.' },
      { key: 'E', text: 'Keputusan untuk membeli gawai bergantung pada kualitas gawai.' },
    ],
    correctAnswer: 'A',
    irt: { a: 0.9, b: -0.75 },
    explanation: {
      answerKey: 'A',
      concept: 'Korelasi Sebab-Akibat Proporsional',
      formal:
        'Premis teks:\n1. Perusahaan ABC paling banyak menghasilkan produk gawai berkualitas.\n2. Semakin banyak gawai berkualitas yang dihasilkan → semakin tinggi angka penjualan perusahaan tersebut.\n\nOpsi A menyatakan bahwa banyaknya gawai berkualitas di perusahaan ABC **berkontribusi** pada tingginya angka penjualan di perusahaan tersebut — ini paling setia pada hubungan sebab-akibat dalam teks tanpa menambahkan asumsi di luar bacaan.',
      fastTrick:
        'Cari opsi yang tetap menyebut "Perusahaan ABC", "banyak gawai berkualitas", dan "tingginya angka penjualan" tanpa kata mutlak ("pasti"). Langsung ketemu A!',
      wrongOptions: {
        A: 'Kunci benar — menerjemahkan langsung hubungan sebab-akibat positif di dalam teks.',
        B: 'Di luar bacaan — jaringan distribusi sama sekali tidak disinggung.',
        C: 'Terlalu jauh — bisa saja perusahaan lain punya faktor penjualan tinggi lain (misalnya harga murah atau promosi).',
        D: 'Berlebihan dan memakai kata mutlak "pasti" yang tidak dijamin teks.',
        E: 'Terlalu menyempitkan — seolah keputusan membeli hanya bergantung pada kualitas, padahal teks bicara jumlah produksi berkualitas → penjualan ABC.',
      },
      conclusionAndTips:
        'Kesimpulan: A. Tips SNBT: Opsi yang memuat kata "berkontribusi" atau "berperan" sering kali lebih aman daripada opsi yang menggeneralisasi satu faktor tunggal.',
    },
  },
  {
    id: 17,
    number: 17,
    topic: 'Inferensi Deduktif Teks',
    stem: 'Pameran garmen banyak diminati masyarakat karena produknya unggul dan harganya terjangkau. Salah satu pameran garmen yang banyak dikunjungi adalah pameran baju adat yang memiliki banyak variasi dan motif yang unik.\nBerdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI BENAR?',
    choices: [
      { key: 'A', text: 'Semua produk garmen memiliki banyak variasi.' },
      { key: 'B', text: 'Hanya produk baju adat yang memiliki motif yang unik.' },
      { key: 'C', text: 'Pameran garmen selain pameran baju adat memiliki produk dengan harga yang terjangkau.' },
      { key: 'D', text: 'Produk unggul pada pameran garmen pasti memiliki motif yang unik.' },
      { key: 'E', text: 'Masyarakat mengunjungi pameran baju adat karena produknya unggul.' },
    ],
    correctAnswer: 'E',
    needsVerification: true,
    irt: { a: 1.15, b: 0.25 },
    explanation: {
      answerKey: 'E',
      concept: 'Penerapan Sifat Umum ke Anggota Himpunan (Instansiasi)',
      formal:
        'Informasi teks:\n• Umum: Pameran garmen banyak diminati masyarakat karena (1) produknya unggul dan (2) harganya terjangkau.\n• Khusus: Pameran baju adat adalah salah satu pameran garmen yang banyak dikunjungi (serta memiliki banyak variasi dan motif unik).\n\nKarena pameran baju adat termasuk anggota dari "pameran garmen yang banyak diminati/dikunjungi", maka alasan umumnya pun berlaku: masyarakat mengunjungi pameran baju adat karena produknya unggul (opsi E).',
      fastTrick:
        'Coret kata ekstrem di A ("Semua"), B ("Hanya"), D ("pasti"). Antara C dan E, pameran baju adat secara eksplisit disebut "banyak dikunjungi" sehingga sifat "produk unggul" langsung melekat padanya (E)!',
      wrongOptions: {
        A: 'Salah — "banyak variasi" hanya dinyatakan khusus untuk pameran baju adat.',
        B: 'Salah — kata eksklusif "Hanya" tidak didukung teks.',
        C: 'Kurang pasti — teks tidak menjamin semua pameran garmen selain baju adat selalu terjangkau tanpa syarat diminati.',
        D: 'Salah — motif unik hanya dicatat untuk baju adat, bukan seluruh produk unggul.',
        E: 'Kunci benar — mewariskan alasan umum pameran garmen ke salah satu anggotanya (pameran baju adat).',
      },
      conclusionAndTips:
        'Kesimpulan: E. Tips SNBT: Ketika ada kalimat umum lalu contoh spesifik ("salah satu ... adalah ..."), pindahkan sifat kalimat umum ke contoh spesifik itu.',
      verificationNote:
        'Sebagian penelaah juga mempertimbangkan opsi C karena kalimat pertama tidak menyebut kata "sebagian". Namun secara struktur kategori, E lebih kokoh karena pameran baju adat sudah pasti dinyatakan "banyak dikunjungi".',
    },
  },
  {
    id: 18,
    number: 18,
    topic: 'Pernyataan Pasti Salah (Teks Informasi)',
    stem: 'Buah durian banyak disukai masyarakat di negara X, selain karena rasanya enak, kandungan gizinya juga tinggi. Namun, durian juga dapat memicu reaksi alergi pada orang dengan kondisi tertentu. Mengkonsumsi durian terlalu banyak juga bisa mengakibatkan mual dan muntah karena kandungan sulfur didalamnya. Untuk itu, sebaiknya kita membatasi jumlah durian yang kita konsumsi. Berdasarkan informasi tersebut manakah pernyataan berikut yang PASTI SALAH ?',
    choices: [
      { key: 'A', text: 'Buah durian menjadi buah kebanggaan masyarakat di negara X.' },
      { key: 'B', text: 'Kandungan gizi yang ada didalam buah durian dapat mendukung sistem imun tubuh.' },
      { key: 'C', text: 'Konsumsi buah dirian yang berlebihan dapat menyebabkan gangguan pencernaan.' },
      { key: 'D', text: 'Meskipun menyebabkan mual, konsumsi buah durian dapat melancarkan sistem pencernaan.' },
      { key: 'E', text: 'Konsumsi buah durian tidak akan menyebabkan masalah kesehatan.' },
    ],
    correctAnswer: 'E',
    irt: { a: 0.85, b: -1.0 },
    explanation: {
      answerKey: 'E',
      concept: 'Identifikasi Kontradiksi Eksplisit',
      formal:
        'Teks dengan jelas menyebutkan dua potensi masalah kesehatan akibat konsumsi durian:\n1. Dapat memicu reaksi alergi pada orang dengan kondisi tertentu.\n2. Mengonsumsi terlalu banyak bisa mengakibatkan mual dan muntah karena kandungan sulfur.\n\nOpsi E ("Konsumsi buah durian **tidak akan** menyebabkan masalah kesehatan") secara mutlak menyangkal kedua fakta tersebut sehingga pasti salah.',
      fastTrick:
        'Teks bilang durian bisa bikin alergi, mual, muntah. Opsi E bilang "tidak akan menyebabkan masalah kesehatan". Langsung pilih E!',
      wrongOptions: {
        A: 'Informasi luar yang mungkin benar (tidak bertentangan dengan fakta "banyak disukai").',
        B: 'Mungkin benar sebagai pengetahuan umum terkait kandungan gizi tinggi.',
        C: 'Selaras dengan teks — mual dan muntah merupakan bentuk gangguan pencernaan.',
        D: 'Mungkin benar — tidak langsung dibantah oleh bacaan.',
        E: 'Kunci benar — bertabrakan langsung dengan informasi alergi, mual, dan muntah.',
      },
      conclusionAndTips:
        'Kesimpulan: E. Tips SNBT: Kata mutlak negatif seperti "tidak akan" sangat sering menjadi jawaban pada soal "PASTI SALAH".',
    },
  },
  {
    id: 19,
    number: 19,
    topic: 'Evaluasi Argumen (Memperlemah)',
    stem: 'Saat ini, pemerintah daeri A sedang giat membangun hotel untuk meningkatkan pariwisata. Pemerintah berpendapat bahwa hotel dapat menarik minat wisatawan untuk berkunjung. Manakah pernyataan berikut yang akan MEMPERLEMAH pendapat pemerintah tersebut ?',
    choices: [
      { key: 'A', text: 'Banyak wisatawan yang lebih tertarik berwisata ke daerah yang tidak memiliki fasilitas hotel.' },
      { key: 'B', text: 'Banyak hotel di daerah wisata yang menetapkan biaya sewa yang mahal.' },
      { key: 'C', text: 'Banyak wilayah pemukiman yang terkena dampak pembangunan hotel.' },
      { key: 'D', text: 'Pembangunan hotel membutuhkan waktu cukup lama.' },
      { key: 'E', text: 'Semua hotel yang baru dibangun telah penuh terisi oleh wisatawan.' },
    ],
    correctAnswer: 'A',
    irt: { a: 0.95, b: -0.7 },
    explanation: {
      answerKey: 'A',
      concept: 'Memperlemah Asumsi Hubungan Tujuan-Sarana',
      formal:
        'Pendapat pemerintah: membangun hotel **dapat menarik minat wisatawan untuk berkunjung**.\n\nOpsi A ("Banyak wisatawan yang lebih tertarik berwisata ke daerah yang **tidak memiliki fasilitas hotel**") langsung membantah klaim inti pemerintah bahwa keberadaan hotel adalah daya tarik utama wisatawan.',
      fastTrick:
        'Klaim = "hotel menarik wisatawan". Pembantah paling telak = "wisatawan justru lebih suka daerah tanpa hotel" (A)!',
      wrongOptions: {
        A: 'Kunci benar — secara langsung mematahkan anggapan bahwa hotel menarik minat wisatawan.',
        B: 'Tidak langsung mematahkan klaim apakah hotel menarik minat (bisa tetap banyak pengunjung atau memilih hotel terjangkau).',
        C: 'Dampak sosial lingkungan bagi warga, bukan soal minat wisatawan berkunjung.',
        D: 'Kendala teknis durasi, bukan validitas efek hotel terhadap minat wisatawan.',
        E: 'Justru **memperkuat** pendapat pemerintah bahwa hotel menarik wisatawan.',
      },
      conclusionAndTips:
        'Kesimpulan: A. Tips SNBT: Jangan terkecoh oleh dampak negatif sampingan (seperti pemukiman terdampak di C); pembantah terbaik menyerang langsung klaim utamanya.',
    },
  },
  {
    id: 20,
    number: 20,
    topic: 'Evaluasi Argumen (Memperkuat)',
    stem: 'Peneliti B menyatakan bahwa dalam satu tahun terakhir terjadi peningkatan frekuensi gempa bumi di daerah X karena adanya peningkatan aktivitas gunung berapi disana. Manakah pernyataan berikut yang jika benar akan MEMPERKUAT pernyataan peneliti B?',
    choices: [
      { key: 'A', text: 'Di daerah X banyak gunung berapi yang aktif sejak lama.' },
      { key: 'B', text: 'Gempa di daerah X juga disebabkan oleh pergeseran lempeng yang ada dibawahnya.' },
      { key: 'C', text: 'Aktivitas gunung berapi di daerah X satu tahun lalu tidak setinggi sekarang.' },
      { key: 'D', text: 'Peningkatan aktivitas gunung berapi tidak hanya terjadi di daerah X.' },
      { key: 'E', text: 'Daerah X dikenal sebagai wilayah yang sering terjadi gempa.' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.05, b: -0.35 },
    explanation: {
      answerKey: 'C',
      concept: 'Memperkuat Argumen Kausal dengan Mengonfirmasi Premis Sebab',
      formal:
        'Klaim Peneliti B:\n• Akibat: Dalam 1 tahun terakhir, frekuensi gempa di daerah X meningkat.\n• Sebab: Terjadi **peningkatan aktivitas gunung berapi** di daerah X (dalam 1 tahun terakhir).\n\nOpsi C menyatakan "Aktivitas gunung berapi di daerah X satu tahun lalu **tidak setinggi sekarang**", yang secara tegas membuktikan adanya peningkatan aktivitas gunung berapi dalam kurun waktu satu tahun terakhir sesuai klaim Peneliti B.',
      fastTrick:
        'Cocokkan kata kunci: "satu tahun terakhir" + "peningkatan aktivitas gunung berapi". Opsi C menerjemahkannya persis: "satu tahun lalu tidak setinggi sekarang"!',
      wrongOptions: {
        A: 'Tidak membuktikan adanya *peningkatan* dalam 1 tahun terakhir, hanya menyatakan banyak gunung aktif sejak lama.',
        B: 'Menambah penyebab alternatif (pergeseran lempeng), justru sedikit melemahkan klaim penyebab tunggal.',
        C: 'Kunci benar — mengonfirmasi fakta kenaikan aktivitas gunung berapi dalam 1 tahun terakhir.',
        D: 'Membahas daerah lain, tidak memperkuat hubungan sebab-akibat di daerah X.',
        E: 'Hanya menyebut kondisi umum historis, tidak menjelaskan *peningkatan* satu tahun terakhir.',
      },
      conclusionAndTips:
        'Kesimpulan: C. Tips SNBT: Kata "tidak setinggi sekarang" adalah parafrase klasik untuk "mengalami peningkatan".',
    },
  },
  {
    id: 21,
    number: 21,
    topic: 'Penalaran Kuantitatif (Rata-rata Berbobot)',
    stem: 'Lima tim memperebutkan juara gerak jalan dalam memperingati HUT ke-79 RI di desa X. Penilaian berdasarkan pada total nilai dalam aspek kelengkapan anggota dan kerapian barisan dengan bobot 4:6\nBerikut nilai lima tim pada dua aspek tersebut.',
    inlineTable: {
      headers: ['Nama Tim', 'Kelengkapan anggota', 'Kerapian barisan'],
      rows: [
        ['Mawar', '45', '50'],
        ['Melati', '50', '45'],
        ['Lili', '55', '40'],
        ['Anggrek', '40', '55'],
        ['Kenanga', '35', '65'],
      ],
    },
    afterPrompt: 'Manakah tim yang terpilih sebagai juara lomba gerak jalan Desa X?',
    choices: [
      { key: 'A', text: 'Mawar' },
      { key: 'B', text: 'Melati' },
      { key: 'C', text: 'Lili' },
      { key: 'D', text: 'Anggrek' },
      { key: 'E', text: 'Kenanga' },
    ],
    correctAnswer: 'E',
    irt: { a: 0.95, b: -0.85 },
    explanation: {
      answerKey: 'E',
      concept: 'Perhitungan Total Nilai Berbobot (Weighted Score)',
      formal:
        'Gunakan rumus total nilai berbobot = (4 × Kelengkapan anggota) + (6 × Kerapian barisan):\n• Mawar   : (4 × 45) + (6 × 50) = 180 + 300 = **480**\n• Melati  : (4 × 50) + (6 × 45) = 200 + 270 = **470**\n• Lili    : (4 × 55) + (6 × 40) = 220 + 240 = **460**\n• Anggrek : (4 × 40) + (6 × 55) = 160 + 330 = **490**\n• Kenanga : (4 × 35) + (6 × 65) = 140 + 390 = **530**\n\nTotal nilai tertinggi diraih oleh **Tim Kenanga (530)**.',
      fastTrick:
        'Bobot kerapian (6) lebih besar dari kelengkapan (4), dan total skor mentah Kenanga paling besar (35 + 65 = 100, sementara tim lain hanya 95) sekaligus nilai kerapiannya paling tinggi (65). Tanpa menghitung pun Kenanga pasti menang!',
      wrongOptions: {
        A: 'Mawar memperoleh skor berbobot 480 (kalah dari Anggrek dan Kenanga).',
        B: 'Melati memperoleh skor berbobot 470.',
        C: 'Lili memperoleh skor berbobot terendah yaitu 460.',
        D: 'Anggrek memperoleh skor berbobot 490 (juara kedua).',
        E: 'Kunci benar — Kenanga meraih skor berbobot tertinggi yaitu 530.',
      },
      conclusionAndTips:
        'Kesimpulan: Kenanga (E). Tips SNBT: Cek dulu jumlah mentah tiap baris — kalau ada tim dengan jumlah mentah terbesar DAN unggul pada aspek berbobot paling besar, dia otomatis pemenangnya!',
    },
  },
  {
    id: 22,
    number: 22,
    topic: 'Interpretasi Diagram Garis',
    stem: 'Diagram garis diatas menunjukkan data pekerja yang lulus kerja dan gagal pada seleksi pegawai di perusahaan P, Q, R, S, dan T. Dari data pada diagram, perusahaan yang memiliki pelamar kerja dengan jumlah PALING BANYAK adalah…',
    choices: [
      { key: 'A', text: 'P' },
      { key: 'B', text: 'Q' },
      { key: 'C', text: 'R' },
      { key: 'D', text: 'S' },
      { key: 'E', text: 'T' },
    ],
    correctAnswer: 'E',
    irt: { a: 0.9, b: -0.9 },
    explanation: {
      answerKey: 'E',
      concept: 'Penjumlahan Koordinat Pada Diagram (Total = Lulus + Gagal)',
      formal:
        'Baca koordinat (Gagal, Lulus) masing-masing titik dari diagram asli:\n• **P**: Gagal = 1, Lulus = 10 → Total pelamar = 1 + 10 = **11 orang**\n• **Q**: Gagal = 2, Lulus = 8  → Total pelamar = 2 + 8  = **10 orang**\n• **R**: Gagal = 3, Lulus = 9  → Total pelamar = 3 + 9  = **12 orang**\n• **S**: Gagal = 4, Lulus = 7  → Total pelamar = 4 + 7  = **11 orang**\n• **T**: Gagal = 5, Lulus = 8  → Total pelamar = 5 + 8  = **13 orang**\n\nJumlah pelamar paling banyak ada pada perusahaan **T (13 orang)**.',
      fastTrick:
        'Perusahaan dengan nilai X + Y terbesar adalah yang paling kanan-atas. Titik T ada paling kanan (X=5) dan Y=8 → 13!',
      wrongOptions: {
        A: 'P hanya memiliki 11 pelamar (lulus paling banyak memang 10, tapi gagal cuma 1).',
        B: 'Q hanya memiliki 10 pelamar (paling sedikit).',
        C: 'R memiliki 12 pelamar (terbanyak kedua).',
        D: 'S hanya memiliki 11 pelamar.',
        E: 'Kunci benar — T memiliki total pelamar terbesar yaitu 13 orang.',
      },
      conclusionAndTips:
        'Kesimpulan: T (E). Tips SNBT: Jangan terkecoh oleh titik tertinggi secara vertikal (P); selalu pastikan apa yang diminta soal (total X + Y, bukan Y saja).',
    },
  },
  {
    id: 23,
    number: 23,
    topic: 'Interpretasi Diagram Sebar (Kenaikan Terbesar)',
    stem: 'Diagram diatas menunjukkan data persentase kelulusan sebuah pusat kelulusan teknisi jurusan Listrik dan jurusan Mesin tahun 2017-2021. Berdasarkan data diatas, jurusan dengan persentase kelulusan teknisi mengalami kenaikan PALING BESAR?',
    choices: [
      { key: 'A', text: 'Listrik, 2017-2018' },
      { key: 'B', text: 'Mesin, 2017-2018' },
      { key: 'C', text: 'Listrik, 2019-2020' },
      { key: 'D', text: 'Mesin, 2020-2021' },
      { key: 'E', text: 'Listrik, 2020-2021' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.0, b: -0.45 },
    explanation: {
      answerKey: 'C',
      concept: 'Menghitung Selisih/Lompatan Terbesar Pada Grafik Titik',
      formal:
        'Baca nilai titik persentase kelulusan pada grafik asli:\n**Jurusan Listrik (titik biru):**\n• 2017 = 40%\n• 2018 = 50% (naik **10%**)\n• 2019 = 55% (naik **5%**)\n• 2020 = 75% (naik **20%**) ← **Terbesar!**\n• 2021 = 90% (naik **15%**)\n\n**Jurusan Mesin (titik oranye):**\n• 2017 = 50%\n• 2018 = 60% (naik **10%**)\n• 2019 = 65% (naik **5%**)\n• 2020 = 70% (naik **5%**)\n• 2021 = 80% (naik **10%**)\n\nKenaikan paling besar terjadi pada **Listrik, 2019–2020 (+20 poin persen)**.',
      fastTrick:
        'Cari dua titik sewarna yang berurutan dengan jarak vertikal paling lebar: titik biru (Listrik) dari 2019 (55%) melonjak 2 kotak grid penuh ke 2020 (75%) = +20%!',
      wrongOptions: {
        A: 'Listrik 2017–2018 hanya naik 10% (40% ke 50%).',
        B: 'Mesin 2017–2018 hanya naik 10% (50% ke 60%).',
        C: 'Kunci benar — Listrik 2019–2020 melonjak sebesar 20% (55% ke 75%).',
        D: 'Mesin 2020–2021 hanya naik 10% (70% ke 80%).',
        E: 'Listrik 2020–2021 naik 15% (75% ke 90%), masih lebih kecil dibanding 2019–2020.',
      },
      conclusionAndTips:
        'Kesimpulan: C (Listrik, 2019–2020). Tips SNBT: Pada grafik dengan garis grid teratur, perhatikan mana titik yang berada di tengah garis (55%, 65%, 75%) agar selisihnya tidak salah baca.',
    },
  },
  {
    id: 24,
    number: 24,
    topic: 'Interpretasi Grafik Kombinasi & Tabel',
    stem: 'Berdasarkan data dalam grafik tersebut, pada bulan apa PT X memakai daya listrik PALING BESAR di PABRIK?',
    choices: [
      { key: 'A', text: 'Bulan Juli' },
      { key: 'B', text: 'Bulan Agustus' },
      { key: 'C', text: 'Bulan September' },
      { key: 'D', text: 'Bulan Oktober' },
      { key: 'E', text: 'Bulan November' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.2, b: 0.25 },
    explanation: {
      answerKey: 'E',
      concept: 'Perkalian Daya Listrik × Lama Pemakaian Pabrik (kWh)',
      formal:
        'Batang biru menunjukkan **Daya (KiloWatt)** yang dipakai, sedangkan garis abu-abu menunjukkan **Waktu Pemakaian Pabrik (Jam)**. Total konsumsi daya/energi listrik pabrik = Daya (kW) × Waktu Pabrik (jam):\n• **Juli**      : 275 × 250 = **68.750 kWh**\n• **Agustus**   : 255 × 290 = **73.950 kWh**\n• **September** : 250 × 450 = **112.500 kWh**\n• **Oktober**   : 200 × 575 = **115.000 kWh**\n• **November**  : 225 × 650 = **146.250 kWh** ← **Terbesar!**\n\nJadi PT X memakai daya listrik paling besar di pabrik pada **Bulan November (E)**.',
      fastTrick:
        'Jangan cuma lihat batang tertinggi (Juli = 275)! Karena ditanya "di PABRIK", bandingkan perkalian cepat: Juli (~69rb), Ags (~74rb), Sep (~112rb), Okt (115rb), Nov (225×650 = 146,25rb). November menang telak!',
      wrongOptions: {
        A: 'Juli punya angka kW terbesar (275), namun jam pabrik sangat singkat (250 jam) → hanya 68.750 kWh.',
        B: 'Agustus menghasilkan 73.950 kWh.',
        C: 'September menghasilkan 112.500 kWh.',
        D: 'Oktober menghasilkan 115.000 kWh.',
        E: 'Kunci benar — November menghasilkan total tertinggi yaitu 146.250 kWh.',
      },
      conclusionAndTips:
        'Kesimpulan: Bulan November (E). Tips SNBT: Jika sebuah grafik memuat dua variabel (daya dan waktu) lalu pertanyaan menyebut lokasi spesifik ("di PABRIK"), periksa hasil kali kedua variabel tersebut.',
    },
  },
  {
    id: 25,
    number: 25,
    topic: 'Prediksi Tren Grafik',
    stem: 'Berdasarkan data dalam diagram tersebut, manakah pernyataan yang PALING TEPAT untuk menggambarkan situasi lama waktu pemakaian listrik di PT X pada bulan Desember?',
    choices: [
      { key: 'A', text: 'Lama waktu pemakaian listrik di Kantor sama dengan bulan November.' },
      { key: 'B', text: 'Lama waktu pemakaian listrik di Kantor lebih besar daripada bulan November' },
      { key: 'C', text: 'Lama waktu pemakaian listrik di Pabrik lebih kecil daripada bulan November.' },
      { key: 'D', text: 'Lama waktu pemakaian listrik di Pabrik lebih besar daripada bulan November.' },
      { key: 'E', text: 'Lama waktu pemakaian listrik di kantor lebih kecil daripada bulan November.' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.0, b: -0.3 },
    explanation: {
      answerKey: 'D',
      concept: 'Ekstrapolasi Tren Data Monoton',
      formal:
        'Perhatikan perubahan **lama waktu pemakaian listrik (jam)** dari Juli ke November:\n• **Pabrik (Jam)** — garis abu-abu:\n  250 → 290 (+40) → 450 (+160) → 575 (+125) → 650 (+75).\n  Polanya **naik terus secara konsisten** di setiap bulan.\n• **Kantor (Jam)** — garis oranye:\n  450 → 450 (0) → 650 (+200) → 600 (-50) → 450 (-150).\n  Polanya berfluktuasi (mendatar, melonjak tajam, lalu turun).\n\nOleh karena tren pemakaian di Pabrik selalu meningkat setiap bulannya, prediksi yang paling tepat untuk bulan Desember adalah **lama waktu pemakaian listrik di Pabrik lebih besar daripada bulan November (D)**.',
      fastTrick:
        'Lihat kemiringan garis abu-abu (Pabrik): selalu menanjak dari kiri ke kanan (250 → 290 → 450 → 575 → 650). Lanjutkan ke kanan: pasti lebih besar dari November (D)!',
      wrongOptions: {
        A: 'Kantor tidak stabil dan sedang turun tajam pada 2 bulan terakhir, sulit dipastikan sama dengan November.',
        B: 'Berlawanan dengan tren Kantor terakhir (650 → 600 → 450 yang menurun).',
        C: 'Berlawanan langsung dengan tren Pabrik yang selalu meningkat.',
        D: 'Kunci benar — melanjutkan tren kenaikan konsisten pemakaian listrik Pabrik.',
        E: 'Tren penurunan Kantor baru terjadi 2 interval setelah sempat datar dan melonjak, sehingga tidak sekonsisten tren kenaikan 4 interval Pabrik.',
      },
      conclusionAndTips:
        'Kesimpulan: D. Tips SNBT: Untuk memprediksi periode berikutnya (ekstrapolasi), selalu pilih garis yang memiliki tren paling konsisten sepanjang periode pengamatan.',
    },
  },
  {
    id: 26,
    number: 26,
    topic: 'Perbandingan & Proporsi',
    stem: 'Bahan pembuatan kue cokelat adalah tepung terigu, gulu pasir, cokelat bubuk, dan susu bubuk. Tiga bahan pertama memiliki perbandingan berturut-turut 2:4:6. Berat susu bubuk adalah setengah dari berat tepung terigu. Jika diperlukan 100 gramsusu bubuk untuk membuat satu porsi kue cokelat, berapa gram gula pasir yang digunakan?',
    choices: [
      { key: 'A', text: '100' },
      { key: 'B', text: '200' },
      { key: 'C', text: '400' },
      { key: 'D', text: '600' },
      { key: 'E', text: '1200' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.9, b: -0.95 },
    explanation: {
      answerKey: 'C',
      concept: 'Perbandingan Senilai Multi-Komponen',
      formal:
        'Diketahui perbandingan:\n• Tepung terigu : Gula pasir : Cokelat bubuk = 2 : 4 : 6\n• Susu bubuk = ½ × Tepung terigu = ½ × 2 bagian = 1 bagian.\n\nDengan demikian rasio lengkap keempat bahan adalah 2 : 4 : 6 : 1.\nKarena susu bubuk (1 bagian) = **100 gram**, maka:\n• Tepung terigu = 2 × 100 = 200 gram\n• **Gula pasir = 4 × 100 = 400 gram**\n• Cokelat bubuk = 6 × 100 = 600 gram',
      fastTrick:
        '100 g susu = ½ terigu → terigu = 200 g. Perbandingan gula : terigu = 4 : 2 = 2× lipat → 2 × 200 = 400 g (C)!',
      wrongOptions: {
        A: '100 gram adalah berat susu bubuk.',
        B: '200 gram adalah berat tepung terigu.',
        C: 'Kunci benar — 400 gram adalah berat gula pasir.',
        D: '600 gram adalah berat cokelat bubuk.',
        E: '1.200 gram keliru akibat mengalikan terlalu besar (total terigu+gula+cokelat sendiri memang 1.200 g).',
      },
      conclusionAndTips:
        'Kesimpulan: 400 gram (C). Tips SNBT: Setelah mencari nilai 1 bagian, cek ulang nama bahan yang ditanyakan soal (gula pasir, bukan cokelat atau totalnya).',
    },
  },
  {
    id: 27,
    number: 27,
    topic: 'Pola Bilangan / Deret',
    stem: 'Jumlah penjualan TV pada minggu kedua sampai minggu keenam secara berturut-turut adalah 19, 15, 18, 14, dan 17 unit. Jika jumlah penjualan bersifat konstan berapa TV yang terjual pada minggu pertama?',
    choices: [
      { key: 'A', text: '17' },
      { key: 'B', text: '16' },
      { key: 'C', text: '15' },
      { key: 'D', text: '14' },
      { key: 'E', text: '13' },
    ],
    correctAnswer: 'B',
    irt: { a: 0.95, b: -0.6 },
    explanation: {
      answerKey: 'B',
      concept: 'Pola Bilangan Bertingkat / Berselang-seling',
      formal:
        'Barisan minggu ke-2 s.d. minggu ke-6:\nM1 = ?, M2 = 19, M3 = 15, M4 = 18, M5 = 14, M6 = 17\n\n**Cara 1 (Pola selisih bergantian):**\n• 19 → 15 (-4)\n• 15 → 18 (+3)\n• 18 → 14 (-4)\n• 14 → 17 (+3)\nPola berulang: **+3, -4, +3, -4, +3**.\nMaka dari M1 ke M2 berlaku +3 → M1 + 3 = 19 ⇒ **M1 = 16**.\n\n**Cara 2 (Dua sub-barisan selang-seling):**\n• Minggu genap (M2, M4, M6): 19, 18, 17 (berkurang 1)\n• Minggu ganjil (M1, M3, M5): **?**, 15, 14 (berkurang 1) ⇒ **M1 = 16**.',
      fastTrick:
        'Lihat lompatan satu angka: M5=14, M3=15, maka M1 pasti **16** (B)!',
      wrongOptions: {
        A: '17 tidak membentuk pola +3, -4 maupun sub-barisan berkurang 1.',
        B: 'Kunci benar — menghasilkan barisan lengkap 16, 19, 15, 18, 14, 17.',
        C: '15 sama dengan M3, merusak pola penurunan ganjil.',
        D: '14 terlalu kecil untuk mengikuti pola sebelum 15.',
        E: '13 tidak sesuai pola selisih konstan.',
      },
      conclusionAndTips:
        'Kesimpulan: 16 unit (B). Tips SNBT: Ketika deret naik-turun teratur, selalu uji pola lompat dua suku karena sering jauh lebih cepat terbaca!',
    },
  },
  {
    id: 28,
    number: 28,
    topic: 'Aritmetika Sosial (Persentase)',
    stem: 'Harga Harga beras dua tahun yang lalu lebih murah 40% daripada harga beras pada tahun ini. Apabila harga beras dua tahun yang lalu adalah Rp12.000,00, berapakah harga beras tahun ini?',
    choices: [
      { key: 'A', text: 'Rp 4.800,00' },
      { key: 'B', text: 'Rp 7.200,00' },
      { key: 'C', text: 'Rp 20.000,00' },
      { key: 'D', text: 'Rp 30.000,00' },
      { key: 'E', text: 'Rp 42.000,00' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.95, b: -0.5 },
    explanation: {
      answerKey: 'C',
      concept: 'Basis Persentase Terbalik (Harga Sebelum Diskon)',
      formal:
        'Misalkan harga beras tahun ini = H.\n"Lebih murah 40% **daripada harga tahun ini**" berarti:\n• Harga 2 tahun lalu = (100% − 40%) × H = 60% × H\n• 12.000 = 0,60 × H\n• H = 12.000 / 0,60 = 120.000 / 6 = **Rp20.000,00**\n\nCek balik: 40% dari Rp20.000 = Rp8.000 → Rp20.000 − Rp8.000 = Rp12.000 (Cocok!).',
      fastTrick:
        '60% = 12.000 → bagi 6 untuk dapat 10% = 2.000 → kalikan 10 untuk 100% = **20.000** (C)!',
      wrongOptions: {
        A: 'Rp4.800 adalah 40% × Rp12.000 (jebakan salah basis persentase).',
        B: 'Rp7.200 adalah 60% × Rp12.000 (salah arah persentase).',
        C: 'Kunci benar — Rp20.000,00 memenuhi syarat 60% × 20.000 = 12.000.',
        D: 'Rp30.000 keliru akibat membagi Rp12.000 dengan 0,40 (seharusnya dibagi 0,60).',
        E: 'Rp42.000 = 30.000 + 12.000 (tidak sesuai rumus).',
      },
      conclusionAndTips:
        'Kesimpulan: Rp20.000,00 (C). Tips SNBT: Kata setelah "daripada" selalu menjadi basis **100%**. Jangan pernah mengalikan persentase ke angka yang bukan basis 100%!',
    },
  },
  {
    id: 29,
    number: 29,
    topic: 'Operasi Pecahan, Desimal & Persen',
    stem: 'Manakah di antara bilangan berikut yang PALING mendekati hasil penjumlahan',
    mathHighlight: '1/4 + 0,64 ?',
    choices: [
      { key: 'A', text: '80%' },
      { key: 'B', text: '85%' },
      { key: 'C', text: '90%' },
      { key: 'D', text: '95%' },
      { key: 'E', text: '100%' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.8, b: -1.3 },
    explanation: {
      answerKey: 'C',
      concept: 'Konversi Pecahan & Desimal ke Persen',
      formal:
        'Ubah seluruh suku ke bentuk persen:\n• ¼ = 0,25 = 25%\n• 0,64 = 64%\n\nJumlahkan:\n25% + 64% = **89%**.\n\nJarak ke opsi terdekat:\n• |89% − 85%| = 4%\n• |89% − 90%| = **1%** ← Paling dekat!\n\nMaka bilangan yang paling mendekati adalah **90% (C)**.',
      fastTrick:
        '¼ = 25%. Langsung tambah 64% = 89% → bulatkan terdekat = **90% (C)** dalam 2 detik!',
      wrongOptions: {
        A: 'Selisih 9% dari 89%.',
        B: 'Selisih 4% dari 89%.',
        C: 'Kunci benar — hanya berselisih 1% dari 89%.',
        D: 'Selisih 6% dari 89%.',
        E: 'Selisih 11% dari 89%.',
      },
      conclusionAndTips:
        'Kesimpulan: 90% (C). Tips SNBT: Hafalkan konversi pecahan populer (¼ = 25%, ½ = 50%, ¾ = 75%, ⅛ = 12,5%, ⅕ = 20%) supaya soal seperti ini jadi lumbung skor kilat.',
    },
  },
  {
    id: 30,
    number: 30,
    topic: 'Kecukupan Data',
    stem: 'Diketahui Diketahui J, K, dan L adalah perusahaan transportasi darat. Berikut adalah informasi mengenai ketiga perusahaan tersebut pada bulan ini.',
    romanItems: [
      '(i) Perusahaan J dan K memiliki selisih jumlah penumpang sebanyak 700 orang.',
      '(ii) Perbandingan jumlah penumpang di Perusahaan J dan L adalah 5:7.',
      '(iii) Jumlah penumpang di Perusahaan K dua kali lipat dari jumlah penumpang di Perusahaan L.',
      '(iv) Jumlah penumpang di Perusahaan J pada bulan lalu adalah 1.800 orang dan bertambah 20% pada bulan ini.',
    ],
    afterPrompt: 'Informasi manakah yang dapat digunakan untuk menentukan jumlah penumpang di Perusahaan K pada bulan ini?',
    choices: [
      { key: 'A', text: '(i) dan (ii)' },
      { key: 'B', text: '(i) dan (iii)' },
      { key: 'C', text: '(i) dan (iv)' },
      { key: 'D', text: '(ii) dan (iii)' },
      { key: 'E', text: '(ii) dan (iv)' },
    ],
    correctAnswer: 'C',
    needsVerification: true,
    irt: { a: 1.4, b: 0.95 },
    explanation: {
      answerKey: 'C',
      concept: 'Kecukupan Informasi (Data Sufficiency)',
      formal:
        'Terjemahkan keempat pernyataan ke persamaan matematika untuk bulan ini:\n• (i)   |J − K| = 700\n• (ii)  J : L = 5 : 7  ⇒  L = (7/5)J\n• (iii) K = 2L\n• (iv)  J = 1.800 × 120% = **2.160 orang**\n\nUji tiap pasangan pilihan jawaban:\n• **A. (i) dan (ii)**: Ada 3 variabel (J, K, L), hanya 2 persamaan, tanpa nilai mutlak satuan orang → K tidak dapat ditentukan.\n• **B. (i) dan (iii)**: Ada 3 variabel (J, K, L), hanya 2 persamaan, tanpa nilai dasar → K tidak dapat ditentukan.\n• **C. (i) dan (iv)**: Dari (iv) diperoleh **J = 2.160**. Substitusikan ke (i) sehingga **K** dapat dihitung (dengan asumsi urutan selisih J − K = 700 ⇒ K = 1.460, atau K − J = 700 ⇒ K = 2.860).\n• **D. (ii) dan (iii)**: Hanya berisi perbandingan tanpa satu pun angka jumlah penumpang absolut → K tidak dapat ditentukan.\n• **E. (ii) dan (iv)**: Hanya dapat menentukan J = 2.160 dan L = 3.024; variabel **K sama sekali tidak muncul**.\n\nSatu-satunya pilihan dua informasi yang memuat variabel K sekaligus angka absolut adalah **(i) dan (iv) → C**.',
      fastTrick:
        'Harus ada minimal satu angka pasti untuk mengunci nilai absolut (itu hanya ada di **(i)** selisih dan **(iv)** jumlah J bulan lalu). Eliminasi D. Opsi E tidak memuat huruf K sama sekali! Sisa terkuat: **(i) dan (iv) (C)**.',
      wrongOptions: {
        A: 'Tidak cukup — tidak ada angka jumlah awal untuk satu perusahaan pun sehingga nilai absolut K tak bisa dicari.',
        B: 'Tidak cukup — tidak ada angka absolut untuk salah satu perusahaan (masih 3 variabel dan 2 persamaan).',
        C: 'Kunci benar — merupakan satu-satunya pasangan pada opsi yang menghubungkan nilai pasti J ke K.',
        D: 'Tidak cukup — rasio tanpa nilai absolut bisa menghasilkan tak hingga kombinasi.',
        E: 'Tidak memuat informasi mengenai perusahaan K sama sekali (hanya menentukan J dan L).',
      },
      conclusionAndTips:
        'Kesimpulan: (i) dan (iv) (C). Tips SNBT: Untuk soal kecukupan data, selalu pisahkan informasi "rasio/selisih" dari informasi "nilai absolut". Tanpa nilai absolut, rasio tidak pernah cukup untuk mencari jumlah orang.',
      verificationNote:
        'Catatan kritis akurasi akademis: secara matematis ketat, (i) hanya menyebut "selisih" tanpa menyatakan apakah J > K atau K > J, sehingga (i) + (iv) menghasilkan dua kemungkinan nilai K (1.460 atau 2.860). Untuk nilai K tunggal yang sepenuhnya unik, diperlukan 3 informasi: (ii), (iii), dan (iv) → K = 2 × (7/5) × 2.160 = 6.048. Namun di antara opsi A–E yang tersedia pada PDF asli, C adalah satu-satunya pilihan yang dimaksud.',
    },
  },
];

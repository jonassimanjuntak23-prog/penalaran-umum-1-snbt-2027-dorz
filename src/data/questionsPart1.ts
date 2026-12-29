import { QuestionItem } from '../types/exam';

export const QUESTIONS_PART_1: QuestionItem[] = [
  {
    id: 1,
    number: 1,
    topic: 'Logika Deduktif (Modus Tollens)',
    stem: 'Jika sebidang tanah dapat ditanami tomat varian baru, tanah tersebut berwarna hitam, terletak di dekat sungai, dan mengandung banyak pasir.\nJika sebidang tanah terletak jauh dari sungai, tidak berwarna hitam dan tidak mengandung banyak pasir, manakah simpulan di bawah ini yang BENAR?',
    choices: [
      { key: 'A', text: 'Tanah tersebut dapat digunakan untuk pemeliharaan ikan.' },
      { key: 'B', text: 'Tanah tersebut kurang subur.' },
      { key: 'C', text: 'Tanah tersebut dapat menjadi alternatif tempat tinggal.' },
      { key: 'D', text: 'Tanah tersebut tidak dapat ditanami tomat varian baru.' },
      { key: 'E', text: 'Tidak dapat disimpulkan.' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.05, b: -0.75 },
    explanation: {
      answerKey: 'D',
      concept: 'Logika Deduktif — Implikasi Majemuk & Modus Tollens',
      formal:
        'Misalkan:\n• P: sebidang tanah dapat ditanami tomat varian baru.\n• Q: tanah berwarna hitam.\n• R: tanah terletak di dekat sungai.\n• S: tanah mengandung banyak pasir.\n\nPremis 1: P → (Q ∧ R ∧ S).\nPremis 2: ¬R ∧ ¬Q ∧ ¬S, yang berarti syarat akibat ¬(Q ∧ R ∧ S) terpenuhi (bahkan ketiganya tidak terpenuhi).\n\nBerdasarkan kaidah Modus Tollens:\nDari P → (Q ∧ R ∧ S) dan ¬(Q ∧ R ∧ S), dapat disimpulkan secara sah ¬P, yaitu tanah tersebut tidak dapat ditanami tomat varian baru.',
      fastTrick:
        'Cek apakah syarat setelah kata "jika ... maka" gagal. Jika syarat wajibnya (hitam, dekat sungai, banyak pasir) tidak terpenuhi, langsung tarik kesimpulan negasi dari kalimat awalnya: "tidak dapat ditanami tomat varian baru".',
      wrongOptions: {
        A: 'Tidak relevan — teks tidak membahas pemeliharaan ikan sama sekali.',
        B: 'Tidak bisa disimpulkan — kriteria kesuburan umum tidak didefinisikan pada premis.',
        C: 'Di luar informasi premis — pemanfaatan untuk tempat tinggal tidak disebutkan.',
        D: 'Kunci benar — hasil langsung dari kaidah Modus Tollens.',
        E: 'Salah — premis justru cukup untuk menghasilkan simpulan pasti (¬P).',
      },
      conclusionAndTips:
        'Kesimpulan: Tanah tersebut tidak dapat ditanami tomat varian baru (D). Tips SNBT: Pada implikasi berbentuk P → (Q dan R dan S), gagalnya SATU saja syarat akibat sudah cukup untuk menyimpulkan ¬P.',
    },
  },
  {
    id: 2,
    number: 2,
    topic: 'Evaluasi Argumen (Memperlemah)',
    stem: 'Sebuah penelitian terbaru menunjukkan bahwa minum kopi dapat menurunkan risiko terkena penyakit Alzheimer pada usia lanjut. Selain itu, penelitian juga menunjukkan bahwa kopi dapat membantu meningkatkan kinerja kognitif pada orang dewasa muda yang sedang menjalani ujian.\nManakah Pernyataan berikut ini yang Memperlemah (BENAR) dan tidak memperlemah (SALAH) pernyataan di atas?',
    inlineTable: {
      headers: ['Pernyataan', 'Memperlemah (B)', 'Tidak Memperlemah (S)'],
      rows: [
        ['Kopi memiliki efek samping yang cukup berbahaya bagi tubuh', ' ', ' '],
        ['Minum kopi membuat semakin sulit fokus dalam menjawab ujian karena lambatnya proses kognitif.', ' ', ' '],
        ['Seseorang rajin minum kopi pada masa mudanya namun terkena Alzheimer saat usia lanjut', ' ', ' '],
        ['Minum kopi disarankan untuk individu yang memiliki asam lambung', ' ', ' '],
        ['Seseorang meminum kopi saat Ujian membantunya tetap focus dan kosentrasi', ' ', ' '],
      ],
    },
    choices: [
      { key: 'A', text: 'BSBBS' },
      { key: 'B', text: 'SBBSS' },
      { key: 'C', text: 'SBBBS' },
      { key: 'D', text: 'BSBSB' },
      { key: 'E', text: 'BSBBS' },
    ],
    correctAnswer: 'B',
    needsVerification: true,
    irt: { a: 1.25, b: 0.35 },
    explanation: {
      answerKey: 'B',
      concept: 'Evaluasi Pernyataan — Memperlemah (Weaken) Klaim Penelitian',
      formal:
        'Klaim utama bacaan terdiri atas dua temuan:\n1. Minum kopi menurunkan risiko penyakit Alzheimer pada usia lanjut.\n2. Kopi membantu meningkatkan kinerja kognitif pada orang dewasa muda saat ujian.\n\nEvaluasi tiap baris pernyataan:\n• Baris 1 ("Kopi memiliki efek samping yang cukup berbahaya bagi tubuh") → S (Tidak memperlemah). Pernyataan ini hanya membahas risiko efek samping umum tubuh, tidak membantah korelasi kopi terhadap Alzheimer maupun kinerja kognitif ujian.\n• Baris 2 ("Minum kopi membuat semakin sulit fokus dalam menjawab ujian karena lambatnya proses kognitif") → B (Memperlemah). Secara langsung bertentangan dengan klaim ke-2.\n• Baris 3 ("Seseorang rajin minum kopi pada masa mudanya namun terkena Alzheimer saat usia lanjut") → B (Memperlemah). Memberikan contoh kontra langsung terhadap klaim ke-1.\n• Baris 4 ("Minum kopi disarankan untuk individu yang memiliki asam lambung") → S (Tidak memperlemah). Tidak berkaitan dengan Alzheimer ataupun fokus ujian.\n• Baris 5 ("Seseorang meminum kopi saat Ujian membantunya tetap focus dan kosentrasi") → S (Tidak memperlemah). Justru memperkuat klaim ke-2.\n\nSusunan urutan: S - B - B - S - S (SBBSS).',
      fastTrick:
        'Fokus dulu pada baris yang jelas membantah teks: baris 2 (B) dan baris 3 (B), serta baris 5 yang jelas mendukung teks (S). Pola yang berakhiran _BBSS hanya ada satu pilihan yaitu B (SBBSS)!',
      wrongOptions: {
        A: 'BSBBS keliru pada baris 1 (bukan pembantah langsung klaim Alzheimer/kognitif) dan baris 4 (tidak relevan dengan klaim).',
        B: 'Kunci benar — SBBSS sesuai evaluasi kelima baris pernyataan.',
        C: 'SBBBS keliru pada baris 4 karena asam lambung tidak memperlemah klaim Alzheimer atau kinerja kognitif.',
        D: 'BSBSB keliru pada baris 1, 3, dan 5 (baris 5 jelas memperkuat, bukan memperlemah).',
        E: 'Sama persis dengan opsi A (BSBBS) — lihat catatan verifikasi PDF di bawah.',
      },
      conclusionAndTips:
        'Kesimpulan: SBBSS (B). Tips SNBT: "Efek samping lain" belum tentu memperlemah klaim spesifik yang sedang dibahas; periksa apakah pernyataan menyerang langsung variabel di klaim utama.',
      verificationNote:
        'Pada dokumen PDF asli, opsi A dan opsi E sama-sama tertulis "BSBBS". Aplikasi mempertahankan teks pilihan verbatim sesuai PDF asli. Secara analisis logika, kunci yang tepat tetap B (SBBSS).',
    },
  },
  {
    id: 3,
    number: 3,
    topic: 'Penalaran Kausal (Rantai Sebab-Akibat)',
    stem: 'Di Sekolah Tunas Bangsa, diterapkan sistem pembelajaran dengan teknologi daring yang menyebabkan siswa lebih mudah mengakses pelajaran tanpa harus belajar tatap muka setiap hari. Belajar tanpa tatap muka setiap hari mengakibatkan siswa jarang beraktivitas fisik. Meskipun mata pelajaran olahraga tetap diadakan di lapangan, banyak siswa tidak memiliki stamina tubuh yang prima karena siswa jarang beraktivitas fisik.\nBerdasarkan informasi di atas, manakah pernyataan di bawah ini yang BENAR?',
    choices: [
      { key: 'A', text: 'Sistem pembelajaran dengan teknologi daring diterapkan ketika siswa tidak memiliki stamina tubuh yang prima.' },
      { key: 'B', text: 'Mata pelajaran olahraga diadakan di lapangan supaya siswa dapat mengakses pelajaran tanpa harus belajar tatap muka setiap hari.' },
      { key: 'C', text: 'Sistem pembelajaran dengan teknologi daring menyebabkan siswa jarang beraktivitas fisik.' },
      { key: 'D', text: 'Mata pelajaran olahraga diadakan secara tatap muka ketika siswa jarang beraktivitas fisik.' },
      { key: 'E', text: 'Mata pelajaran olahraga yang tidak efektif menyebabkan diterapkannya sistem pembelajaran daring.' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.95, b: -0.9 },
    explanation: {
      answerKey: 'C',
      concept: 'Transitivitas Rantai Sebab-Akibat',
      formal:
        'Rantai kausal pada bacaan:\n1. Pembelajaran dengan teknologi daring → siswa lebih mudah mengakses pelajaran tanpa tatap muka setiap hari.\n2. Belajar tanpa tatap muka setiap hari → siswa jarang beraktivitas fisik.\n3. Jarang beraktivitas fisik → banyak siswa tidak memiliki stamina tubuh yang prima.\n\nDengan menggabungkan mata rantai (1) dan (2) secara transitif, diperoleh simpulan sah: sistem pembelajaran dengan teknologi daring menyebabkan siswa jarang beraktivitas fisik.',
      fastTrick:
        'Tulis panah pendek: Daring → Tanpa tatap muka → Jarang fisik → Stamina turun. Cek opsi mana yang arah panahnya ke kanan tanpa terbalik. Hanya C!',
      wrongOptions: {
        A: 'Arah sebab-akibat terbalik — stamina tidak prima terjadi sebagai akibat akhir, bukan pemicu sistem daring.',
        B: 'Menghubungkan dua hal yang tidak memiliki relasi tujuan tersebut dalam teks.',
        C: 'Kunci benar — hasil penggabungan kausal (Daring → jarang beraktivitas fisik).',
        D: 'Teks tidak menyebut jadwal olahraga bergantung pada jarangnya aktivitas fisik siswa.',
        E: 'Teks tidak menyebut olahraga tidak efektif sebagai penyebab pembelajaran daring.',
      },
      conclusionAndTips:
        'Kesimpulan: Pernyataan C benar. Tips SNBT: Jebakan paling sering di soal kausal adalah membalik posisi sebab dan akibat.',
    },
  },
  {
    id: 4,
    number: 4,
    topic: 'Logika Modalitas & Kesesuaian Teks',
    stem: 'Tingginya kadar gluten dalam tubuh seseorang akan menyebabkan penurunan kemampuan usus halus untuk menyerap sari-sari makanan. Upaya penurunan kadar gluten dalam tubul dilakukan dengan mengonsumsi makanan nongluten, misalnya makanan berbahan tepung singkong. Risiko menurunnya kemampuan usus halus untuk menyerap sari-sari makanan berkurang jika tingginya kadar gluten dalam tubuh seseorang dapat di cegah.\nBerdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI BENAR?',
    choices: [
      { key: 'A', text: 'Orang yang rutin mengonsumsi tepung singkong pasti memiliki usus halus yang mampu menyerap sari makanan.' },
      { key: 'B', text: 'Meningkatnya kemampuan usus halus dalam menyerap sari-sari makanan dapat dilakukan dengan mengonsumsi tepung singkong.' },
      { key: 'C', text: 'Orang yang mengalami peningkatan kadar gluten dalam tubuh tidak pernah mengonsumsi tepung singkong.' },
      { key: 'D', text: 'Orang yang sakit usus halus sembuh setelah mengonsumsi tepung singkong.' },
      { key: 'E', text: 'Semua orang yang usus halusnya mampu menyerap sari makanan dengan baik pasti mengonsumsi tepung singkong.' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.15, b: 0.1 },
    explanation: {
      answerKey: 'B',
      concept: 'Logika Kausal & Kewaspadaan Kata Modalitas ("pasti", "semua", "dapat")',
      formal:
        'Alur informasi dalam teks:\n• Tingginya kadar gluten → penurunan kemampuan usus halus menyerap sari makanan.\n• Upaya menurunkan kadar gluten → mengonsumsi makanan nongluten (contoh: tepung singkong).\n• Mencegah tingginya kadar gluten → mengurangi risiko menurunnya kemampuan usus halus menyerap sari makanan.\n\nDengan demikian, mengonsumsi tepung singkong adalah salah satu upaya yang dapat dilakukan untuk membantu menjaga/meningkatkan kemampuan usus halus menyerap sari makanan (karena risiko penurunannya berkurang). Opsi B menggunakan modalitas "dapat dilakukan", selaras dengan teks.',
      fastTrick:
        'Eliminasi dulu semua opsi berbau kata mutlak ("pasti", "tidak pernah", "semua ... pasti") dan klaim medis berlebihan ("sembuh"). Tersisa B yang moderat dan akurat!',
      wrongOptions: {
        A: 'Terlalu mutlak — kata "pasti" tidak dijamin karena teks hanya menyebut "risiko berkurang".',
        B: 'Kunci benar — menggunakan kata "dapat dilakukan" yang tepat sesuai alur upaya pada teks.',
        C: 'Terlalu ekstrem — bisa saja seseorang makan tepung singkong tetapi tetap makan sumber gluten tinggi lainnya.',
        D: 'Teks tidak membahas penyembuhan penyakit usus halus, hanya pencegahan penurunan penyerapan akibat gluten.',
        E: 'Sesat konvers — makanan nongluten tidak hanya tepung singkong, dan penyerapan baik tidak wajib dari tepung singkong.',
      },
      conclusionAndTips:
        'Kesimpulan: Opsi B paling tepat. Tips SNBT: Kata "pasti" dan "semua" jarang benar pada bacaan yang menggunakan kata "upaya", "risiko berkurang", atau "misalnya".',
    },
  },
  {
    id: 5,
    number: 5,
    topic: 'Penarikan Simpulan Paling Mungkin Benar',
    stem: 'Perbaikan infrastruktur di Desa Lawedeski sedang dilakukan secara intensif, terutama di jalan-jalan yang menghubungkan desa dengan kota terdekat sehingga aktivitas masyarakat desa menjadi lancar. Selama dua tahun terakhir, lima belas proyek perbaikan jalan telah diselesaikan di Desa Lawedeski. Setiap kali proyek perbaikan jalan selesai, warga desa mengadakan acara syukuran dan memberikan apresiasi kepada pekerja yang terlibat.\nBerdasarkan paragraf di atas, manakah di bawah ini peristiwa yang PALING MUNGKIN BENAR mengenai Desa Lawedeski?',
    choices: [
      { key: 'A', text: 'Jumlah proyek perbaikan jalan di Desa Lawedeski akan meningkat setiap tahun.' },
      { key: 'B', text: 'Desa lain mengadakan proyek perbaikan jalan.' },
      { key: 'C', text: 'Warga Desa Lawedeski akan mengadakan acara syukuran, setidaknya lima belas kali dalam dua tahun terakhir.' },
      { key: 'D', text: 'Dari tahun ketahun warga Desa Lawedeski tidak pernah mengadakan acara syukuran.' },
      { key: 'E', text: 'Desa Lawedeski juga berfokus pada proyek pembangunan lain selain perbaikan jalan.' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.9, b: -0.65 },
    explanation: {
      answerKey: 'C',
      concept: 'Inferensi Kuantitatif Langsung ("setidaknya")',
      formal:
        'Fakta kunci dari bacaan:\n1. Selama dua tahun terakhir, 15 proyek perbaikan jalan telah diselesaikan di Desa Lawedeski.\n2. Setiap kali proyek perbaikan jalan selesai, warga desa mengadakan acara syukuran.\n\nDari dua premis tersebut, jumlah acara syukuran akibat proyek perbaikan jalan saja sudah 15 kali dalam dua tahun terakhir. Karena masih mungkin ada syukuran lain di luar proyek jalan, pernyataan "setidaknya lima belas kali dalam dua tahun terakhir" pasti tepat dan aman secara logika.',
      fastTrick:
        'Cari angka yang disebut di teks: "lima belas proyek" + "setiap kali selesai = syukuran" → minimal 15 syukuran (C)!',
      wrongOptions: {
        A: 'Spekulasi masa depan — tidak ada data tren tahun per tahun.',
        B: 'Di luar cakupan teks — tidak ada informasi mengenai desa lain.',
        C: 'Kunci benar — mengikuti hitungan langsung 15 proyek selesai = minimal 15 kali syukuran.',
        D: 'Bertentangan langsung dengan fakta bahwa warga mengadakan syukuran setiap proyek selesai.',
        E: 'Tidak disebutkan proyek spesifik lain selain kata umum "infrastruktur, terutama di jalan-jalan".',
      },
      conclusionAndTips:
        'Kesimpulan: C. Tips SNBT: Pada soal inferensi angka, kata "setidaknya" atau "minimal" sangat kuat karena tetap benar meski ada kejadian tambahan.',
    },
  },
  {
    id: 6,
    number: 6,
    topic: 'Kontraposisi & Inferensi Teks',
    stem: 'Shopaholic atau kecanduan belanja dapat mengakibatkan seseorang terlilit utang dan hal ini perlahan akan dapat berdampak terhadap keinginan untuk melukai diri sendiri. Tentu saja hal tersebut terjadi karena Pecandu merasa gengsi. Belanja bisa menjadi cara untuk mengatasi rasa gengsi seorang pecandu.\nManakah pernyataan berikut yang PASTI BENAR?',
    choices: [
      { key: 'A', text: 'Keinginan untuk melukai diri sendiri muncul dikarenakan seseorang memiliki kecanduan belanja yang sangat ekstrem' },
      { key: 'B', text: 'Rasa gengsi akan mengakibatkan seseorang terlilit hutang.' },
      { key: 'C', text: 'Jika tidak ada perasaa gensi maka tidak akan mengalami shopaholic.' },
      { key: 'D', text: 'Shopaholic di sebabkan karena merasa gengsi yang cukup berat.' },
      { key: 'E', text: 'Tidak dapat disimpulkan.' },
    ],
    correctAnswer: 'C',
    needsVerification: true,
    irt: { a: 1.35, b: 0.9 },
    explanation: {
      answerKey: 'C',
      concept: 'Kontraposisi Hubungan Sebab-Akibat',
      formal:
        'Premis teks menyatakan bahwa fenomena kecanduan belanja (shopaholic) beserta dampaknya terjadi karena pecandu merasa gengsi.\nJika dirumuskan secara formal:\n• S → G ("Jika seseorang mengalami shopaholic, maka karena ada rasa gengsi").\n\nBentuk kontraposisi yang ekuivalen secara logika adalah:\n• ¬G → ¬S ("Jika tidak ada rasa gengsi, maka tidak akan mengalami shopaholic").\n\nInilah yang dinyatakan pada pilihan C.',
      fastTrick:
        'Teks: Shopaholic terjadi karena gengsi (S → G). Balik dan negasikan keduanya (kontraposisi): Tidak gengsi → Tidak shopaholic (C).',
      wrongOptions: {
        A: 'Menambahkan informasi "sangat ekstrem" yang tidak disebutkan secara eksplisit pada bacaan.',
        B: 'Rasa gengsi tidak otomatis langsung menyebabkan utang (teks memakai kata "dapat mengakibatkan").',
        C: 'Kunci benar — merupakan kontraposisi dari pernyataan "hal tersebut terjadi karena pecandu merasa gengsi".',
        D: 'Menambahkan kata kualifikasi "yang cukup berat" yang tidak terdapat pada teks.',
        E: 'Kurang tepat dalam skema kunci soal ini karena kontraposisi premis kedua masih dapat ditarik.',
      },
      conclusionAndTips:
        'Kesimpulan: C. Tips SNBT: Selalu periksa opsi yang menambahkan kata sifat penguat (seperti "sangat ekstrem" atau "cukup berat") karena biasanya itu adalah pengecoh.',
      verificationNote:
        'Perlu verifikasi tambahan: frasa "hal tersebut" pada kalimat kedua sedikit ambigu (bisa merujuk pada shopaholic ataupun dampak melukai diri), dan kata "bisa menjadi cara" bersifat kemungkinan sehingga sebagian penelaah menganggap opsi E ("Tidak dapat disimpulkan") juga layak didiskusikan.',
    },
  },
  {
    id: 7,
    number: 7,
    topic: 'Evaluasi Kualitas Simpulan',
    stem: 'Seorang karyawan yang memiliki Rasa percaya diri yang tinggi akan mengakibatkan karyawan lebih kreatif dalam bekerja, berani mencoba hal baru yang positif dan menerima masukan sebagai bentuk pengembangan diri.\nSebuah Perusahaan akan berhasil apabila memiliki karyawan yang kreatif bekerja, mencoba hal baru yang positif serta menerima masukan untuk pengembangan diri.\nFaris adalah seorang karyawan yang memiliki rasa percaya diri yang tinggi. Simpulan berdasarkan informasi dalam teks tersebut adalah Perusahaan tempat Faris bekerja tidak akan berhasil.\nManakah pernyataan berikut yang dapat menggambarkan kualitas simpulan tersebut?',
    choices: [
      { key: 'A', text: 'Simpulan tersebut pasti benar.' },
      { key: 'B', text: 'Simpulan tersebut mungkin benar.' },
      { key: 'C', text: 'Simpulan tersebut pasti salah.' },
      { key: 'D', text: 'Simpulan tidak dapat dinilai karena informasi tidak cukup.' },
      { key: 'E', text: 'Simpulan tidak relevan dengan informasi yang diberikan.' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.0, b: -0.55 },
    explanation: {
      answerKey: 'C',
      concept: 'Evaluasi Validitas Silogisme Hipotetis',
      formal:
        'Struktur premis:\n• P1: Percaya diri tinggi → kreatif, berani coba hal baru positif, dan menerima masukan.\n• P2: Memiliki karyawan (kreatif, coba hal baru positif, menerima masukan) → perusahaan akan berhasil.\n• Fakta: Faris adalah karyawan dengan rasa percaya diri tinggi.\n\nSimpulan sah menurut silogisme: Faris kreatif, berani mencoba hal baru positif, dan menerima masukan → perusahaan tempat Faris bekerja **akan berhasil**.\n\nSimpulan yang diuji pada soal justru berbunyi "...**tidak akan berhasil**", yang berkontradiksi langsung dengan simpulan logisnya. Maka kualitas simpulan tersebut adalah **pasti salah**.',
      fastTrick:
        'PD tinggi → kreatif → perusahaan BERHASIL. Soal bilang "TIDAK BERHASIL". Berlawanan langsung = Pasti salah (C)!',
      wrongOptions: {
        A: 'Salah — bertolak belakang dengan simpulan deduktif yang benar.',
        B: 'Salah — tidak ada peluang benar karena premis menyatakan syaratnya sudah terpenuhi.',
        C: 'Kunci benar — simpulan yang diajukan berlawanan langsung dengan silogisme premis.',
        D: 'Salah — informasi pada ketiga premis sudah lengkap untuk menarik kesimpulan.',
        E: 'Salah — simpulan sangat relevan karena membahas variabel keberhasilan perusahaan tempat Faris bekerja.',
      },
      conclusionAndTips:
        'Kesimpulan: C (Simpulan tersebut pasti salah). Tips SNBT: Saat menilai kualitas simpulan, buat simpulan benarmu dulu baru bandingkan dengan simpulan soal.',
    },
  },
  {
    id: 8,
    number: 8,
    topic: 'Pernyataan Pasti Salah (Teks Kausal)',
    stem: 'Kehidupan masa kini memang sulit terpisahkan dari peralatan digital, contohnya smartphone. Yang menjadi masalah adalah peralatan digital ini melepaskan blue light, yang mengganggu fungsi sadar jam dari tubuh, sehingga membuat tubuh sulit untuk mengetahui kapan waktu untuk tidur sehingga tidak merasa mengantuk, sehingga tidak bisa tidur. Oleh karena itu disarankan untuk membatasi penggunaan peralatan digital beberapa jam sebelum waktu tidur agar dapat tidur dengan cukup.\nBerdasarkan pernyataan di atas, manakah di bawah ini pernyataan yang PASTI SALAH?',
    choices: [
      { key: 'A', text: 'Blue Light yang terpancar dari smartphone mengganggu fungsi otak dan membuat sulit untuk fokus.' },
      { key: 'B', text: 'Paparan Blue Light dari smartphone mengakibatkan tubuh sulit mengetahui kapan waktu tidur sehingga mengakibatkan gangguan tidur.' },
      { key: 'C', text: 'Seseorang yang sering begadang atau sulit tidur bisa juga disebabkan karena pola hidup yang kurang sehat.' },
      { key: 'D', text: 'Jika seseorang tidak sulit tidur maka kemungkinan orang tersebut tidak menggunakan smartphone.' },
      { key: 'E', text: 'Seseorang banyak menggunakan smartphone namun tetap bisa tidur.' },
    ],
    correctAnswer: 'E',
    needsVerification: true,
    irt: { a: 1.2, b: 0.45 },
    explanation: {
      answerKey: 'E',
      concept: 'Mencari Kontradiksi Langsung (Pasti Salah)',
      formal:
        'Teks membangun rantai kausal tegas:\nPenggunaan peralatan digital (contoh: smartphone) → melepas blue light → mengganggu fungsi sadar jam tubuh → tubuh sulit tahu waktu tidur → tidak merasa mengantuk → tidak bisa tidur.\n\nOpsi E ("Seseorang banyak menggunakan smartphone namun tetap bisa tidur") secara langsung menegasikan akibat akhir ("sehingga tidak bisa tidur") padahal sebabnya sudah terjadi secara intens ("banyak menggunakan smartphone"). Karena itu, dalam batas informasi teks, pernyataan E adalah yang paling bertentangan (PASTI SALAH).',
      fastTrick:
        'Bandingkan teks dan opsi: teks bilang pakai smartphone → tidak bisa tidur. Opsi E bilang banyak pakai smartphone → tetap bisa tidur. Tabrakan langsung = E!',
      wrongOptions: {
        A: 'Membahas efek sulit fokus yang tidak disebut dalam teks (informasi luar yang masih mungkin benar, bukan kontradiksi langsung).',
        B: 'Benar — sesuai langsung dengan isi paragraf.',
        C: 'Mungkin benar — teks tidak mengklaim bahwa blue light adalah satu-satunya penyebab sulit tidur.',
        D: 'Mungkin benar — selaras dengan kontraposisi lunak (menggunakan kata "kemungkinan").',
        E: 'Kunci benar — berlawanan langsung dengan rantai sebab-akibat pada bacaan.',
      },
      conclusionAndTips:
        'Kesimpulan: E. Tips SNBT: Bedakan "tidak disebutkan di teks" (mungkin benar/tidak relevan) dengan "menentang isi teks" (pasti salah).',
      verificationNote:
        'Dalam beberapa pembahasan, kalimat E dianggap kurang spesifik karena tidak menyebut "sebelum tidur". Namun dibanding opsi A–D, opsi E adalah satu-satunya yang secara eksplisit berkontradiksi dengan klaim "sehingga tidak bisa tidur".',
    },
  },
  {
    id: 9,
    number: 9,
    topic: 'Logika Simbolik (Dilema Destruktif & Ekuivalensi)',
    stem: 'Jika terbiasa membaca buku 15 menit dalam sehari maka akan meningkatkan kemampuan kognitif.\nJika terbiasa berjalan kaki selama 30 menit sehari maka akan dapat menguatkan jantung.\nTernyata Sabina memiliki kemampuan kognitif yang tidak meningkat atau jantung tidak kuat, maka simpulan yang PASTI BENAR adalah?',
    choices: [
      { key: 'A', text: 'Sabina tidak mengalami peningkatan kemampuan kognitif atau jantung nya tidak kuat.' },
      { key: 'B', text: 'Sabina tidak terbiasa baca buku 15 menit dalam sehari atau terbiasa berjalan kaki selama 30 menit.' },
      { key: 'C', text: 'Sabina mengalami peningkatan kemampuan kognitif tetapi jantungnya tidak semakin kuat.' },
      { key: 'D', text: 'Sabina terbiasa baca buku 15 menit dalam sehari maka tidak terbiasa jalan kaki selama 30 menit sehari.' },
      { key: 'E', text: 'Tidak dapat disimpulkan.' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.45, b: 1.05 },
    explanation: {
      answerKey: 'D',
      concept: 'Dilema Destruktif & Ekuivalensi Disjungsi ke Implikasi',
      formal:
        'Misalkan:\n• P: terbiasa membaca buku 15 menit sehari.\n• Q: kemampuan kognitif meningkat.\n• R: terbiasa berjalan kaki 30 menit sehari.\n• S: jantung kuat.\n\nPremis:\n1. P → Q\n2. R → S\n3. ¬Q ∨ ¬S\n\nDengan Dilema Destruktif diperoleh simpulan:\n• ¬P ∨ ¬R\n\nIngat hukum ekuivalensi logika: **(¬A ∨ B) ≡ (A → B)**.\nMaka **(¬P ∨ ¬R) ≡ (P → ¬R)**!\nArtinya: "Jika Sabina terbiasa baca buku 15 menit sehari, maka ia tidak terbiasa jalan kaki selama 30 menit sehari." (Pembuktian: jika P benar → Q benar; karena ¬Q ∨ ¬S maka ¬S harus benar; dengan Modus Tollens pada R → S diperoleh ¬R.)\n\nHati-hati pada opsi B: kata "tidak" sebelum "terbiasa berjalan kaki" tidak ada, sehingga B salah!',
      fastTrick:
        'Hasil baku: ¬P atau ¬R. Ubah ke "jika... maka..." memakai rumus ¬A ∨ B = A → B, jadilah: P → ¬R. Langsung cocok dengan D! Jangan tertipu opsi B yang kehilangan kata "tidak".',
      wrongOptions: {
        A: 'Hanya mengulang kembali premis ke-3 secara mentah, bukan penarikan simpulan baru dari ketiga premis.',
        B: 'Jebakan halus! Tertulis "atau terbiasa berjalan kaki" (kurang kata "tidak"), sehingga tidak ekuivalen dengan ¬P ∨ ¬R.',
        C: 'Tidak pasti — karena pada disjungsi ¬Q ∨ ¬S bisa saja keduanya salah atau hanya ¬Q yang terjadi.',
        D: 'Kunci benar — secara matematis P → ¬R ekuivalen penuh dengan ¬P ∨ ¬R.',
        E: 'Salah — kesimpulan valid dapat diturunkan dengan pasti melalui dilema destruktif.',
      },
      conclusionAndTips:
        'Kesimpulan: D. Tips SNBT: Selalu periksa ketiadaan satu kata "tidak" pada opsi disjungsi ("atau") dan kuasai konversi ¬A ∨ B ≡ A → B.',
    },
  },
  {
    id: 10,
    number: 10,
    topic: 'Ekuivalensi Disjungsi & Negasi Implikasi',
    stem: 'Jika melengkapi progres maka dapat mengikuti Try Out. Jika mengikuti Try Out maka akan mampu mengerjakan soal di UTBK. Tidak melengkapi catatan di setiap pelajaran atau melengkapi progres.\nBerdasarkan pernyataan di atas, manakah simpulan di bawah ini yang PASTI SALAH?',
    choices: [
      { key: 'A', text: 'Jika mengikuti Try Out maka akan lebih mudah mengerjakan soal di UTBK.' },
      { key: 'B', text: 'Jika tidak melengkapi catatan di setiap Pelajaran maka tidak lebih mudah mengerjakan soal di UTBK.' },
      { key: 'C', text: 'Jika tidak lebih mudah mengerjakan soal di UTBK maka tidak melengkapi catatan di setiap Pelajaran.' },
      { key: 'D', text: 'Jika catatan tidak lengkap di setiap Pelajaran maka kesulitan mengerjakan soal saat UTBK.' },
      { key: 'E', text: 'Catatan di setiap Pelajaran sudah lengkap tetapi tetap tidak lebih mudah mengerjakan soal di UTBK.' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.3, b: 0.55 },
    explanation: {
      answerKey: 'E',
      concept: 'Konversi Disjungsi ke Implikasi, Silogisme & Negasi Implikasi',
      formal:
        'Misalkan:\n• C: melengkapi catatan di setiap pelajaran.\n• P: melengkapi progres.\n• T: dapat mengikuti Try Out.\n• U: mampu/lebih mudah mengerjakan soal di UTBK.\n\nPremis:\n1. P → T\n2. T → U\n3. ¬C ∨ P  ≡  C → P  (hukum ekuivalensi implikasi)\n\nGabungkan dengan silogisme berantai:\nC → P → T → U  ⇒  **C → U**.\n\nNegasi dari implikasi (C → U) adalah **C ∧ ¬U**:\n"Catatan di setiap pelajaran sudah lengkap (C), tetapi tetap tidak lebih mudah mengerjakan soal di UTBK (¬U)."\nNegasi dari simpulan yang pasti benar adalah pernyataan yang **PASTI SALAH** (opsi E).',
      fastTrick:
        'Cari negasi dari rantai C → U. Rumus negasi "Jika C maka U" adalah "C tetapi TIDAK U". Langsung tunjuk opsi E ("sudah lengkap tetapi tetap tidak...")!',
      wrongOptions: {
        A: 'Benar — sesuai langsung dengan premis 2.',
        B: 'Tidak pasti benar maupun pasti salah (sesat pengingkaran anteseden, ¬C belum tentu menghasilkan ¬U).',
        C: 'Pasti benar — merupakan kontraposisi sah dari C → U.',
        D: 'Sama seperti B, bukan kontradiksi langsung (tidak pasti salah).',
        E: 'Kunci benar — merupakan negasi eksak (C ∧ ¬U) dari simpulan valid C → U.',
      },
      conclusionAndTips:
        'Kesimpulan: E. Tips SNBT: Jika diminta mencari "PASTI SALAH" dari premis implikasi, langsung cari bentuk konjungsi "A tetapi tidak B".',
    },
  },
  {
    id: 11,
    number: 11,
    topic: 'Asumsi Dasar Argumen',
    stem: 'Teknik belajar Pomodoro adalah metode manajemen waktu yang bertujuan untuk meningkatkan produktivitas dan fokus belajar. Seorang siswa yang produktivitas dan fokus saat belajar akan berdampak pada peningkatan nilai di sekolah. Teknik ini menggunakan interval waktu tertentu untuk belajar dan istirahat, sehingga dapat membantu menghindari distraksi dan melatih pengaturan waktu belajar. Menurut Aldhi yang merupakan seorang siswa kelas 12 SMA, setelah menerapkan Teknik belajar Pomodoro dan nilainya mengalami peningkatan disekolah.\nDari informasi tersebut, manakah yang PALING MUNGKIN menjadi asumsi yang mendasari pernyataan di atas?',
    choices: [
      { key: 'A', text: 'Aldhi tetap bisa lebih fokus saat belajar dan produktivitas nya meningkat walau tanpa Teknik pomodoro.' },
      { key: 'B', text: 'Aldhi sebelumnya kurang fokus saat belajar dan tidak produktivitas.' },
      { key: 'C', text: 'Aldhi sebelumnya tidak dapat fokus belajar dan nilainya selalu turun.' },
      { key: 'D', text: 'Tanpa Teknik Pomodoro Aldhi tetap dapat mendapatkan nilai tinggi karena rajin latihan.' },
      { key: 'E', text: 'Teknik Pomodoro adalah teknik yang paling efektif untuk Aldhi.' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.0, b: -0.2 },
    explanation: {
      answerKey: 'B',
      concept: 'Identifikasi Asumsi Tersembunyi (Implicit Assumption)',
      formal:
        'Rantai argumen bacaan:\n1. Pomodoro bertujuan meningkatkan produktivitas & fokus belajar.\n2. Produktivitas & fokus belajar berdampak pada peningkatan nilai.\n3. Setelah menerapkan Pomodoro, nilai Aldhi meningkat.\n\nAgar klaim bahwa Pomodoro membantu menaikkan nilai Aldhi menjadi masuk akal, asumsi yang mendasari adalah adanya ruang peningkatan pada kondisi sebelumnya: **Aldhi sebelumnya kurang fokus dan tidak produktif saat belajar** (sehingga metode manajemen waktu Pomodoro memberi perubahan nyata).',
      fastTrick:
        'Jika obat X berhasil bikin sehat, asumsi awalnya = sebelumnya belum sehat. Jika Pomodoro berhasil bikin fokus/nilai naik, asumsi awalnya = sebelumnya kurang fokus & belum produktif (B)!',
      wrongOptions: {
        A: 'Justru melemahkan argumen manfaat Teknik Pomodoro.',
        B: 'Kunci benar — menjadi alasan logis mengapa penerapan Pomodoro membawa peningkatan pada Aldhi.',
        C: 'Terlalu ekstrem — kata "selalu turun" tidak didukung bukti dalam teks.',
        D: 'Melemahkan urgensi penggunaan Teknik Pomodoro dan tidak berdasar pada teks.',
        E: 'Terlalu mutlak — teks tidak membandingkan Pomodoro dengan teknik lain untuk mengklaim "paling efektif".',
      },
      conclusionAndTips:
        'Kesimpulan: B. Tips SNBT: Hindari opsi asumsi yang mengandung superlatif ("paling efektif") atau frekuensi mutlak ("selalu").',
    },
  },
  {
    id: 12,
    number: 12,
    topic: 'Penalaran Analitik (Menjelaskan Perbedaan)',
    stem: 'Pak Jarwo sudah menjabat sebagai kepala desa selama dua tahun di desa X dan perekonomian warga di desa X mengalami peningkatan yang signifikan, dan hal ini berbeda dengan masa jabatan kepala desa sebelumnya yang tidak memberikan dampak perkembangan perekonomian warga. Hal ini disampaikan pak Jarwo bahwa sudah sejak masa jabatannya, warga di berikan pelatihan terkait pengolahan tanaman Hidroponik hingga tahap penjualan sampai warga mandiri dalam berbisnis.\nBerdasarkan pernyataan di atas, manakah di bawah ini yang dapat menjelaskan perbedaan perkembangan perekonomian warga di desa X?',
    choices: [
      { key: 'A', text: 'Kepala desa yang lama dan Pak Jarwo sama-sama kreatif dalam memberikan pelatihan ke warga hanya saja dalam bentuk yang berbeda.' },
      { key: 'B', text: 'Pada masa jabatan Pak Jarwo banyak warga yang kebetulan memiliki minat yang besar dalam pengelolaan Hidroponik' },
      { key: 'C', text: 'Kepala desa yang lama memiliki anggaran yang cukup besar untuk memberikan modal warga dalam berbisnis.' },
      { key: 'D', text: 'Pak Jarwo lebih kreatif dalam melihat peluang dan membuat program untuk meningkatkan perekonomian warga desa X.' },
      { key: 'E', text: 'Kedua kepala desa sama-sama kreatif, hanya saja hasilnya lebih terlihat saat kepala desa yang baru' },
    ],
    correctAnswer: 'D',
    irt: { a: 0.9, b: -0.8 },
    explanation: {
      answerKey: 'D',
      concept: 'Menjelaskan Kesenjangan Dua Kondisi (Resolve the Discrepancy)',
      formal:
        'Dua kondisi yang dibandingkan:\n• Masa kepala desa sebelumnya: tidak memberi dampak perkembangan ekonomi warga.\n• Masa Pak Jarwo: ekonomi warga meningkat signifikan melalui program pelatihan hidroponik dari hulu hingga penjualan mandiri.\n\nUntuk menjelaskan perbedaan hasil yang kontras tersebut, opsi harus menonjolkan faktor pembeda nyata pada kepemimpinan/program Pak Jarwo dibanding sebelumnya, yaitu kreativitas Pak Jarwo dalam melihat peluang dan membuat program peningkatan ekonomi warga (D).',
      fastTrick:
        'Eliminasi opsi yang menyamakan kedua kepala desa (A & E), faktor kebetulan (B), atau yang malah bertolak belakang dengan hasil buruk kepala desa lama (C). Tersisa D!',
      wrongOptions: {
        A: 'Tidak menjelaskan mengapa masa lalu gagal berkembang jika sama-sama kreatif memberi pelatihan.',
        B: 'Mengaitkan keberhasilan sekadar dengan faktor kebetulan, mengabaikan peran program pelatihan yang disebutkan teks.',
        C: 'Justru menambah kontradiksi (punya anggaran besar tetapi tidak berdampak ekonomi).',
        D: 'Kunci benar — secara langsung menjelaskan faktor pembeda inovasi program Pak Jarwo.',
        E: 'Tidak didukung teks karena masa lalu dinyatakan tidak memberikan dampak perkembangan.',
      },
      conclusionAndTips:
        'Kesimpulan: D. Tips SNBT: Soal "menjelaskan perbedaan" membutuhkan sebab pembeda, bukan pernyataan yang menyamakan dua sisi.',
    },
  },
  {
    id: 13,
    number: 13,
    topic: 'Silogisme Kategorik (Kuantor)',
    stem: 'Semua jenis ikan yang berasal dari laut memiliki kandungan protein . Beberapa ikan yang berasal dari laut dijual dengan harga murah. Berdasarkan informasi tersebut, manakah simpulan berikut yang Paling Benar?',
    choices: [
      { key: 'A', text: 'Semua ikan yang dijual dengan harga murah adalah ikan yang memiliki kandungan protein.' },
      { key: 'B', text: 'Sebagian ikan yang di jual dengan harga murah memiliki kandungan protein.' },
      { key: 'C', text: 'Sebagian ikan tidak memiliki kandungan protein, namun dijual dengan harga mahal.' },
      { key: 'D', text: 'Semua ikan yang memiliki kandungan protein dijual dengan harga yang tidak murah.' },
      { key: 'E', text: 'Sebagian ikan yang tidak berasal dari laut juga di jual mahal.' },
    ],
    correctAnswer: 'B',
    irt: { a: 0.85, b: -1.1 },
    explanation: {
      answerKey: 'B',
      concept: 'Silogisme Kategorik — Kuantor Universal & Partikular',
      formal:
        'Premis:\n• Premis 1 (Universal): Semua ikan laut memiliki kandungan protein.\n• Premis 2 (Partikular): Beberapa ikan laut dijual dengan harga murah.\n\nIrisan "beberapa ikan laut yang dijual murah" otomatis ikut termasuk ke dalam himpunan "ikan laut", sehingga pasti memiliki kandungan protein.\nKesimpulan valid: Sebagian (beberapa) ikan yang dijual dengan harga murah memiliki kandungan protein (B).',
      fastTrick:
        'Coret subjek yang sama ("ikan dari laut"). Kuantor "Semua" + "Beberapa" selalu menghasilkan "Sebagian/Beberapa". Gabungkan sisa kalimatnya: sebagian ikan harga murah punya protein (B)!',
      wrongOptions: {
        A: 'Salah — kuantor "Semua" melampaui premis partikular (bisa saja ada ikan murah bukan dari laut).',
        B: 'Kunci benar — simpulan partikular sah dari irisan dua premis.',
        C: 'Salah — tidak ada informasi mengenai ikan yang tidak memiliki protein.',
        D: 'Bertentangan langsung dengan premis ke-2 (sebagian ikan laut/berprotein dijual murah).',
        E: 'Di luar informasi premis — teks tidak membahas ikan non-laut.',
      },
      conclusionAndTips:
        'Kesimpulan: B. Tips SNBT: Ingat hukum silogisme dasar — jika salah satu premis berkuantor "beberapa/sebagian", kesimpulan tidak boleh berkuantor "semua".',
    },
  },
  {
    id: 14,
    number: 14,
    topic: 'Penalaran Analitik (Urutan Hari)',
    stem: 'Setiap hari senin hingga sabtu Nabil selalu masuk sekolah. Peraturan sekolah mewajibkan semua siswa menggunakan kaos kaki sesuai dengan warna yang sudah di tentukan. Warna kaos kaki yang harus di pakai adalah warna putih dan warna bebas. Kaos kaki berwarna putih di pakai setiap hari selasa, kamis dan sabtu, selebihnya memakai kaos kaki berwarna bebas. Jika sekarang hari jumat dan Nabil menggunakan kaos kaki berwarna bebas, maka 4 hari yang lalu Nabil menggunakan kaos kaki berwarna?',
    choices: [
      { key: 'A', text: 'Bisa jadi Putih.' },
      { key: 'B', text: 'Mungkin saja putih.' },
      { key: 'C', text: 'Tentu saja berwarna bebas.' },
      { key: 'D', text: 'Kemungkinan berwarna bebas.' },
      { key: 'E', text: 'Tentu saja berwarna Putih.' },
    ],
    correctAnswer: 'C',
    irt: { a: 0.9, b: -0.95 },
    explanation: {
      answerKey: 'C',
      concept: 'Penalaran Urutan Waktu & Aturan Jadwal Pasti',
      formal:
        'Jadwal kaos kaki sekolah (Senin–Sabtu):\n• Senin: Bebas\n• Selasa: Putih\n• Rabu: Bebas\n• Kamis: Putih\n• Jumat: Bebas\n• Sabtu: Putih\n\nDiketahui sekarang adalah hari **Jumat**.\nHitung 4 hari yang lalu:\n• 1 hari lalu = Kamis\n• 2 hari lalu = Rabu\n• 3 hari lalu = Selasa\n• 4 hari lalu = **Senin**\n\nKarena setiap hari Senin Nabil selalu masuk sekolah dan jadwal Senin adalah warna **bebas**, maka 4 hari yang lalu Nabil **tentu saja berwarna bebas**.',
      fastTrick:
        'Jumat (hari ke-5) dikurangi 4 = hari ke-1 (Senin). Putih hanya hari genap sekolah (Selasa, Kamis, Sabtu). Senin ganjil = pasti Bebas (C)!',
      wrongOptions: {
        A: 'Salah — jadwal sudah pasti, bukan kemungkinan.',
        B: 'Salah — hari Senin bukan jadwal kaos kaki putih.',
        C: 'Kunci benar — pasti berwarna bebas pada hari Senin.',
        D: 'Kurang tepat karena aturan sekolah pasti (tidak bersifat kemungkinan).',
        E: 'Salah — kaos kaki putih hanya dipakai Selasa, Kamis, dan Sabtu.',
      },
      conclusionAndTips:
        'Kesimpulan: C. Tips SNBT: Hati-hati menghitung "4 hari yang lalu": jangan menghitung mundur sambil memasukkan hari ini sebagai hitungan ke-1.',
    },
  },
  {
    id: 15,
    number: 15,
    topic: 'Evaluasi Dua Argumen (Memperlemah)',
    stem: 'Warga A mengatakan, "UMR di Sukabumi lebih rendah karena harga kebutuhan pokok di Sukabumi lebih murah daripada di kota-kota lain." Warga B mengatakan,"Gaji UMR Sukabumi yang masih rendah ini bisa dimanfaatkan oleh perusahaan-perusahaan besar untuk mendirikan perusahaan di Sukabumi." Seorang peneliti mengatakan penyebab UMR di Sukabumi rendah adalah tidak tersedianya banyak lapangan kerja di Sukabumi sehingga persaingan antarperusahaan dalam mendapatkan tenaga kerja menjadi tidak ketat. Manakah pernyataan berikut yang paling tepat mengenai pernyataan peneliti tersebut?',
    choices: [
      { key: 'A', text: 'Memperkuat pernyataan warga A.' },
      { key: 'B', text: 'Memperkuat pernyataan warga B.' },
      { key: 'C', text: 'Memperlemah pernyataan warga A.' },
      { key: 'D', text: 'Memperlemah pernyataan warga B.' },
      { key: 'E', text: 'Tidak relevan dengan pernyataan warga A dan warga B.' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.05, b: -0.35 },
    explanation: {
      answerKey: 'C',
      concept: 'Evaluasi Argumen — Penyebab Alternatif (Alternative Cause)',
      formal:
        'Posisi masing-masing pihak:\n• **Warga A**: Mengklaim *penyebab* UMR rendah adalah harga kebutuhan pokok yang murah.\n• **Warga B**: Memberikan *saran/dampak* bahwa UMR rendah bisa dimanfaatkan perusahaan besar untuk membuka cabang di Sukabumi.\n• **Peneliti**: Mengemukakan *penyebab berbeda* untuk UMR rendah, yakni minimnya lapangan kerja sehingga persaingan antarperusahaan merekrut tenaga kerja tidak ketat.\n\nDengan menawarkan penyebab alternatif untuk fenomena yang sama, pernyataan peneliti **memperlemah klaim kausal Warga A**. Sementara itu, pernyataan B tidak dibantah ataupun secara langsung diperkuat (karena B bicara soal peluang investasi, bukan alasan penyebab UMR rendah).',
      fastTrick:
        'Bandingkan topik: Peneliti bicara "penyebab UMR rendah" → cocoknya melawan Warga A yang juga bicara "penyebab UMR rendah". Beda alasan = Memperlemah Warga A (C)!',
      wrongOptions: {
        A: 'Salah — peneliti justru mengajukan alasan yang berbeda dari harga kebutuhan pokok.',
        B: 'Salah — meski sekilas menarik bagi perusahaan, fokus kalimat peneliti adalah faktor penyebab rendahnya UMR (tidak langsung menilai kelayakan mendirikan perusahaan).',
        C: 'Kunci benar — menghadirkan penjelasan sebab alternatif bagi klaim Warga A.',
        D: 'Salah — tidak membantah bahwa UMR rendah dapat dimanfaatkan perusahaan.',
        E: 'Salah — sangat relevan dengan topik penyebab UMR rendah pada pernyataan Warga A.',
      },
      conclusionAndTips:
        'Kesimpulan: C. Tips SNBT: Ketika ada dua warga dengan fokus berbeda (satu sebab, satu peluang), pastikan kamu mencocokkan kalimat peneliti pada klaim yang membahas variabel yang sama.',
    },
  },
];

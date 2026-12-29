export interface MotivationPair {
  header: string;
  footer: string;
}

/**
 * 29 pasangan kalimat motivasi unik (header & footer) untuk 29 slide soal.
 * Ditentukan secara deterministik berdasarkan nomor slide agar tidak berubah saat render ulang.
 */
export const SLIDE_MOTIVATIONS: MotivationPair[] = [
  {
    header: 'SNBT 2027: Logika jalan, panik jangan!',
    footer: 'Langkah pertama selalu yang paling gagah — lanjutkan dengan tenang.',
  },
  {
    header: 'Baca tabelnya pelan-pelan, jangan cuma lirik mantan.',
    footer: 'Satu huruf B atau S bisa menentukan nasib kursi PTN impianmu.',
  },
  {
    header: 'Otak boleh panas, jawaban tetap waras.',
    footer: 'Ikuti rantai sebab-akibatnya, jangan bikin teori konspirasi sendiri.',
  },
  {
    header: 'Jangan asal klik, logika bukan undian.',
    footer: 'Bedakan antara "pasti" dan "dapat" — jebakan klasik SNBT!',
  },
  {
    header: 'Satu soal lagi, satu langkah menuju PTN impian.',
    footer: 'Fakta di teks itu harga mati, asumsi liar simpan buat nanti.',
  },
  {
    header: 'Shopaholic boleh punya gengsi, kamu cukup punya strategi.',
    footer: 'Tenang, soal ini nggak menguras saldo dompet — cuma menguras logika.',
  },
  {
    header: 'Percaya diri itu keren, asal nggak salah tarik simpulan.',
    footer: 'Uji kesimpulan pakai premis, bukan pakai perasaan.',
  },
  {
    header: 'Blue light bikin susah tidur, overthinking bikin susah fokus.',
    footer: 'Cari yang bertentangan langsung dengan teks, beres dalam sekejap.',
  },
  {
    header: 'Penalaran tajam, overthinking tumbang.',
    footer: 'Ingat hukum kontraposisi: jangan sampai terpeleset satu kata "tidak"!',
  },
  {
    header: 'Melengkapi progres itu wajib, kayak melengkapi doa sebelum ujian.',
    footer: 'Ubah kalimat "atau" jadi "jika-maka", langsung kelihatan jalannya.',
  },
  {
    header: 'Teknik Pomodoro boleh diikuti, asal istirahatnya jangan 3 jam.',
    footer: 'Asumsi itu jembatan tersembunyi antara fakta dan kesimpulan.',
  },
  {
    header: 'Kreatif melihat peluang kayak Pak Jarwo, tajam memilih opsi kayak kamu!',
    footer: 'Fokus pada penyebab pembeda utama yang ditulis jelas di paragraf.',
  },
  {
    header: 'Semua ikan laut berprotein, semua pejuang SNBT bermental baja.',
    footer: 'Kalau ada kata "semua" bertemu "beberapa", hasilnya pasti "sebagian".',
  },
  {
    header: 'Cek kalender kaos kaki lebih gampang daripada cek isi hati gebetan.',
    footer: 'Hitung mundur pelan di jari: Jumat, Kamis, Rabu, Selasa, Senin!',
  },
  {
    header: 'Jangan cuma dengar kata warga, bandingkan argumennya!',
    footer: 'Dua penyebab berbeda untuk satu kejadian? Itu namanya memperlemah.',
  },
  {
    header: 'Kualitas gawai ningkatin penjualan, kualitas latihan ningkatin skor.',
    footer: 'Pilih sebab-akibat yang paling jujur mengikuti redaksi teks.',
  },
  {
    header: 'Fokus adalah kunci, bukan sekadar hoki.',
    footer: 'Waspadai kata ekstrem seperti "semua", "hanya", dan "pasti"!',
  },
  {
    header: 'Durian itu enak, tapi jangan sampai bikin logikamu mual.',
    footer: 'Kata "pasti salah" selalu bertabrakan langsung dengan fakta di bacaan.',
  },
  {
    header: 'Argumen kokoh nggak mudah roboh — kecuali kena fakta pematah.',
    footer: 'Cari opsi yang paling langsung menusuk klaim utama pembicara.',
  },
  {
    header: 'Gunung boleh meletus, semangat belajarmu jangan ikut putus.',
    footer: 'Memperkuat artinya mengonfirmasi rantai sebab yang diklaim peneliti.',
  },
  {
    header: 'Bobot 4 banding 6: kerapian penting, ketelitian jauh lebih penting.',
    footer: 'Kalikan sesuai bobotnya dulu, baru rayakan juaranya.',
  },
  {
    header: 'Baca sumbu X dan Y baik-baik, jangan cuma lihat garisnya naik.',
    footer: 'Total pelamar itu lulus + gagal — simpel tapi sering dilupakan!',
  },
  {
    header: 'Grafik boleh naik turun, semangat jangan ikut turun.',
    footer: 'Bandingkan selisih antar tahun satu per satu, pasti ketemu pemenangnya.',
  },
  {
    header: 'Satu grafik untuk dua soal: hemat baca, ganda cuan skornya!',
    footer: 'Cek satuan di kedua sumbu (Jam dan KiloWatt) sebelum menghitung.',
  },
  {
    header: 'Kue cokelat aja pakai perbandingan tepat, apalagi strategi SNBT-mu.',
    footer: 'Cari satu bagiannya dulu, angka sisanya tinggal mengalir.',
  },
  {
    header: 'Pola bilangan bukan tebak-tebakan, selalu ada iramanya.',
    footer: 'Loncat dua angka atau selisih bergantian — keduanya sama akurat.',
  },
  {
    header: 'Diskon 40% itu dari harga tahun ini, jangan kebalik hitung!',
    footer: 'Selalu cek basis persentase: 60% dari X bukan sama dengan 40% tambahan.',
  },
  {
    header: 'Pecahan dan desimal kalau akur, hitungan jadi secepat kilat.',
    footer: 'Ubah ke persen supaya perbandingan langsung kelihatan jelas.',
  },
  {
    header: 'Soal pamungkas! Tenangkan napas, kunci skor tertinggimu!',
    footer: 'Mantap! Setelah ini saatnya cek skor dan evaluasi pembahasan.',
  },
];

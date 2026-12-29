import { QuestionItem, QuestionSlide } from '../types/exam';
import { SLIDE_MOTIVATIONS } from './motivations';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ALL_QUESTIONS: QuestionItem[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

function getByNumber(num: number): QuestionItem {
  const found = ALL_QUESTIONS.find((q) => q.number === num);
  if (!found) {
    throw new Error(`Soal nomor ${num} tidak ditemukan di bank soal.`);
  }
  return found;
}

/**
 * Membangun 29 slide sesuai struktur PDF:
 * - Soal 1..21: masing-masing 1 slide (Soal 2 & 21 memiliki tabel asli verbatim).
 * - Soal 22: 1 slide dengan gambar diagram garis asli dari PDF (/stimuli/q22_diagram.png).
 * - Soal 23: 1 slide dengan gambar diagram sebar asli dari PDF (/stimuli/q23_diagram.png).
 * - Soal 24 & 25: DIGABUNGKAN dalam 1 slide kelompok karena berbagi grafik stimulus yang sama (/stimuli/q24_25_grafik.png).
 * - Soal 26..30: masing-masing 1 slide.
 */
function buildSlides(): QuestionSlide[] {
  const slides: QuestionSlide[] = [];
  let slideIdx = 0;

  const pushSlide = (
    data: Omit<QuestionSlide, 'slideIndex' | 'slideNumber' | 'headerMotivation' | 'footerMotivation'>,
  ) => {
    const motivation = SLIDE_MOTIVATIONS[slideIdx] ?? {
      header: 'SNBT 2027: Tetap fokus, logika jalan!',
      footer: 'Satu langkah lagi menuju PTN impian.',
    };
    slides.push({
      ...data,
      slideIndex: slideIdx,
      slideNumber: slideIdx + 1,
      headerMotivation: motivation.header,
      footerMotivation: motivation.footer,
    });
    slideIdx += 1;
  };

  for (let n = 1; n <= 21; n += 1) {
    const q = getByNumber(n);
    pushSlide({
      label: `Soal ${n}`,
      groupType: q.inlineTable ? 'single-stimulus' : 'standalone',
      questions: [q],
    });
  }

  // Slide 22: Q22 dengan diagram garis asli PDF
  pushSlide({
    label: 'Soal 22',
    groupType: 'single-stimulus',
    stimulus: {
      type: 'image',
      title: 'Perhatikan diagram garis berikut!',
      image: {
        src: '/stimuli/q22_diagram.png',
        alt: 'Diagram garis asli PDF pekerja yang lulus kerja dan gagal pada seleksi pegawai di perusahaan P, Q, R, S, dan T',
        caption: 'Sumber: Diagram asli PDF (Halaman 8, Soal 22)',
        narratorSummary:
          'Diagram garis menunjukkan sumbu mendatar Gagal dalam orang dan sumbu tegak Lulus dalam orang. Titik P berada pada gagal 1 dan lulus 10. Titik Q pada gagal 2 dan lulus 8. Titik R pada gagal 3 dan lulus 9. Titik S pada gagal 4 dan lulus 7. Titik T pada gagal 5 dan lulus 8.',
      },
    },
    questions: [getByNumber(22)],
  });

  // Slide 23: Q23 dengan diagram data asli PDF
  pushSlide({
    label: 'Soal 23',
    groupType: 'single-stimulus',
    stimulus: {
      type: 'image',
      title: 'Perhatikan diagram data berikut!',
      image: {
        src: '/stimuli/q23_diagram.png',
        alt: 'Diagram data asli PDF persentase kelulusan teknisi jurusan Listrik dan jurusan Mesin tahun 2017 sampai 2021',
        caption: 'Sumber: Diagram asli PDF (Halaman 9, Soal 23)',
        narratorSummary:
          'Diagram sebar menunjukkan persentase kelulusan jurusan Listrik dan Mesin dari tahun 2017 sampai 2021. Untuk Listrik titik biru: 2017 sebesar 40 persen, 2018 sebesar 50 persen, 2019 sebesar 55 persen, 2020 sebesar 75 persen, 2021 sebesar 90 persen. Untuk Mesin titik oranye: 2017 sebesar 50 persen, 2018 sebesar 60 persen, 2019 sebesar 65 persen, 2020 sebesar 70 persen, 2021 sebesar 80 persen.',
      },
    },
    questions: [getByNumber(23)],
  });

  // Slide 24: SHARED GROUPED SLIDE untuk Soal 24 & 25
  pushSlide({
    label: 'Soal 24–25',
    groupType: 'shared-stimulus',
    stimulus: {
      type: 'image',
      title: 'Stimulus Bersama untuk Soal Nomor 24 dan 25',
      text: 'Grafik berikut menunjukkan konsumsi daya listrik yang dibutuhkan untuk peralatan listrik dan waktu pemakaian peralatan listrik tersebut di pabrik dan kantor PT X pada periode Juli sampai dengan November.',
      image: {
        src: '/stimuli/q24_25_grafik.png',
        alt: 'Grafik kombinasi batang garis dan tabel asli PDF konsumsi daya listrik dan waktu pemakaian pabrik serta kantor PT X periode Juli sampai November',
        caption: 'Sumber: Grafik & tabel asli PDF (Halaman 9, digunakan bersama untuk Soal 24 & 25)',
        narratorSummary:
          'Grafik menampilkan batang biru Daya dalam KiloWatt, garis oranye waktu pemakaian Kantor dalam Jam, dan garis abu-abu waktu pemakaian Pabrik dalam Jam. Data bulan Juli: daya 275 kiloWatt, kantor 450 jam, pabrik 250 jam. Agustus: daya 255 kiloWatt, kantor 450 jam, pabrik 290 jam. September: daya 250 kiloWatt, kantor 650 jam, pabrik 450 jam. Oktober: daya 200 kiloWatt, kantor 600 jam, pabrik 575 jam. November: daya 225 kiloWatt, kantor 450 jam, pabrik 650 jam.',
      },
    },
    questions: [getByNumber(24), getByNumber(25)],
  });

  for (let n = 26; n <= 30; n += 1) {
    pushSlide({
      label: `Soal ${n}`,
      groupType: 'standalone',
      questions: [getByNumber(n)],
    });
  }

  return slides;
}

export const QUESTION_SLIDES: QuestionSlide[] = buildSlides();
export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
export const TOTAL_SLIDES = QUESTION_SLIDES.length;

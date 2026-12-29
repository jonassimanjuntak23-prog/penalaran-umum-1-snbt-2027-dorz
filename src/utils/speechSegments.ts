import { QuestionSlide } from '../types/exam';

export type SpeechLang = 'id-ID' | 'en-US';

export interface SpeechSegment {
  text: string;
  lang: SpeechLang;
}

/**
 * Daftar frasa / istilah bahasa Inggris yang muncul pada naskah soal dan pembahasan PDF
 * agar Web Speech API membacanya dengan pelafalan bahasa Inggris (en-US / en-GB).
 */
const ENGLISH_PHRASES = [
  'blue light',
  'try out',
  'expected a posteriori',
  'modus tollens',
  'data sufficiency',
  'alternative cause',
  'resolve the discrepancy',
  'implicit assumption',
  'weighted score',
  'shopaholic',
  'smartphone',
  'kilowatt',
  'alzheimer',
  'pomodoro',
  'gluten',
  'nongluten',
  'focus',
  'weaken',
  'strengthen',
  'overhead',
  'fullscreen',
  'online',
];

const ENGLISH_REGEX = new RegExp(
  `\\b(${ENGLISH_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'gi',
);

/**
 * Membersihkan simbol markdown sederhana agar nyaman dibaca oleh narator suara.
 */
export function cleanTextForSpeech(input: string): string {
  return input
    .replace(/\*\*/g, '')
    .replace(/→/g, ' maka ')
    .replace(/⇒/g, ' sehingga ')
    .replace(/≡/g, ' setara dengan ')
    .replace(/∧/g, ' dan ')
    .replace(/∨/g, ' atau ')
    .replace(/¬/g, ' tidak ')
    .replace(/•/g, ', ')
    .replace(/½/g, ' setengah ')
    .replace(/¼/g, ' seperempat ')
    .replace(/×/g, ' dikali ')
    .replace(/−/g, ' dikurangi ')
    .replace(/\|([A-Z])\s*-\s*([A-Z])\|/g, 'selisih mutlak $1 dan $2')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Memecah teks campuran Indonesia/Inggris menjadi segmen bahasa (id-ID atau en-US).
 */
export function splitBilingualSegments(rawText: string): SpeechSegment[] {
  const cleaned = cleanTextForSpeech(rawText);
  if (!cleaned) return [];

  const segments: SpeechSegment[] = [];
  let lastIndex = 0;

  ENGLISH_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null = ENGLISH_REGEX.exec(cleaned);

  while (match !== null) {
    if (match.index > lastIndex) {
      const idChunk = cleaned.slice(lastIndex, match.index).trim();
      if (idChunk) {
        segments.push({ text: idChunk, lang: 'id-ID' });
      }
    }
    const enChunk = match[0].trim();
    if (enChunk) {
      segments.push({ text: enChunk, lang: 'en-US' });
    }
    lastIndex = match.index + match[0].length;
    match = ENGLISH_REGEX.exec(cleaned);
  }

  if (lastIndex < cleaned.length) {
    const tail = cleaned.slice(lastIndex).trim();
    if (tail) {
      segments.push({ text: tail, lang: 'id-ID' });
    }
  }

  // Gabungkan segmen berurutan dengan bahasa sama untuk mengurangi jeda patah
  const merged: SpeechSegment[] = [];
  for (const seg of segments) {
    const prev = merged[merged.length - 1];
    if (prev && prev.lang === seg.lang) {
      prev.text = `${prev.text} ${seg.text}`;
    } else {
      merged.push({ ...seg });
    }
  }

  return merged;
}

/**
 * Menyusun naskah pembacaan lengkap untuk sebuah slide soal (tanpa membocorkan kunci jawaban).
 */
export function buildSlideQuestionSpeechText(slide: QuestionSlide): string {
  const parts: string[] = [];
  parts.push(`Slide ${slide.slideNumber}, ${slide.label}.`);

  if (slide.stimulus) {
    if (slide.stimulus.title) {
      parts.push(slide.stimulus.title);
    }
    if (slide.stimulus.text) {
      parts.push(slide.stimulus.text);
    }
    if (slide.stimulus.image) {
      parts.push(slide.stimulus.image.narratorSummary);
    }
  }

  for (const q of slide.questions) {
    parts.push(`Soal nomor ${q.number}. ${q.stem}`);
    if (q.mathHighlight) {
      parts.push(q.mathHighlight.replace('1/4', 'seperempat'));
    }
    if (q.inlineTable) {
      parts.push(`Tabel berisi kolom ${q.inlineTable.headers.join(', ')}.`);
      q.inlineTable.rows.forEach((row, idx) => {
        const values = row
          .map((cell) => cell.trim())
          .filter(Boolean)
          .join(', ');
        parts.push(`Baris ${idx + 1}: ${values}.`);
      });
    }
    if (q.romanItems && q.romanItems.length > 0) {
      parts.push(q.romanItems.join(' '));
    }
    if (q.afterPrompt) {
      parts.push(q.afterPrompt);
    }
    parts.push('Pilihan jawaban:');
    for (const opt of q.choices) {
      parts.push(`${opt.key}. ${opt.text}.`);
    }
  }

  return parts.join(' ');
}

/**
 * Menyusun naskah pembacaan pembahasan formal & cara cepat untuk seluruh soal pada slide.
 * Tidak boleh dipanggil saat mode Try Out sedang aktif.
 */
export function buildSlideExplanationSpeechText(slide: QuestionSlide): string {
  const parts: string[] = [];
  for (const q of slide.questions) {
    parts.push(
      `Pembahasan soal nomor ${q.number}. Kunci jawaban adalah ${q.explanation.answerKey}.`,
    );
    parts.push(`Konsep yang diuji: ${q.explanation.concept}.`);
    parts.push(`Pembahasan formal: ${q.explanation.formal}`);
    parts.push(`Cara cepat: ${q.explanation.fastTrick}`);
    parts.push(`Kesimpulan dan tips: ${q.explanation.conclusionAndTips}`);
  }
  return parts.join(' ');
}

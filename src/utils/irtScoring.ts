import { ChoiceKey, IrtParameters, IrtResultSummary, QuestionItem, StudyMode } from '../types/exam';

export const IRT_MIN_SCORE = 200;
export const IRT_MAX_SCORE = 800;

export interface IrtScoreConfig {
  /** Optional custom overrides for item discrimination (a) and difficulty (b) keyed by question id */
  parameterOverrides?: Record<number, Partial<IrtParameters>>;
  /** Minimum/maximum theta used for score normalization */
  thetaMin?: number;
  thetaMax?: number;
}

/**
 * Probabilitas menjawab benar pada model IRT 2PL:
 * P(X=1 | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function irt2plProbability(theta: number, a: number, b: number): number {
  const safeA = Number.isFinite(a) && a > 0 ? a : 1.0;
  const safeB = Number.isFinite(b) ? b : 0.0;
  const safeTheta = Number.isFinite(theta) ? theta : 0.0;
  const exponent = -safeA * (safeTheta - safeB);
  const clampedExp = Math.max(-35, Math.min(35, exponent));
  const p = 1 / (1 + Math.exp(clampedExp));
  return Math.max(1e-9, Math.min(1 - 1e-9, p));
}

function normalPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

/**
 * Estimasi kemampuan theta menggunakan Expected A Posteriori (EAP)
 * dengan kuadratur grid pada rentang [-4, 4] dan prior N(0, 1).
 * Menghindari masalah divergensi MLE pada semua benar / semua salah.
 */
export function estimateThetaEap(
  responses: Array<{ isCorrect: boolean; a: number; b: number }>,
): number {
  if (responses.length === 0) return -3.0;

  const points = 81;
  const minT = -4.0;
  const maxT = 4.0;
  const step = (maxT - minT) / (points - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];

  for (let i = 0; i < points; i += 1) {
    const theta = minT + i * step;
    thetas.push(theta);
    let logLik = Math.log(Math.max(1e-12, normalPdf(theta)));

    for (const r of responses) {
      const p = irt2plProbability(theta, r.a, r.b);
      logLik += Math.log(r.isCorrect ? p : 1 - p);
    }

    logPosteriors.push(logLik);
  }

  const maxLog = Math.max(...logPosteriors);
  if (!Number.isFinite(maxLog)) return 0;

  let numerator = 0;
  let denominator = 0;
  for (let i = 0; i < points; i += 1) {
    const weight = Math.exp(logPosteriors[i] - maxLog);
    numerator += thetas[i] * weight;
    denominator += weight;
  }

  if (denominator <= 0 || !Number.isFinite(numerator)) return 0;
  return numerator / denominator;
}

function mapThetaToScale(theta: number, thetaMin: number, thetaMax: number): number {
  if (!Number.isFinite(theta)) return IRT_MIN_SCORE;
  const ratio = (theta - thetaMin) / Math.max(0.001, thetaMax - thetaMin);
  const clampedRatio = Math.max(0, Math.min(1, ratio));
  return Math.round(IRT_MIN_SCORE + clampedRatio * (IRT_MAX_SCORE - IRT_MIN_SCORE));
}

function getAbilityProfile(score: number): { level: string; description: string } {
  if (score >= 700) {
    return {
      level: 'Sangat Unggul',
      description:
        'Penguasaan logika deduktif, evaluasi argumen, interpretasi grafik, dan kuantitatif sudah sangat matang untuk bersaing di jurusan favorit SNBT 2027.',
    };
  }
  if (score >= 600) {
    return {
      level: 'Unggul',
      description:
        'Fondasi penalaran sudah kuat. Tinggal meminimalkan kesalahan ceroboh pada soal simbolik bertingkat dan membaca detail satuan grafik.',
    };
  }
  if (score >= 500) {
    return {
      level: 'Cukup Baik',
      description:
        'Sebagian besar pola soal dasar sudah dipahami, namun konsistensi pada soal evaluasi argumen (memperlemah/asumsi) dan kecukupan data masih perlu ditingkatkan.',
    };
  }
  if (score >= 380) {
    return {
      level: 'Perlu Penguatan',
      description:
        'Masih ada beberapa konsep dasar logika implikasi, kuantor, atau perbandingan yang tertukar. Fokus pada pembahasan formal dan cara cepat tiap nomor.',
    };
  }
  return {
    level: 'Tahap Awal',
    description:
      'Gunakan mode Latihan terlebih dahulu tanpa tekanan waktu untuk membangun pemahaman konsep tiap nomor sebelum mengulang simulasi Try Out.',
  };
}

function mapTopicToDomain(topic: string): string {
  const lower = topic.toLowerCase();
  if (
    lower.includes('diagram') ||
    lower.includes('grafik') ||
    lower.includes('tren')
  ) {
    return 'Interpretasi Data, Grafik & Tabel';
  }
  if (
    lower.includes('kuantitatif') ||
    lower.includes('perbandingan') ||
    lower.includes('pola bilangan') ||
    lower.includes('aritmetika') ||
    lower.includes('pecahan') ||
    lower.includes('kecukupan data')
  ) {
    return 'Penalaran Kuantitatif & Pola';
  }
  if (
    lower.includes('evaluasi argumen') ||
    lower.includes('evaluasi dua argumen') ||
    lower.includes('asumsi')
  ) {
    return 'Evaluasi Argumen & Asumsi';
  }
  if (lower.includes('analitik')) {
    return 'Penalaran Analitik';
  }
  if (
    lower.includes('deduktif') ||
    lower.includes('silogisme') ||
    lower.includes('simbolik') ||
    lower.includes('ekuivalensi') ||
    lower.includes('kontraposisi') ||
    lower.includes('kualitas simpulan')
  ) {
    return 'Logika Deduktif & Simbolik';
  }
  return 'Penalaran Kausal & Inferensi Teks';
}

/**
 * Menghitung hasil lengkap Try Out / Latihan menggunakan pendekatan IRT 2PL.
 * Dijamin selalu menghasilkan skor bilangan bulat pada rentang 200–800 dan bebas NaN.
 */
export function evaluateExamWithIrt(
  questions: QuestionItem[],
  answers: Record<number, ChoiceKey>,
  mode: StudyMode,
  durationUsedSeconds?: number,
  config: IrtScoreConfig = {},
): IrtResultSummary {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const topicMap = new Map<string, { correct: number; total: number }>();
  const responses: Array<{ isCorrect: boolean; a: number; b: number }> = [];

  for (const q of questions) {
    const userChoice = answers[q.id];
    const isAnswered = userChoice === 'A' || userChoice === 'B' || userChoice === 'C' || userChoice === 'D' || userChoice === 'E';
    const isCorrect = isAnswered && userChoice === q.correctAnswer;

    if (!isAnswered) {
      blankCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    const override = config.parameterOverrides?.[q.id];
    const a = override?.a ?? q.irt.a;
    const b = override?.b ?? q.irt.b;
    responses.push({ isCorrect, a, b });

    const domain = mapTopicToDomain(q.topic);
    const prev = topicMap.get(domain) ?? { correct: 0, total: 0 };
    topicMap.set(domain, {
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    });
  }

  // Hitung batas referensi theta untuk seluruh benar & seluruh salah agar rentang 200..800 proporsional
  const allCorrectTheta = estimateThetaEap(responses.map((r) => ({ ...r, isCorrect: true })));
  const allWrongTheta = estimateThetaEap(responses.map((r) => ({ ...r, isCorrect: false })));
  const thetaMin = config.thetaMin ?? Math.min(allWrongTheta, -2.5);
  const thetaMax = config.thetaMax ?? Math.max(allCorrectTheta, 2.5);

  let rawTheta = estimateThetaEap(responses);
  let irtScore: number;

  if (totalQuestions === 0 || (correctCount === 0 && blankCount === totalQuestions)) {
    rawTheta = thetaMin;
    irtScore = IRT_MIN_SCORE;
  } else if (correctCount === 0) {
    rawTheta = allWrongTheta;
    irtScore = IRT_MIN_SCORE;
  } else if (correctCount === totalQuestions) {
    rawTheta = allCorrectTheta;
    irtScore = IRT_MAX_SCORE;
  } else {
    irtScore = mapThetaToScale(rawTheta, thetaMin, thetaMax);
  }

  // Hard clamp sebagai jaminan mutlak rentang 200..800
  const safeScore = Math.max(IRT_MIN_SCORE, Math.min(IRT_MAX_SCORE, Number.isFinite(irtScore) ? irtScore : IRT_MIN_SCORE));
  const safeTheta = Number.isFinite(rawTheta) ? Number(rawTheta.toFixed(3)) : 0;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1000) / 10 : 0;

  const topicBreakdown = Array.from(topicMap.entries())
    .map(([topic, stat]) => ({
      topic,
      correct: stat.correct,
      total: stat.total,
      percent: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    }))
    .sort((a, b) => a.percent - b.percent);

  const weakestTopics = topicBreakdown.filter((t) => t.percent < 70).slice(0, 3);
  const recommendations: string[] = [];

  if (blankCount > 0) {
    recommendations.push(
      `Masih ada ${blankCount} soal kosong. Pada SNBT tidak ada sistem minus, jadi biasakan selalu mengisi jawaban terbaik sebelum waktu habis.`,
    );
  }
  for (const wt of weakestTopics) {
    recommendations.push(
      `Prioritaskan latihan pada materi "${wt.topic}" (ketepatan ${wt.percent}%, benar ${wt.correct}/${wt.total}) dengan membaca pembahasan formal lalu praktikkan cara cepatnya.`,
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Pertahankan akurasi tinggi dengan melatih kecepatan waktu pengerjaan di bawah 30 menit agar punya waktu cek ulang untuk soal grafik dan logika simbolik.',
    );
  }
  if (wrongCount > 0) {
    recommendations.push(
      'Buka kembali pembahasan soal yang bertanda verifikasi (misalnya nomor 2, 6, 8, 17, dan 30) untuk melatih kejelian membaca redaksi soal jebakan.',
    );
  }

  const profile = getAbilityProfile(safeScore);

  return {
    irtScore: safeScore,
    theta: safeTheta,
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions,
    accuracyPercent,
    abilityLevel: profile.level,
    abilityDescription: profile.description,
    topicBreakdown,
    recommendations,
    completedAt: new Date().toISOString(),
    mode,
    durationUsedSeconds:
      typeof durationUsedSeconds === 'number' && Number.isFinite(durationUsedSeconds) && durationUsedSeconds >= 0
        ? Math.round(durationUsedSeconds)
        : undefined,
  };
}

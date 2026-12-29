import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  HelpCircle,
  Home,
  Info,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { IrtResultSummary } from '../types/exam';
import { formatDurationText } from '../utils/formatters';

interface ResultsScreenProps {
  result: IrtResultSummary;
  onReviewExplanations: () => void;
  onStartNewTryOut: () => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  result,
  onReviewExplanations,
  onStartNewTryOut,
  onBackToCover,
  onRequestReset,
}: ResultsScreenProps) {
  const gaugePercent = Math.max(0, Math.min(100, ((result.irtScore - 200) / 600) * 100));

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F9FF] via-white to-[#F4F7FC] pb-16">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex min-h-[38px] items-center gap-1.5 font-display text-sm font-bold text-slate-900 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Home className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>Beranda</span>
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Progres</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-10">
        {/* Hero Score Box */}
        <section className="beam-question-box">
          <div className="beam-question-box-inner">
            <div className="beam-wave-strip" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Laporan Hasil {result.mode === 'tryout' ? 'Try Out' : 'Latihan'} · Penalaran Umum
                  </p>
                  <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                    Skor Estimasi IRT:{' '}
                    <span
                      className="font-mono tabular-nums bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          'linear-gradient(95deg, #1D4ED8 0%, #0D9488 48%, #6D28D9 100%)',
                      }}
                    >
                      {result.irtScore}
                    </span>
                  </h1>
                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    Kategori Kemampuan: <span className="text-teal-700">{result.abilityLevel}</span>
                    {result.durationUsedSeconds !== undefined && (
                      <>
                        {' '}
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>{' '}
                        <span className="font-normal text-slate-600">
                          Durasi terpakai: {formatDurationText(result.durationUsedSeconds)}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onReviewExplanations}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 px-5 py-2.5 font-display text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:brightness-105 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Tinjau Soal &amp; Pembahasan</span>
                  </button>
                  <button
                    type="button"
                    onClick={onStartNewTryOut}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-violet-300 bg-white px-5 py-2.5 font-display text-sm font-bold text-violet-800 hover:bg-violet-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Timer className="h-4 w-4" aria-hidden="true" />
                    <span>Ulangi Try Out</span>
                  </button>
                </div>
              </div>

              {/* 200-800 scale bar */}
              <div className="mt-7">
                <div className="mb-1.5 flex items-center justify-between font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  <span>200</span>
                  <span>350</span>
                  <span>500</span>
                  <span>650</span>
                  <span>800</span>
                </div>
                <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${gaugePercent}%`,
                      background:
                        'linear-gradient(90deg, #2563EB 0%, #0D9488 52%, #7C3AED 82%, #D97706 100%)',
                    }}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {result.abilityDescription}
                </p>
              </div>

              {/* Stats Grid */}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Jawaban Benar</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-emerald-900 tabular-nums">
                    {result.correctCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Jawaban Salah</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-rose-900 tabular-nums">
                    {result.wrongCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Jawaban Kosong</span>
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {result.blankCount}
                  </dd>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                  <dt className="text-xs font-semibold text-blue-800">Persentase Ketepatan</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-blue-900 tabular-nums">
                    {result.accuracyPercent}%
                  </dd>
                </div>
              </dl>

              {/* Transparent IRT Disclaimer */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-slate-800">Catatan Transparansi Skor:</strong>{' '}
                  Skor ini merupakan <strong>estimasi latihan</strong> menggunakan pendekatan Item
                  Response Theory (IRT) model 2PL dengan estimasi EAP pada rentang 200–800 (parameter
                  kemampuan θ = <span className="font-mono tabular-nums">{result.theta}</span>). Karena
                  belum menggunakan data kalibrasi empiris nasional, parameter kesulitan dan daya pembeda
                  butir merupakan estimasi awal dan <strong>bukan skor resmi SNBT</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Breakdown & Recommendations */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              Analisis Kemampuan per Materi
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Diurutkan dari materi yang paling membutuhkan penguatan.
            </p>
            <div className="mt-5 space-y-4">
              {result.topicBreakdown.map((item) => (
                <div key={item.topic}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-800">{item.topic}</span>
                    <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums shrink-0">
                      {item.correct}/{item.total} ({item.percent}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.percent >= 75
                          ? 'bg-emerald-600'
                          : item.percent >= 45
                            ? 'bg-blue-600'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              Rekomendasi Latihan Berikutnya
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
                >
                  {rec}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onBackToCover}
              className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Cover Utama</span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

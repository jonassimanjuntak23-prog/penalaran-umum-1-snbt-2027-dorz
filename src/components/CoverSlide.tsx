import { ArrowRight, Maximize2, Minimize2, Play, RotateCcw, Timer } from 'lucide-react';
import { StudyMode } from '../types/exam';

interface CoverSlideProps {
  hasSavedProgress: boolean;
  savedAnsweredCount: number;
  totalQuestions: number;
  savedMode: StudyMode;
  savedTryOutActive: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartLatihan: () => void;
  onOpenTryOutSetup: () => void;
  onResumeProgress: () => void;
  onRequestReset: () => void;
}

export function CoverSlide({
  hasSavedProgress,
  savedAnsweredCount,
  totalQuestions,
  savedMode,
  savedTryOutActive,
  isFullscreen,
  onToggleFullscreen,
  onStartLatihan,
  onOpenTryOutSetup,
  onResumeProgress,
  onRequestReset,
}: CoverSlideProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-white via-[#F5F9FF] to-[#EEF5FF]">
      {/* Subtle architectural academic grid */}
      <div className="cover-grid-pattern pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />

      {/* Restrained multi-hue atmospheric washes (white, electric blue, toska, violet, gold) */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563EB 0%, #0D9488 45%, transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 -left-24 h-[32rem] w-[32rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6D28D9 0%, #D97706 55%, transparent 76%)' }}
        aria-hidden="true"
      />

      {/* Minimal top utility bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="font-display text-sm font-bold tracking-wide text-slate-900 whitespace-nowrap shrink-0">
          Mister Jonas
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {hasSavedProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Progres</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Penuh' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main Cover Composition */}
      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl items-center gap-12 px-5 pb-14 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-2">
        {/* Left: Dominant Typography & Actions */}
        <section className="lg:col-span-7">
          <p className="font-display text-xs font-bold tracking-[0.18em] text-blue-700 uppercase">
            Latihan dan Try Out SNBT 2027
          </p>

          <h1 className="font-display mt-4 text-[clamp(2rem,3.9vw,3.3rem)] leading-[1.08] font-extrabold tracking-tight text-slate-950">
            <span className="block">PENALARAN UMUM</span>
            <span
              className="mt-1 inline-block bg-clip-text text-transparent sm:whitespace-nowrap"
              style={{
                backgroundImage:
                  'linear-gradient(95deg, #1D4ED8 0%, #0D9488 42%, #6D28D9 76%, #D97706 100%)',
              }}
            >
              GACOR MISTER JONAS 1
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600">
            <span className="font-semibold text-slate-900">Identitas: MISTER JONAS</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>30 Soal Asli PDF</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>29 Slide Terstruktur</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Skala IRT 200–800</span>
          </div>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-slate-600 sm:text-base">
            Platform persiapan Penalaran Umum dengan seluruh naskah, tabel, dan grafik asli dari
            dokumen PDF, pembahasan formal serta cara cepat untuk setiap nomor, narator otomatis
            bilingual, dan simulasi Try Out berwaktu.
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onStartLatihan}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600 px-6 py-3 font-display text-sm font-bold tracking-wide text-white shadow-lg shadow-blue-600/20 transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>MULAI LATIHAN</span>
            </button>

            <button
              type="button"
              onClick={onOpenTryOutSetup}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-violet-300 bg-white px-6 py-3 font-display text-sm font-bold tracking-wide text-violet-800 shadow-sm transition-colors duration-150 hover:border-violet-500 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Timer className="h-4 w-4" aria-hidden="true" />
              <span>MULAI TRY OUT</span>
            </button>

            {hasSavedProgress && (
              <button
                type="button"
                onClick={onResumeProgress}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-amber-400 bg-amber-50/90 px-6 py-3 font-display text-sm font-bold tracking-wide text-amber-900 transition-colors duration-150 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>LANJUTKAN PROGRES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {hasSavedProgress && (
            <p className="mt-3 text-xs font-medium text-slate-600">
              Sesi tersimpan:{' '}
              <span className="font-semibold text-slate-900">
                {savedTryOutActive
                  ? 'Try Out sedang berlangsung'
                  : savedMode === 'tryout'
                    ? 'Hasil Try Out tersedia'
                    : 'Mode Latihan'}
              </span>
              {' · '}
              <span className="font-mono tabular-nums font-semibold text-blue-700">
                {savedAnsweredCount}/{totalQuestions}
              </span>{' '}
              soal terjawab.
            </p>
          )}
        </section>

        {/* Right: Clean Futuristic Academic Vector Geometry (non-distracting, pure SVG) */}
        <aside className="relative flex items-center justify-center lg:col-span-5" aria-hidden="true">
          <div className="relative aspect-square w-full max-w-[400px]">
            <svg
              viewBox="0 0 420 420"
              className="h-full w-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ringBlueTeal" x1="40" y1="40" x2="380" y2="380" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#0D9488" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="ringGold" x1="380" y1="40" x2="60" y2="360" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D97706" stopOpacity="0.75" />
                  <stop offset="55%" stopColor="#2563EB" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="prismFill" x1="120" y1="100" x2="300" y2="320" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                  <stop offset="55%" stopColor="#EFF6FF" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F5F3FF" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              {/* Soft outer geometric frame lines */}
              <circle cx="210" cy="210" r="190" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 7" />

              {/* Rotating outer precision arc */}
              <g className="cover-orbit-cw">
                <circle
                  cx="210"
                  cy="210"
                  r="164"
                  stroke="url(#ringBlueTeal)"
                  strokeWidth="1.75"
                  strokeDasharray="190 90 120 80"
                  strokeLinecap="round"
                />
                <circle cx="210" cy="46" r="5" fill="#2563EB" />
                <circle cx="374" cy="210" r="4.5" fill="#0D9488" />
                <circle cx="210" cy="374" r="4.5" fill="#7C3AED" />
              </g>

              {/* Counter-rotating inner precision arc */}
              <g className="cover-orbit-ccw">
                <circle
                  cx="210"
                  cy="210"
                  r="128"
                  stroke="url(#ringGold)"
                  strokeWidth="1.5"
                  strokeDasharray="130 60 95 75"
                  strokeLinecap="round"
                />
                <circle cx="210" cy="82" r="4" fill="#D97706" />
                <circle cx="82" cy="210" r="4" fill="#06B6D4" />
              </g>

              {/* Connected reasoning nodes (abstract logic network) */}
              <line x1="210" y1="112" x2="300" y2="180" stroke="#2563EB" strokeOpacity="0.28" strokeWidth="1.25" />
              <line x1="300" y1="180" x2="266" y2="288" stroke="#0D9488" strokeOpacity="0.3" strokeWidth="1.25" />
              <line x1="266" y1="288" x2="154" y2="288" stroke="#6D28D9" strokeOpacity="0.3" strokeWidth="1.25" />
              <line x1="154" y1="288" x2="120" y2="180" stroke="#D97706" strokeOpacity="0.3" strokeWidth="1.25" />
              <line x1="120" y1="180" x2="210" y2="112" stroke="#2563EB" strokeOpacity="0.28" strokeWidth="1.25" />

              {/* Central academic reasoning hexagon */}
              <g className="cover-float">
                <polygon
                  points="210,120 288,165 288,255 210,300 132,255 132,165"
                  fill="url(#prismFill)"
                  stroke="url(#ringBlueTeal)"
                  strokeWidth="2"
                />
                <polygon
                  points="210,144 267,177 267,243 210,276 153,243 153,177"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
                <text
                  x="210"
                  y="198"
                  textAnchor="middle"
                  fill="#1E3A8A"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="2.4"
                >
                  SNBT
                </text>
                <text
                  x="210"
                  y="232"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="36"
                  fontWeight="800"
                >
                  2027
                </text>
                <line x1="178" y1="246" x2="242" y2="246" stroke="url(#ringGold)" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              {/* Corner coordinate ticks */}
              <path d="M52 72 L52 52 L72 52" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M368 72 L368 52 L348 52" stroke="#0D9488" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M52 348 L52 368 L72 368" stroke="#D97706" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M368 348 L368 368 L348 368" stroke="#6D28D9" strokeOpacity="0.45" strokeWidth="1.5" />
            </svg>
          </div>
        </aside>
      </main>
    </div>
  );
}

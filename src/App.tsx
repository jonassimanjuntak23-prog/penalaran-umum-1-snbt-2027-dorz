import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid2x2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Timer,
  X,
} from 'lucide-react';
import { CoverSlide } from './components/CoverSlide';
import { ExplanationPanel } from './components/ExplanationPanel';
import {
  ConfirmFinishModal,
  ConfirmResetModal,
  TryOutSetupModal,
} from './components/Modals';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';
import { SlideNavigator } from './components/SlideNavigator';
import { StimulusPanel } from './components/StimulusPanel';
import {
  ALL_QUESTIONS,
  QUESTION_SLIDES,
  TOTAL_QUESTIONS,
  TOTAL_SLIDES,
} from './data/slides';
import { useBilingualNarrator } from './hooks/useBilingualNarrator';
import { useFullscreen } from './hooks/useFullscreen';
import { AppView, ChoiceKey, PersistedProgress, StudyMode } from './types/exam';
import { formatCountdown } from './utils/formatters';
import { evaluateExamWithIrt } from './utils/irtScoring';
import {
  buildSlideExplanationSpeechText,
  buildSlideQuestionSpeechText,
} from './utils/speechSegments';
import {
  DEFAULT_TRYOUT_MINUTES,
  clearPersistedProgress,
  createEmptyProgress,
  hasSavedSession,
  loadPersistedProgress,
  savePersistedProgress,
} from './utils/storage';

export default function App() {
  const initialSaved = useMemo(() => loadPersistedProgress(), []);

  const [progress, setProgress] = useState<PersistedProgress>(
    () => initialSaved ?? createEmptyProgress('latihan'),
  );
  const [hasStoredProgress, setHasStoredProgress] = useState<boolean>(() =>
    hasSavedSession(initialSaved),
  );
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'workspace';
      }
    }
    return 'cover';
  });

  const [showExplanation, setShowExplanation] = useState(false);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showTryOutSetup, setShowTryOutSetup] = useState(false);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const narrator = useBilingualNarrator();
  const fullscreen = useFullscreen();
  const autoSubmittedRef = useRef(false);

  const currentSlideIndex = Math.max(0, Math.min(TOTAL_SLIDES - 1, progress.lastSlideIndex));
  const currentSlide = QUESTION_SLIDES[currentSlideIndex];
  const flaggedSet = useMemo(
    () => new Set(progress.flaggedQuestions),
    [progress.flaggedQuestions],
  );
  const answeredCount = useMemo(
    () => Object.keys(progress.answers).length,
    [progress.answers],
  );

  // Persist progress whenever state updates after user interacts
  useEffect(() => {
    if (hasStoredProgress) {
      savePersistedProgress(progress);
    }
  }, [progress, hasStoredProgress]);

  // Stop narrator whenever slide changes or view changes
  useEffect(() => {
    narrator.stop();
    setShowExplanation(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlideIndex, view]);

  const finishTryOut = useCallback(
    (autoSubmitted = false) => {
      if (autoSubmittedRef.current && autoSubmitted) return;
      autoSubmittedRef.current = true;
      narrator.stop();
      setShowConfirmFinish(false);
      setShowExplanation(false);

      setProgress((prev) => {
        const usedSeconds = Math.max(0, prev.tryOutDurationSeconds - prev.tryOutRemainingSeconds);
        const result = evaluateExamWithIrt(ALL_QUESTIONS, prev.answers, 'tryout', usedSeconds);
        return {
          ...prev,
          mode: 'tryout',
          tryOutActive: false,
          tryOutEndsAtMs: null,
          tryOutRemainingSeconds: 0,
          lastTryOutResult: result,
        };
      });
      setHasStoredProgress(true);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [narrator],
  );

  // Wall-clock synced countdown timer for active Try Out (persists across refresh!)
  useEffect(() => {
    if (!progress.tryOutActive || progress.tryOutEndsAtMs === null) return;

    autoSubmittedRef.current = false;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((progress.tryOutEndsAtMs! - Date.now()) / 1000));
      setProgress((prev) => {
        if (!prev.tryOutActive) return prev;
        if (prev.tryOutRemainingSeconds === remaining) return prev;
        return { ...prev, tryOutRemainingSeconds: remaining };
      });
      if (remaining <= 0) {
        finishTryOut(true);
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [progress.tryOutActive, progress.tryOutEndsAtMs, finishTryOut]);

  const goToSlide = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    setProgress((prev) => ({ ...prev, lastSlideIndex: safeIndex }));
    setHasStoredProgress(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard arrow navigation in workspace
  useEffect(() => {
    if (view !== 'workspace' || showNavigator || showTryOutSetup || showConfirmFinish || showConfirmReset) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && currentSlideIndex < TOTAL_SLIDES - 1) {
        goToSlide(currentSlideIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentSlideIndex > 0) {
        goToSlide(currentSlideIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [
    view,
    currentSlideIndex,
    goToSlide,
    showNavigator,
    showTryOutSetup,
    showConfirmFinish,
    showConfirmReset,
  ]);

  const handleStartLatihan = () => {
    setProgress((prev) => ({
      ...prev,
      mode: 'latihan',
      tryOutActive: false,
      tryOutEndsAtMs: null,
      lastSlideIndex: prev.lastSlideIndex,
    }));
    setHasStoredProgress(true);
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryOut = (minutes: number) => {
    const durationSeconds = Math.max(5, Math.min(120, minutes)) * 60;
    const endsAtMs = Date.now() + durationSeconds * 1000;
    autoSubmittedRef.current = false;
    setShowTryOutSetup(false);
    setShowExplanation(false);
    setProgress({
      ...createEmptyProgress('tryout'),
      tryOutActive: true,
      tryOutDurationSeconds: durationSeconds,
      tryOutRemainingSeconds: durationSeconds,
      tryOutEndsAtMs: endsAtMs,
      lastSlideIndex: 0,
    });
    setHasStoredProgress(true);
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeProgress = () => {
    if (progress.tryOutActive) {
      if (progress.tryOutEndsAtMs !== null && progress.tryOutEndsAtMs <= Date.now()) {
        finishTryOut(true);
        return;
      }
      setView('workspace');
    } else if (progress.mode === 'tryout' && progress.lastTryOutResult) {
      setView('results');
    } else {
      setView('workspace');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChoice = (questionId: number, key: ChoiceKey) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: key,
      },
    }));
    setHasStoredProgress(true);
  };

  const handleToggleFlag = (questionId: number) => {
    setProgress((prev) => {
      const exists = prev.flaggedQuestions.includes(questionId);
      const nextFlags = exists
        ? prev.flaggedQuestions.filter((id) => id !== questionId)
        : [...prev.flaggedQuestions, questionId];
      return { ...prev, flaggedQuestions: nextFlags };
    });
    setHasStoredProgress(true);
  };

  const handleConfirmReset = () => {
    narrator.stop();
    clearPersistedProgress();
    setProgress(createEmptyProgress('latihan'));
    setHasStoredProgress(false);
    setShowConfirmReset(false);
    setShowExplanation(false);
    setShowNavigator(false);
    setShowConfirmFinish(false);
    setView('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLatihanScoreSummary = () => {
    narrator.stop();
    const result = evaluateExamWithIrt(ALL_QUESTIONS, progress.answers, 'latihan');
    setProgress((prev) => ({ ...prev, lastTryOutResult: result }));
    setHasStoredProgress(true);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSpeakQuestion = () => {
    narrator.speak(buildSlideQuestionSpeechText(currentSlide), 'question');
  };

  const handleSpeakExplanation = () => {
    if (progress.tryOutActive) return;
    narrator.speak(buildSlideExplanationSpeechText(currentSlide), 'explanation');
  };

  const hasSharedOrImageStimulus = Boolean(currentSlide.stimulus);
  const timerUrgent = progress.tryOutActive && progress.tryOutRemainingSeconds <= 300;
  const activeModeLabel: StudyMode = progress.tryOutActive ? 'tryout' : progress.mode;
  const showAnswerFeedback = !progress.tryOutActive && showExplanation;

  return (
    <>
      {/* Fullscreen Fallback Inline Banner */}
      {fullscreen.fallbackMessage && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-[60] flex max-w-md -translate-x-1/2 items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950 shadow-lg"
        >
          <span>{fullscreen.fallbackMessage}</span>
          <button
            type="button"
            onClick={fullscreen.dismissFallback}
            aria-label="Tutup pemberitahuan layar penuh"
            className="text-amber-700 hover:text-amber-950 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {view === 'cover' && (
        <CoverSlide
          hasSavedProgress={hasStoredProgress}
          savedAnsweredCount={answeredCount}
          totalQuestions={TOTAL_QUESTIONS}
          savedMode={progress.mode}
          savedTryOutActive={progress.tryOutActive}
          isFullscreen={fullscreen.isFullscreen}
          onToggleFullscreen={fullscreen.toggleFullscreen}
          onStartLatihan={handleStartLatihan}
          onOpenTryOutSetup={() => setShowTryOutSetup(true)}
          onResumeProgress={handleResumeProgress}
          onRequestReset={() => setShowConfirmReset(true)}
        />
      )}

      {view === 'results' && progress.lastTryOutResult && (
        <ResultsScreen
          result={progress.lastTryOutResult}
          onReviewExplanations={() => {
            setView('workspace');
            setShowExplanation(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartNewTryOut={() => setShowTryOutSetup(true)}
          onBackToCover={() => setView('cover')}
          onRequestReset={() => setShowConfirmReset(true)}
        />
      )}

      {view === 'workspace' && (
        <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#F5F9FF] via-[#FAFBFD] to-[#F3F7FC]">
          {/* Compact Single-Row Top Bar */}
          <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/92 backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
              {/* Left: Cover button + slide info */}
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    narrator.stop();
                    setView('cover');
                  }}
                  aria-label="Kembali ke cover utama"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Cover</span>
                </button>

                <div className="min-w-0 truncate">
                  <span className="font-display text-xs font-extrabold text-slate-900 sm:text-sm">
                    {activeModeLabel === 'tryout' ? 'Try Out' : 'Latihan'}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    ·
                  </span>
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    {currentSlide.slideNumber}/{TOTAL_SLIDES}
                  </span>
                  <span className="hidden sm:inline text-xs text-slate-500">
                    {' '}
                    ({answeredCount}/{TOTAL_QUESTIONS} terjawab)
                  </span>
                </div>
              </div>

              {/* Right: Timer (if Try Out) + Navigator + Fullscreen + Reset */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {progress.tryOutActive && (
                  <div
                    role="timer"
                    aria-live="off"
                    aria-label={`Sisa waktu try out ${formatCountdown(progress.tryOutRemainingSeconds)}`}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                      timerUrgent
                        ? 'border-rose-400 bg-rose-50 text-rose-800'
                        : 'border-violet-300 bg-violet-50 text-violet-900'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{formatCountdown(progress.tryOutRemainingSeconds)}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowNavigator(true)}
                  aria-label="Buka daftar nomor soal"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Daftar Soal</span>
                </button>

                {progress.tryOutActive ? (
                  <button
                    type="button"
                    onClick={() => setShowConfirmFinish(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 font-display text-xs font-bold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Selesai</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleOpenLatihanScoreSummary}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-teal-300 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden md:inline">Skor IRT</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={fullscreen.toggleFullscreen}
                  aria-label={fullscreen.isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700 shrink-0 cursor-pointer"
                >
                  {fullscreen.isFullscreen ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowConfirmReset(true)}
                  aria-label="Reset progres"
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Thin progress bar across slides */}
            <div className="h-[2.5px] w-full bg-slate-100">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.round((answeredCount / TOTAL_QUESTIONS) * 100)}%`,
                  background: 'linear-gradient(90deg, #2563EB, #0D9488, #7C3AED, #D97706)',
                }}
              />
            </div>
          </header>

          {/* Compact Motivational Header Strip (Unique per slide!) */}
          <div className="border-b border-slate-200/70 bg-white/60">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
              <p className="font-medium text-slate-700">
                {currentSlide.headerMotivation}
              </p>
              <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {currentSlide.label}
              </span>
            </div>
          </div>

          {/* Main Slide Workspace */}
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-7">
            {/* Narrator Bar */}
            <div className="mb-5">
              <NarratorBar
                status={narrator.status}
                activeTarget={narrator.activeTarget}
                rate={narrator.rate}
                isTryOutActive={progress.tryOutActive}
                notice={narrator.notice}
                onSpeakQuestion={handleSpeakQuestion}
                onSpeakExplanation={handleSpeakExplanation}
                onTogglePause={narrator.togglePause}
                onStop={narrator.stop}
                onChangeRate={narrator.setRate}
                onDismissNotice={narrator.dismissNotice}
              />
            </div>

            {/* Responsive 2-column layout when stimulus graphic/shared context exists; centered single column otherwise */}
            {hasSharedOrImageStimulus && currentSlide.stimulus ? (
              <div className="grid items-start gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <StimulusPanel stimulus={currentSlide.stimulus} groupLabel={currentSlide.label} />
                </div>
                <div className="space-y-6 lg:col-span-6">
                  {currentSlide.questions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      selectedChoice={progress.answers[q.id]}
                      isFlagged={flaggedSet.has(q.id)}
                      isTryOutActive={progress.tryOutActive}
                      showAnswerFeedback={showAnswerFeedback}
                      variantIndex={idx}
                      onSelectChoice={handleSelectChoice}
                      onToggleFlag={handleToggleFlag}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-4xl space-y-6">
                {currentSlide.questions.map((q, idx) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    selectedChoice={progress.answers[q.id]}
                    isFlagged={flaggedSet.has(q.id)}
                    isTryOutActive={progress.tryOutActive}
                    showAnswerFeedback={showAnswerFeedback}
                    variantIndex={idx}
                    onSelectChoice={handleSelectChoice}
                    onToggleFlag={handleToggleFlag}
                  />
                ))}
              </div>
            )}

            {/* Buka Pembahasan Action + Slide Navigation Controls */}
            <div className={hasSharedOrImageStimulus ? 'mt-7' : 'mx-auto mt-7 max-w-4xl'}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlideIndex - 1)}
                  disabled={currentSlideIndex === 0}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Slide Sebelumnya</span>
                </button>

                {!progress.tryOutActive ? (
                  <button
                    type="button"
                    onClick={() => setShowExplanation((prev) => !prev)}
                    aria-expanded={showExplanation}
                    className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 font-display text-sm font-bold tracking-wide transition-all cursor-pointer ${
                      showExplanation
                        ? 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                        : 'bg-gradient-to-r from-blue-700 via-teal-600 to-violet-700 text-white shadow-md shadow-blue-600/20 hover:-translate-y-0.5'
                    }`}
                  >
                    <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{showExplanation ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
                  </button>
                ) : (
                  <p className="text-center text-xs font-medium text-slate-500">
                    Pembahasan disembunyikan selama Try Out berlangsung.
                  </p>
                )}

                {currentSlideIndex < TOTAL_SLIDES - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToSlide(currentSlideIndex + 1)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-100 cursor-pointer"
                  >
                    <span>Slide Berikutnya</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : progress.tryOutActive ? (
                  <button
                    type="button"
                    onClick={() => setShowConfirmFinish(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Kumpulkan Try Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleOpenLatihanScoreSummary}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
                  >
                    <Timer className="h-4 w-4" aria-hidden="true" />
                    <span>Lihat Skor IRT</span>
                  </button>
                )}
              </div>

              {/* Expanded Pembahasan Panel */}
              {!progress.tryOutActive && showExplanation && (
                <ExplanationPanel
                  questions={currentSlide.questions}
                  answers={progress.answers}
                  onClose={() => setShowExplanation(false)}
                />
              )}
            </div>
          </main>

          {/* Compact Motivational Footer Strip (Unique per slide!) */}
          <footer className="mt-auto border-t border-slate-200/80 bg-white/80">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 text-center text-xs text-slate-600 sm:flex-row sm:px-6 sm:text-left">
              <p className="font-medium text-slate-700">{currentSlide.footerMotivation}</p>
              <span className="text-slate-400 whitespace-nowrap shrink-0">
                Penalaran Umum Gacor · Mister Jonas
              </span>
            </div>
          </footer>
        </div>
      )}

      {/* Modals */}
      <TryOutSetupModal
        open={showTryOutSetup}
        defaultMinutes={DEFAULT_TRYOUT_MINUTES}
        totalQuestions={TOTAL_QUESTIONS}
        onCancel={() => setShowTryOutSetup(false)}
        onStart={handleStartTryOut}
      />

      <ConfirmFinishModal
        open={showConfirmFinish}
        answeredCount={answeredCount}
        blankCount={TOTAL_QUESTIONS - answeredCount}
        flaggedCount={progress.flaggedQuestions.length}
        totalQuestions={TOTAL_QUESTIONS}
        onCancel={() => setShowConfirmFinish(false)}
        onConfirm={() => finishTryOut(false)}
      />

      <ConfirmResetModal
        open={showConfirmReset}
        onCancel={() => setShowConfirmReset(false)}
        onConfirm={handleConfirmReset}
      />

      <SlideNavigator
        open={showNavigator}
        slides={QUESTION_SLIDES}
        currentSlideIndex={currentSlideIndex}
        answers={progress.answers}
        flaggedQuestions={flaggedSet}
        onSelectSlide={goToSlide}
        onClose={() => setShowNavigator(false)}
      />
    </>
  );
}

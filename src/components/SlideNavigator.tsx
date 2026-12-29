import { Check, Flag, X } from 'lucide-react';
import { ChoiceKey, QuestionSlide } from '../types/exam';

interface SlideNavigatorProps {
  open: boolean;
  slides: QuestionSlide[];
  currentSlideIndex: number;
  answers: Record<number, ChoiceKey>;
  flaggedQuestions: Set<number>;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function SlideNavigator({
  open,
  slides,
  currentSlideIndex,
  answers,
  flaggedQuestions,
  onSelectSlide,
  onClose,
}: SlideNavigatorProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi Daftar Slide Soal"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 sm:items-center sm:p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3.5">
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-950 sm:text-lg">
              Navigasi Slide ({slides.length} Slide · 30 Soal)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Slide 24 mengelompokkan Soal 24 dan 25 dalam satu grafik stimulus bersama.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup navigasi soal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border border-blue-600 bg-blue-600" />
            Aktif
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border border-emerald-500 bg-emerald-100" />
            Terjawab
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border border-amber-500 bg-amber-100" />
            Ditandai
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border border-slate-300 bg-white" />
            Belum dijawab
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {slides.map((slide) => {
            const isCurrent = slide.slideIndex === currentSlideIndex;
            const answeredAll = slide.questions.every((q) => Boolean(answers[q.id]));
            const answeredSome = slide.questions.some((q) => Boolean(answers[q.id]));
            const isFlagged = slide.questions.some((q) => flaggedQuestions.has(q.id));

            let cls = 'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
            if (isCurrent) {
              cls = 'border-blue-600 bg-blue-600 text-white shadow-sm';
            } else if (isFlagged) {
              cls = 'border-amber-400 bg-amber-50 text-amber-950';
            } else if (answeredAll) {
              cls = 'border-emerald-400 bg-emerald-50 text-emerald-950';
            } else if (answeredSome) {
              cls = 'border-teal-300 bg-teal-50 text-teal-900';
            }

            const numLabel =
              slide.questions.length > 1
                ? `${slide.questions[0].number}–${slide.questions[slide.questions.length - 1].number}`
                : `${slide.questions[0].number}`;

            return (
              <button
                key={slide.slideIndex}
                type="button"
                onClick={() => {
                  onSelectSlide(slide.slideIndex);
                  onClose();
                }}
                aria-label={`Buka slide ${slide.slideNumber} (${slide.label})${
                  answeredAll ? ', terjawab' : answeredSome ? ', sebagian terjawab' : ', belum dijawab'
                }${isFlagged ? ', ditandai' : ''}`}
                className={`relative flex min-h-[52px] flex-col items-center justify-center rounded-xl border px-2 py-2 font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${cls}`}
              >
                <span>{numLabel}</span>
                <span className="mt-0.5 flex items-center gap-0.5 text-[10px] font-sans font-medium opacity-85">
                  {answeredAll && <Check className="h-3 w-3" aria-hidden="true" />}
                  {isFlagged && <Flag className="h-3 w-3" aria-hidden="true" />}
                  {!answeredAll && !isFlagged && (slide.questions.length > 1 ? 'Grup' : `S${slide.slideNumber}`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

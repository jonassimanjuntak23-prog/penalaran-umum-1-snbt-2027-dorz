import { AlertTriangle, BookOpenCheck, ChevronUp, Lightbulb, Zap } from 'lucide-react';
import { ChoiceKey, QuestionItem } from '../types/exam';

interface ExplanationPanelProps {
  questions: QuestionItem[];
  answers: Record<number, ChoiceKey>;
  onClose: () => void;
}

function renderBoldLines(text: string) {
  return text.split('\n').map((line, i) => {
    const segments = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {segments.map((seg, j) => {
          if (seg.startsWith('**') && seg.endsWith('**')) {
            return (
              <strong key={j} className="font-semibold text-slate-950">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          return <span key={j}>{seg}</span>;
        })}
      </p>
    );
  });
}

export function ExplanationPanel({ questions, answers, onClose }: ExplanationPanelProps) {
  return (
    <section
      aria-label="Panel Pembahasan Lengkap"
      className="mt-6 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-lg shadow-blue-900/5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-blue-50 via-teal-50/70 to-violet-50/60 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <BookOpenCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h3 className="font-display text-base font-extrabold text-slate-950">
            Pembahasan Lengkap &amp; Cara Cepat
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 font-display text-xs font-bold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
          <span>TUTUP PEMBAHASAN</span>
        </button>
      </div>

      <div className="divide-y divide-slate-200">
        {questions.map((q) => {
          const userChoice = answers[q.id];
          const isCorrect = userChoice === q.correctAnswer;
          const exp = q.explanation;

          return (
            <div key={q.id} className="space-y-5 p-5 sm:p-7">
              {/* Header & Kunci Jawaban */}
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h4 className="font-display text-lg font-extrabold text-slate-950">
                    Soal {q.number}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    Konsep yang diuji: <span className="text-slate-900">{exp.concept}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-display font-bold text-emerald-700">
                    1. Kunci Jawaban: {exp.answerKey}
                  </span>
                  {userChoice ? (
                    <span
                      className={`text-xs font-semibold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      (Jawabanmu: {userChoice} — {isCorrect ? 'Benar' : 'Belum tepat'})
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-500">(Belum dijawab)</span>
                  )}
                </div>
              </div>

              {/* Verification note if PDF item is ambiguous/has duplicate options */}
              {exp.verificationNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/75 p-4 text-sm leading-relaxed text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs font-bold tracking-wide text-amber-900 uppercase">
                      Catatan Verifikasi Soal Asli
                    </p>
                    <p className="mt-1">{exp.verificationNote}</p>
                  </div>
                </div>
              )}

              {/* 2. Konsep Penalaran */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <h5 className="font-display text-sm font-bold text-slate-900">
                  2. Konsep Penalaran yang Diuji
                </h5>
                <p className="mt-1 text-[14.5px] text-slate-700">{exp.concept}</p>
              </div>

              {/* 3. Pembahasan Formal */}
              <div>
                <h5 className="font-display text-sm font-bold text-blue-900">
                  3. Pembahasan Formal
                </h5>
                <div className="mt-2 max-w-[78ch] text-[15px] leading-relaxed text-slate-800">
                  {renderBoldLines(exp.formal)}
                </div>
              </div>

              {/* 4. Cara Cepat */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 sm:p-5">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-teal-900">
                  <Zap className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <h5>4. Cara Cepat</h5>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-800">{exp.fastTrick}</p>
              </div>

              {/* 5. Analisis Pilihan Lain yang Salah */}
              <div>
                <h5 className="font-display text-sm font-bold text-slate-900">
                  5. Evaluasi Setiap Pilihan Jawaban
                </h5>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-1">
                  {(['A', 'B', 'C', 'D', 'E'] as ChoiceKey[]).map((key) => {
                    const isKey = key === exp.answerKey;
                    return (
                      <div
                        key={key}
                        className={`flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed ${
                          isKey
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                            : 'border-slate-200/80 bg-slate-50/50 text-slate-700'
                        }`}
                      >
                        <span
                          className={`mt-0.5 font-mono text-xs font-bold shrink-0 ${
                            isKey ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          {key}.
                        </span>
                        <span>{exp.wrongOptions[key]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 6. Kesimpulan dan Tips Jebakan SNBT */}
              <div className="rounded-xl border border-violet-200/90 bg-violet-50/55 p-4 sm:p-5">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-violet-900">
                  <Lightbulb className="h-4 w-4 text-violet-700" aria-hidden="true" />
                  <h5>6. Kesimpulan &amp; Tips Jebakan SNBT</h5>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-800">
                  {exp.conclusionAndTips}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 font-display text-xs font-bold text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700 cursor-pointer"
        >
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
          <span>TUTUP PEMBAHASAN</span>
        </button>
      </div>
    </section>
  );
}

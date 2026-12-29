import { CheckCircle2, Flag, XCircle } from 'lucide-react';
import { ChoiceKey, QuestionItem } from '../types/exam';

interface QuestionCardProps {
  question: QuestionItem;
  selectedChoice?: ChoiceKey;
  isFlagged: boolean;
  isTryOutActive: boolean;
  showAnswerFeedback: boolean;
  variantIndex?: number;
  onSelectChoice: (questionId: number, key: ChoiceKey) => void;
  onToggleFlag: (questionId: number) => void;
}

export function QuestionCard({
  question,
  selectedChoice,
  isFlagged,
  isTryOutActive,
  showAnswerFeedback,
  variantIndex = 0,
  onSelectChoice,
  onToggleFlag,
}: QuestionCardProps) {
  const beamClass =
    variantIndex % 2 === 1 ? 'beam-question-box beam-question-box-alt' : 'beam-question-box';

  return (
    <article className={beamClass} aria-labelledby={`q-heading-${question.id}`}>
      <div className="beam-question-box-inner">
        <div className="beam-wave-strip" aria-hidden="true" />

        <div className="p-5 sm:p-7">
          {/* Top metadata line (unboxed, zero pills) */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                id={`q-heading-${question.id}`}
                className="font-display text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl"
              >
                Soal {question.number}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {question.topic}
                {question.needsVerification && !isTryOutActive && (
                  <>
                    {' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="font-semibold text-amber-700">Catatan verifikasi di pembahasan</span>
                  </>
                )}
              </p>
            </div>

            {isTryOutActive && (
              <button
                type="button"
                onClick={() => onToggleFlag(question.id)}
                aria-pressed={isFlagged}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 whitespace-nowrap shrink-0 cursor-pointer ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-800'
                }`}
              >
                <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} aria-hidden="true" />
                <span>{isFlagged ? 'Ditandai' : 'Tandai Tinjau'}</span>
              </button>
            )}
          </div>

          {/* Question stem verbatim */}
          <div className="mt-4 whitespace-pre-line text-[15.5px] leading-[1.72] text-slate-900 sm:text-base">
            {question.stem}
            {question.mathHighlight && (
              <span className="ml-2 inline-flex items-baseline gap-1 font-mono text-lg font-semibold text-slate-950">
                <span className="inline-flex flex-col items-center leading-none align-middle">
                  <span className="border-b border-slate-900 px-1 text-sm">1</span>
                  <span className="px-1 text-sm">4</span>
                </span>
                <span>+ 0,64 ?</span>
              </span>
            )}
          </div>

          {/* Verbatim inline table stimulus (e.g., Q2 & Q21) */}
          {question.inlineTable && (
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[400px] border-collapse text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {question.inlineTable.headers.map((header, idx) => (
                      <th
                        key={header}
                        className={`border-b border-slate-200 px-3.5 py-2.5 font-display text-xs font-bold text-slate-800 ${
                          idx > 0 ? 'text-center' : ''
                        }`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {question.inlineTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="bg-white hover:bg-slate-50/70">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`border-r border-slate-100 px-3.5 py-2.5 text-[14px] leading-snug text-slate-800 last:border-r-0 ${
                            cIdx > 0 ? 'text-center font-mono tabular-nums' : ''
                          }`}
                        >
                          {cell.trim() || '\u00A0'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Roman numeral statements list (e.g., Q30) */}
          {question.romanItems && question.romanItems.length > 0 && (
            <ul className="mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 text-[15px] leading-relaxed text-slate-900">
              {question.romanItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {/* Follow-up prompt after inline table or roman items */}
          {question.afterPrompt && (
            <p className="mt-4 text-[15.5px] font-medium leading-relaxed text-slate-900 sm:text-base">
              {question.afterPrompt}
            </p>
          )}

          {/* Answer choices */}
          <fieldset className="mt-6">
            <legend className="sr-only">Pilihan jawaban untuk Soal {question.number}</legend>
            <div className="space-y-2.5">
              {question.choices.map((choice) => {
                const isSelected = selectedChoice === choice.key;
                const isCorrectOption = choice.key === question.correctAnswer;

                let stateClasses =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                let badgeClasses = 'border-slate-300 bg-slate-50 text-slate-700';

                if (showAnswerFeedback && !isTryOutActive) {
                  if (isCorrectOption) {
                    stateClasses = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
                    badgeClasses = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (isSelected && !isCorrectOption) {
                    stateClasses = 'border-rose-400 bg-rose-50/80 text-rose-950';
                    badgeClasses = 'border-rose-600 bg-rose-600 text-white';
                  } else if (isSelected) {
                    stateClasses = 'border-blue-600 bg-blue-50/80 text-blue-950';
                    badgeClasses = 'border-blue-600 bg-blue-600 text-white';
                  }
                } else if (isSelected) {
                  stateClasses = 'border-blue-600 bg-blue-50/80 text-blue-950 ring-1 ring-blue-600/20';
                  badgeClasses = 'border-blue-600 bg-blue-600 text-white';
                }

                return (
                  <button
                    key={choice.key}
                    type="button"
                    onClick={() => onSelectChoice(question.id, choice.key)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[48px] w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer ${stateClasses}`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-display text-xs font-bold ${badgeClasses}`}
                    >
                      {choice.key}
                    </span>
                    <span className="flex-1 text-[15px] leading-relaxed">{choice.text}</span>
                    {showAnswerFeedback && !isTryOutActive && isCorrectOption && (
                      <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Benar</span>
                      </span>
                    )}
                    {showAnswerFeedback && !isTryOutActive && isSelected && !isCorrectOption && (
                      <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Salah</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>
    </article>
  );
}

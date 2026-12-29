import { Pause, Play, Square, Volume2, X } from 'lucide-react';
import { NARRATOR_SPEEDS, NarratorSpeed, NarratorStatus, NarratorTarget } from '../hooks/useBilingualNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  activeTarget: NarratorTarget;
  rate: NarratorSpeed;
  isTryOutActive: boolean;
  notice: string | null;
  onSpeakQuestion: () => void;
  onSpeakExplanation: () => void;
  onTogglePause: () => void;
  onStop: () => void;
  onChangeRate: (rate: NarratorSpeed) => void;
  onDismissNotice: () => void;
}

export function NarratorBar({
  status,
  activeTarget,
  rate,
  isTryOutActive,
  notice,
  onSpeakQuestion,
  onSpeakExplanation,
  onTogglePause,
  onStop,
  onChangeRate,
  onDismissNotice,
}: NarratorBarProps) {
  const isPlaying = status !== 'idle';

  return (
    <div
      className="rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xs"
      role="region"
      aria-label="Kontrol Narator Otomatis Bilingual"
    >
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex w-full items-center gap-1.5 pb-0.5 font-display text-xs font-bold text-slate-700 sm:w-auto sm:pb-0 sm:pr-1 whitespace-nowrap">
            <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>Narator Bilingual</span>
          </span>

          <button
            type="button"
            onClick={onSpeakQuestion}
            className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap sm:flex-none shrink-0 cursor-pointer ${
              activeTarget === 'question' && isPlaying
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-blue-200 bg-blue-50/70 text-blue-800 hover:bg-blue-100'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DENGARKAN SOAL</span>
          </button>

          {!isTryOutActive && (
            <button
              type="button"
              onClick={onSpeakExplanation}
              className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 whitespace-nowrap sm:flex-none shrink-0 cursor-pointer ${
                activeTarget === 'explanation' && isPlaying
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : 'border-teal-200 bg-teal-50/70 text-teal-800 hover:bg-teal-100'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DENGARKAN PEMBAHASAN</span>
            </button>
          )}

          {isPlaying && (
            <>
              <button
                type="button"
                onClick={onTogglePause}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {status === 'paused' ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>LANJUTKAN</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PAUSE</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onStop}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>STOP</span>
              </button>
            </>
          )}
        </div>

        {/* Speed segmented selector */}
        <div className="flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 shrink-0" role="group" aria-label="Kecepatan baca narator">
          {NARRATOR_SPEEDS.map((spd) => {
            const label = spd.toString().replace('.', ',') + 'x';
            const active = rate === spd;
            return (
              <button
                key={spd}
                type="button"
                onClick={() => onChangeRate(spd)}
                aria-pressed={active}
                className={`min-h-[30px] rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                  active
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {notice && (
        <div className="mt-2.5 flex items-start justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/75 px-3 py-2 text-xs text-amber-900">
          <span>{notice}</span>
          <button
            type="button"
            onClick={onDismissNotice}
            aria-label="Tutup pemberitahuan narator"
            className="text-amber-700 hover:text-amber-950 shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

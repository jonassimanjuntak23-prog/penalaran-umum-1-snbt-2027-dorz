import { useState } from 'react';
import { AlertTriangle, Clock, RotateCcw, Send, X } from 'lucide-react';

interface TryOutSetupModalProps {
  open: boolean;
  defaultMinutes: number;
  totalQuestions: number;
  onCancel: () => void;
  onStart: (minutes: number) => void;
}

const PRESET_MINUTES = [15, 20, 30, 45, 60];

export function TryOutSetupModal({
  open,
  defaultMinutes,
  totalQuestions,
  onCancel,
  onStart,
}: TryOutSetupModalProps) {
  const [minutes, setMinutes] = useState<number>(defaultMinutes);

  if (!open) return null;

  const safeMinutes = Math.max(5, Math.min(120, Math.round(Number.isFinite(minutes) ? minutes : 30)));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tryout-setup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-violet-700" aria-hidden="true" />
            <h2 id="tryout-setup-title" className="font-display text-lg font-extrabold text-slate-950">
              Atur Durasi Try Out
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup pengaturan try out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Seluruh <span className="font-semibold text-slate-900">{totalQuestions} soal</span> asli PDF
          akan dikerjakan dengan hitung mundur. Standar durasi pada PDF adalah{' '}
          <span className="font-semibold text-slate-900">30 menit</span>. Pembahasan disembunyikan
          selama ujian berlangsung.
        </p>

        <div className="mt-5">
          <span className="block text-xs font-semibold text-slate-700">Pilih cepat durasi:</span>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {PRESET_MINUTES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMinutes(preset)}
                aria-pressed={safeMinutes === preset}
                className={`min-h-[40px] rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                  safeMinutes === preset
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300'
                }`}
              >
                {preset}m
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="custom-minutes" className="block text-xs font-semibold text-slate-700">
            Atau masukkan durasi kustom (5–120 menit):
          </label>
          <input
            id="custom-minutes"
            type="number"
            min={5}
            max={120}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20"
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => onStart(safeMinutes)}
            className="min-h-[42px] rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-5 py-2 font-display text-sm font-bold text-white shadow-md shadow-violet-600/20 transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            Mulai ({safeMinutes} Menit)
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConfirmFinishModalProps {
  open: boolean;
  answeredCount: number;
  blankCount: number;
  flaggedCount: number;
  totalQuestions: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmFinishModal({
  open,
  answeredCount,
  blankCount,
  flaggedCount,
  totalQuestions,
  onCancel,
  onConfirm,
}: ConfirmFinishModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="finish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <Send className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2 id="finish-modal-title" className="font-display text-lg font-extrabold text-slate-950">
            Akhiri Try Out?
          </h2>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Pastikan seluruh jawabanmu sudah diperiksa. Setelah dikumpulkan, waktu berhenti dan skor
          estimasi IRT 200–800 beserta seluruh pembahasan akan langsung terbuka.
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
          <div>
            <dt className="text-[11px] font-medium text-slate-500">Terjawab</dt>
            <dd className="mt-0.5 font-mono text-lg font-bold text-blue-700 tabular-nums">
              {answeredCount}/{totalQuestions}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-slate-500">Kosong</dt>
            <dd className="mt-0.5 font-mono text-lg font-bold text-rose-700 tabular-nums">
              {blankCount}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium text-slate-500">Ditandai</dt>
            <dd className="mt-0.5 font-mono text-lg font-bold text-amber-700 tabular-nums">
              {flaggedCount}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Kembali ke Soal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[42px] rounded-xl bg-blue-700 px-5 py-2 font-display text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
          >
            Ya, Kumpulkan
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConfirmResetModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmResetModal({ open, onCancel, onConfirm }: ConfirmResetModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-5 w-5 text-rose-600" aria-hidden="true" />
          <h2 id="reset-modal-title" className="font-display text-lg font-extrabold text-slate-950">
            Konfirmasi Reset Progres
          </h2>
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-slate-800">
          Apakah Anda yakin ingin menghapus seluruh progres dan mengulang dari awal?
        </p>

        <p className="mt-2 text-xs text-slate-500">
          Bank soal dan seluruh gambar stimulus asli PDF tetap aman dan tidak akan terhapus.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-rose-600 px-5 py-2 font-display text-sm font-bold text-white hover:bg-rose-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Ya, Reset Progres</span>
          </button>
        </div>
      </div>
    </div>
  );
}

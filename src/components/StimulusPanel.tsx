import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { StimulusBlock } from '../types/exam';

interface StimulusPanelProps {
  stimulus: StimulusBlock;
  groupLabel: string;
}

export function StimulusPanel({ stimulus, groupLabel }: StimulusPanelProps) {
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <>
      <section className="stimulus-frame lg:sticky lg:top-[84px]" aria-label={`Stimulus ${groupLabel}`}>
        <div className="stimulus-frame-inner p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-teal-700">
                Stimulus Asli PDF · {groupLabel}
              </p>
              {stimulus.title && (
                <h2 className="font-display mt-1 text-base font-bold text-slate-900 sm:text-lg">
                  {stimulus.title}
                </h2>
              )}
            </div>
            {stimulus.image && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Perbesar gambar stimulus"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Perbesar</span>
              </button>
            )}
          </div>

          {stimulus.text && (
            <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-slate-800">
              {stimulus.text}
            </p>
          )}

          {stimulus.image && (
            <figure className="mt-4">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Klik untuk memperbesar grafik atau diagram asli"
                className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-left transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-zoom-in"
              >
                <img
                  src={stimulus.image.src}
                  alt={stimulus.image.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto h-auto w-full object-contain"
                />
              </button>
              {stimulus.image.caption && (
                <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
                  {stimulus.image.caption}
                </figcaption>
              )}
            </figure>
          )}

          {stimulus.table && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[360px] border-collapse text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {stimulus.table.headers.map((head) => (
                      <th
                        key={head}
                        className="border-b border-slate-200 px-3 py-2.5 font-display text-xs font-bold text-slate-800"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stimulus.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="bg-white">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2.5 text-slate-800 tabular-nums">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox zoom modal for high-res PDF stimuli */}
      {zoomOpen && stimulus.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan diperbesar stimulus PDF"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                {stimulus.title ?? `Stimulus ${groupLabel}`}
              </h3>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup tampilan diperbesar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={stimulus.image.src}
              alt={stimulus.image.alt}
              referrerPolicy="no-referrer"
              className="mx-auto h-auto w-full rounded-lg border border-slate-200 object-contain"
            />
            {stimulus.image.caption && (
              <p className="mt-3 text-center text-xs text-slate-500">{stimulus.image.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

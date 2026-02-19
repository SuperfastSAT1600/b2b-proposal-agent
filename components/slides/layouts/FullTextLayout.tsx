'use client';

import { Slide } from '@/types/slide';

export default function FullTextLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Subtle corner decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[var(--slide-accent)]/[0.04] to-transparent" />

      {/* Left accent bar — thicker */}
      <div className="absolute left-0 top-4 bottom-4 w-[5px] rounded-r-full bg-gradient-to-b from-[var(--slide-accent)] via-[var(--slide-accent)]/60 to-transparent" />

      {/* Header */}
      <div className="pl-3 mb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[9px] font-bold text-[var(--slide-accent)] tracking-wider uppercase">
            {String(slide.index + 1).padStart(2, '0')}
          </span>
          <div className="h-[1px] w-6 bg-[var(--slide-accent)]/30" />
        </div>
        <h2 className="text-lg font-bold tracking-tight leading-tight">{slide.title}</h2>
        {slide.subtitle && (
          <p className="text-[10px] text-gray-400 mt-0.5">{slide.subtitle}</p>
        )}
      </div>

      {/* Key message highlight — stronger opacity */}
      <div className="pl-3 mb-4">
        <div className="px-3 py-2 bg-[var(--slide-accent)]/[0.08] border-l-2 border-[var(--slide-accent)] rounded-r-lg">
          <p className="text-[11px] text-[var(--slide-accent)] font-semibold leading-relaxed">{slide.keyMessage}</p>
        </div>
      </div>

      {/* Body content with numbered items */}
      <div className="flex-1 pl-3 space-y-1.5">
        {slide.bodyContent.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5 group">
            <div className="w-5 h-5 rounded-md bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
              <span className="text-[9px] font-bold text-[var(--slide-accent)]">{i + 1}</span>
            </div>
            <span className="text-[11px] text-gray-600 leading-relaxed pt-0.5">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { Slide } from '@/types/slide';
import { Check, X, ArrowRight } from 'lucide-react';

export default function ComparisonLayout({ slide }: { slide: Slide }) {
  const midpoint = Math.ceil(slide.bodyContent.length / 2);
  const leftCol = slide.bodyContent.slice(0, midpoint);
  const rightCol = slide.bodyContent.slice(midpoint);

  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Subtle background */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-green-50/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-red-50/40 to-transparent" />

      {/* Header */}
      <div className="text-center mb-3 relative z-10">
        <span className="text-[8px] font-bold text-[var(--slide-accent)] tracking-wider uppercase">
          {String(slide.index + 1).padStart(2, '0')}
        </span>
        <h2 className="text-base font-bold tracking-tight">{slide.title}</h2>
        <p className="text-[10px] text-[var(--slide-accent)] font-semibold mt-0.5">{slide.keyMessage}</p>
      </div>

      {/* Comparison Columns with stronger shadows */}
      <div className="flex-1 flex gap-2 relative z-10">
        {/* Before / Problem column */}
        <div className="flex-1 rounded-xl bg-white p-3 border border-red-100/80 shadow-md shadow-red-50/80">
          <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-red-50">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center shadow-sm shadow-red-200">
              <X className="w-3 h-3 text-white" />
            </div>
            <span className="text-[10px] font-bold text-red-600">현재 문제</span>
          </div>
          <div className="space-y-1.5">
            {leftCol.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <div className="w-1 h-1 rounded-full bg-red-300 mt-1.5 flex-shrink-0" />
                <p className="text-[10px] text-gray-600 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center arrow — primary color */}
        <div className="flex items-center justify-center px-0.5">
          <div className="w-6 h-6 rounded-full bg-[var(--slide-accent)] flex items-center justify-center shadow-md shadow-[var(--slide-accent)]/30">
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        {/* After / Solution column */}
        <div className="flex-1 rounded-xl bg-white p-3 border border-green-100/80 shadow-md shadow-green-50/80">
          <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-green-50">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center shadow-sm shadow-emerald-200">
              <Check className="w-3 h-3 text-white" />
            </div>
            <span className="text-[10px] font-bold text-emerald-600">도입 효과</span>
          </div>
          <div className="space-y-1.5">
            {rightCol.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <div className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                <p className="text-[10px] text-gray-600 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

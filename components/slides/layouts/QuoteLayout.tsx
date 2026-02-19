'use client';

import { Slide } from '@/types/slide';
import { Quote } from 'lucide-react';

export default function QuoteLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden relative flex flex-col items-center justify-center text-center p-8">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)] z-20" />

      {/* Background layers — navy tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--slide-accent)]/[0.06] via-white to-[var(--slide-accent-light)]/[0.04]" />

      {/* Decorative corner shapes — stronger opacity */}
      <div className="absolute top-0 left-0 w-28 h-28">
        <div className="absolute top-0 left-0 w-full h-full bg-[var(--slide-accent)]/[0.08] rounded-br-[60px]" />
        <div className="absolute top-2 left-2 w-12 h-12 border-t-2 border-l-2 border-[var(--slide-accent)]/20 rounded-tl-lg" />
      </div>
      <div className="absolute bottom-0 right-0 w-20 h-20">
        <div className="absolute bottom-0 right-0 w-full h-full bg-[var(--slide-accent)]/[0.08] rounded-tl-[40px]" />
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[var(--slide-accent)]/20 rounded-br-lg" />
      </div>

      {/* Large decorative quote marks — stronger */}
      <div className="absolute top-10 left-6 text-[60px] leading-none font-serif text-[var(--slide-accent)]/[0.12] select-none">
        &ldquo;
      </div>
      <div className="absolute bottom-6 right-6 text-[60px] leading-none font-serif text-[var(--slide-accent)]/[0.12] select-none">
        &rdquo;
      </div>

      <div className="relative z-10 max-w-[85%] space-y-4">
        {/* Quote icon */}
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--slide-accent)] to-[var(--slide-accent-light)] flex items-center justify-center mx-auto shadow-lg shadow-[var(--slide-accent)]/20">
          <Quote className="w-5 h-5 text-white" />
        </div>

        <h2 className="text-lg font-bold text-gray-800 leading-relaxed italic font-serif">
          &ldquo;{slide.title}&rdquo;
        </h2>

        <p className="text-xs text-[var(--slide-accent)] font-semibold">{slide.keyMessage}</p>

        {slide.subtitle && (
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gray-300" />
            <p className="text-[11px] text-gray-500 font-semibold tracking-wide">{slide.subtitle}</p>
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gray-300" />
          </div>
        )}
      </div>

      <div className="absolute bottom-3 right-4">
        <span className="text-[9px] text-gray-300 font-mono">{String(slide.index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

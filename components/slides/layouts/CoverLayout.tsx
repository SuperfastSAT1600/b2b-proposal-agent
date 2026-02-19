'use client';

import { Slide } from '@/types/slide';
import { Presentation, ChevronRight } from 'lucide-react';

export default function CoverLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden relative">
      {/* Base gradient — navy */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A4A] via-[#243660] to-[#2D4B8E]" />

      {/* Geometric accent shape — more visible */}
      <div className="absolute top-0 right-0 w-[55%] h-full">
        <div className="absolute inset-0 bg-gradient-to-l from-white/[0.15] to-transparent" />
        <div className="absolute top-0 left-0 w-full h-full border-l border-white/[0.10]"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }} />
      </div>

      {/* Dot grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Accent line — thicker */}
      <div className="absolute left-0 top-[25%] bottom-[25%] w-[5px] bg-gradient-to-b from-transparent via-[var(--slide-accent-light)] to-transparent" />

      {/* Floating circles */}
      <div className="absolute top-8 right-10 w-20 h-20 border border-white/[0.08] rounded-full" />
      <div className="absolute top-12 right-14 w-10 h-10 border border-white/[0.06] rounded-full" />
      <div className="absolute bottom-6 left-8 w-12 h-12 bg-white/[0.04] rounded-full" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 py-6">
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
            <Presentation className="w-3 h-3 text-[var(--slide-accent-light)]" />
            <span className="text-[8px] text-[var(--slide-accent-light)] font-medium tracking-wider uppercase">Proposal</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>

        <h2 className="!text-white text-2xl sm:text-3xl font-extrabold leading-[1.3] tracking-tight mb-2">
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p className="text-sm text-[var(--slide-accent-light)]/80 font-light mb-5 leading-relaxed">{slide.subtitle}</p>
        )}

        {slide.keyMessage && (
          <div className="mt-auto pt-4 border-t border-white/[0.12]">
            <div className="flex items-start gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-[var(--slide-accent-light)] mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-white/50 leading-relaxed">{slide.keyMessage}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

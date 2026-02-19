'use client';

import { Slide } from '@/types/slide';
import { ArrowRight } from 'lucide-react';

export default function CTALayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden flex flex-col items-center justify-center p-8 text-center relative">
      {/* Multi-layer gradient — navy */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A4A] via-[#1F3355] to-[#243660]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,75,142,0.4),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(74,144,217,0.2),transparent_60%)]" />

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Glowing orbs — more visible */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[var(--slide-accent)]/20 rounded-full blur-2xl" />
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-[var(--slide-accent-light)]/15 rounded-full blur-xl" />

      {/* Decorative rings */}
      <div className="absolute top-6 left-6 w-16 h-16 border border-white/[0.06] rounded-full" />
      <div className="absolute bottom-6 right-6 w-20 h-20 border border-white/[0.06] rounded-full" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border border-white/[0.08] rounded-full" />

      {/* Content — no sparkle emoji */}
      <div className="relative z-10 space-y-4 max-w-[85%]">
        <h2 className="!text-white text-xl font-extrabold leading-snug tracking-tight">{slide.title}</h2>
        <p className="text-sm text-[var(--slide-accent-light)]/80 font-medium leading-relaxed">{slide.keyMessage}</p>

        {slide.bodyContent.length > 0 && (
          <div className="space-y-1 pt-1">
            {slide.bodyContent.map((item, i) => (
              <p key={i} className="text-xs text-white/40">{item}</p>
            ))}
          </div>
        )}

        <div className="pt-2">
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-[var(--slide-primary-dark)] rounded-full text-xs font-bold shadow-lg shadow-black/40 hover:shadow-xl transition-shadow">
            {slide.subtitle || '지금 시작하기'}
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

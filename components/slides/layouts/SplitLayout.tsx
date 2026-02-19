'use client';

import { Slide } from '@/types/slide';
import VisualPlaceholder from './VisualPlaceholder';

export default function SplitLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden flex">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)] z-20" />

      {/* Left: Text */}
      <div className="w-[52%] p-5 flex flex-col justify-center relative">
        <div className="absolute left-0 top-4 bottom-4 w-[5px] rounded-r-full bg-gradient-to-b from-[var(--slide-accent)] via-[var(--slide-accent)]/60 to-transparent" />
        <div className="pl-2">
          <span className="text-[8px] font-bold text-[var(--slide-accent)]/60 tracking-wider uppercase">
            {String(slide.index + 1).padStart(2, '0')}
          </span>
          <h2 className="text-base font-bold mb-1 tracking-tight leading-tight">{slide.title}</h2>
          <p className="text-[10px] text-[var(--slide-accent)] font-semibold mb-3 leading-relaxed">{slide.keyMessage}</p>
          <div className="space-y-1.5">
            {slide.bodyContent.slice(0, 4).map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full bg-[var(--slide-accent)] mt-1.5 flex-shrink-0" />
                <span className="text-[10px] text-gray-600 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="w-[48%] bg-gradient-to-br from-gray-50 via-[var(--slide-accent)]/[0.03] to-[var(--slide-accent-light)]/[0.05] flex items-center justify-center border-l border-gray-100 relative">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, var(--slide-accent) 1px, transparent 1px)`,
            backgroundSize: '12px 12px',
          }}
        />
        <div className="relative z-10">
          <VisualPlaceholder slide={slide} />
        </div>
      </div>
    </div>
  );
}

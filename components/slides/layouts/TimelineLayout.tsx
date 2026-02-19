'use client';

import { Slide } from '@/types/slide';
import { Clock } from 'lucide-react';

// 3-color navy palette (matching PPT NODE_COLORS)
const STEP_COLORS = [
  { bg: 'from-[#2D4B8E] to-[#1F3668]', ring: 'ring-[#E8EFF8]', label: 'text-[#2D4B8E]', labelBg: 'bg-[#E8EFF8]', border: 'border-[#B8CEE8]' },
  { bg: 'from-[#4A90D9] to-[#3A7BC0]', ring: 'ring-[#EBF4FB]', label: 'text-[#4A90D9]', labelBg: 'bg-[#EBF4FB]', border: 'border-[#B8D8F0]' },
  { bg: 'from-[#E8833A] to-[#D0702E]', ring: 'ring-[#FDF0E6]', label: 'text-[#E8833A]', labelBg: 'bg-[#FDF0E6]', border: 'border-[#F0C9A0]' },
];

export default function TimelineLayout({ slide }: { slide: Slide }) {
  const items = slide.bodyContent.slice(0, 6);

  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50/80 to-transparent" />

      <div className="relative z-10 flex items-center gap-2 mb-1">
        <div className="w-5 h-5 rounded-md bg-[var(--slide-accent)]/10 flex items-center justify-center">
          <Clock className="w-3 h-3 text-[var(--slide-accent)]" />
        </div>
        <h2 className="text-base font-bold tracking-tight">{slide.title}</h2>
      </div>
      <p className="relative z-10 text-[10px] text-[var(--slide-accent)] font-semibold mb-4">{slide.keyMessage}</p>

      <div className="flex-1 flex items-center relative z-10">
        <div className="w-full flex items-start justify-between relative px-1">
          {/* Connector line — navy gradient */}
          <div className="absolute top-[13px] left-4 right-4 h-[2px] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[var(--slide-accent)] via-[var(--slide-accent-light)] to-[var(--slide-accent-warm)]" />
          </div>

          {items.map((item, i) => {
            const color = STEP_COLORS[i % STEP_COLORS.length];
            return (
              <div key={i} className="relative flex flex-col items-center text-center flex-1 px-0.5">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${color.bg} ring-3 ${color.ring} text-white text-[9px] flex items-center justify-center font-bold relative z-10 shadow-md`}>
                  {i + 1}
                </div>
                <div className={`mt-2 px-1.5 py-1 rounded-md ${color.labelBg} border ${color.border} shadow-sm max-w-[90%]`}>
                  <p className={`text-[7px] ${color.label} font-semibold leading-tight text-center`}>
                    {item.length > 20 ? item.slice(0, 20) + '...' : item}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mt-2 flex justify-end">
        <span className="text-[9px] text-gray-300 font-mono">{String(slide.index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

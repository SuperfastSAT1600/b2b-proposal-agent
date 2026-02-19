'use client';

import { Slide } from '@/types/slide';
import {
  Lightbulb, Target, Zap, Shield, TrendingUp, RefreshCw, Globe, Sparkles,
} from 'lucide-react';

const GRID_ICONS = [Lightbulb, Target, Zap, Shield, TrendingUp, RefreshCw, Globe, Sparkles];

// 3-color navy palette (matching PPT GRID_COLORS)
const GRID_COLORS = [
  { bg: 'bg-[#E8EFF8]', iconBg: 'from-[#2D4B8E] to-[#1F3668]', border: 'border-[#B8CEE8]', text: 'text-[#2D4B8E]' },
  { bg: 'bg-[#EBF4FB]', iconBg: 'from-[#4A90D9] to-[#3A7BC0]', border: 'border-[#B8D8F0]', text: 'text-[#4A90D9]' },
  { bg: 'bg-[#FDF0E6]', iconBg: 'from-[#E8833A] to-[#D0702E]', border: 'border-[#F0C9A0]', text: 'text-[#E8833A]' },
];

export default function IconGridLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[var(--slide-accent)]/[0.04] to-transparent" />

      <div className="relative z-10">
        <span className="text-[8px] font-bold text-[var(--slide-accent)]/60 tracking-wider uppercase">
          {String(slide.index + 1).padStart(2, '0')}
        </span>
        <h2 className="text-base font-bold tracking-tight">{slide.title}</h2>
        <p className="text-[10px] text-[var(--slide-accent)] font-semibold mb-3">{slide.keyMessage}</p>
      </div>

      <div className="flex-1 relative z-10 grid grid-cols-2 gap-2">
        {slide.bodyContent.map((item, i) => {
          const Icon = GRID_ICONS[i % GRID_ICONS.length];
          const color = GRID_COLORS[i % GRID_COLORS.length];
          return (
            <div
              key={i}
              className={`rounded-xl bg-white border ${color.border} p-2.5 flex items-start gap-2 shadow-sm`}
            >
              <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${color.iconBg} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="text-[10px] text-gray-700 leading-tight font-medium pt-0.5">{item}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

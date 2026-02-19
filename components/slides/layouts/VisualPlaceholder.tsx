'use client';

import { Slide } from '@/types/slide';
import {
  ImageIcon, Layers,
  ArrowRight, TrendingUp, Activity,
} from 'lucide-react';

const MINI_BAR_HEIGHTS = [75, 55, 90, 40, 65];

export default function VisualPlaceholder({ slide }: { slide: Slide }) {
  if (!slide.visual) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 text-gray-300">
        <div className="w-14 h-14 rounded-2xl bg-white/60 border border-gray-100 flex items-center justify-center shadow-sm">
          <ImageIcon className="w-7 h-7 text-gray-300" />
        </div>
        <span className="text-[8px] text-gray-300">비주얼 영역</span>
      </div>
    );
  }

  // Render actual generated image
  if (slide.visual.type === 'image' && slide.visual.imageUrl) {
    return (
      <div className="w-full h-full flex items-center justify-center p-2 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.visual.imageUrl}
          alt={slide.visual.description}
          className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  // Image type without generated image
  if (slide.visual.type === 'image') {
    return (
      <div className="flex flex-col items-center justify-center gap-2 text-gray-300">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--slide-accent)]/15 to-[var(--slide-accent-light)]/30 flex items-center justify-center shadow-sm border border-[var(--slide-accent)]/20">
          <ImageIcon className="w-7 h-7 text-[var(--slide-accent)]/50" />
        </div>
        <p className="text-[8px] text-gray-400 text-center leading-tight max-w-[90%]">{slide.visual.description}</p>
        <span className="px-2 py-0.5 bg-[var(--slide-accent)]/10 text-[var(--slide-accent)] text-[7px] rounded-full font-medium border border-[var(--slide-accent)]/20">
          이미지 생성 필요
        </span>
      </div>
    );
  }

  const chartType = slide.visual.chartType?.toLowerCase() || '';
  const diagramType = slide.visual.diagramType?.toLowerCase() || '';
  const isChartVisual = slide.visual.type === 'chart' || chartType !== '';
  const isDiagramVisual = slide.visual.type === 'diagram' || diagramType !== '';

  // Mini bar chart
  if (chartType.includes('bar') || (isChartVisual && !chartType.includes('line') && !chartType.includes('pie') && !chartType.includes('donut'))) {
    return (
      <div className="flex flex-col items-center gap-2 w-full px-3">
        <div className="flex items-end gap-1.5 h-16">
          {MINI_BAR_HEIGHTS.map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div
                className="w-5 rounded-t-sm"
                style={{
                  height: `${h * 0.6}px`,
                  background: `linear-gradient(to top, ${i === 2 ? '#2D4B8E' : '#A8CCE8'}, ${i === 2 ? '#4A90D9' : '#D1E4F2'})`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="w-full h-[1px] bg-gray-200" />
        <p className="text-[8px] text-gray-400 text-center">{slide.visual.description}</p>
      </div>
    );
  }

  // Mini line chart
  if (chartType.includes('line')) {
    return (
      <div className="flex flex-col items-center gap-2 w-full px-3">
        <svg viewBox="0 0 100 40" className="w-full h-12">
          <polyline
            points="5,30 25,22 45,28 65,12 85,8 95,15"
            fill="none"
            stroke="#2D4B8E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polyline
            points="5,30 25,22 45,28 65,12 85,8 95,15"
            fill={`url(#lineGrad-${slide.id})`}
            stroke="none"
          />
          <defs>
            <linearGradient id={`lineGrad-${slide.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2D4B8E" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2D4B8E" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[{ x: 65, y: 12 }, { x: 85, y: 8 }].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#2D4B8E" />
          ))}
        </svg>
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-green-500" />
          <span className="text-[8px] text-green-600 font-medium">상승 추세</span>
        </div>
      </div>
    );
  }

  // Mini pie/donut chart
  if (chartType.includes('pie') || chartType.includes('donut')) {
    return (
      <div className="flex flex-col items-center gap-2">
        <svg viewBox="0 0 50 50" className="w-16 h-16">
          <circle cx="25" cy="25" r="20" fill="none" stroke="#D1E4F2" strokeWidth="8" />
          <circle
            cx="25" cy="25" r="20" fill="none"
            stroke="#2D4B8E" strokeWidth="8"
            strokeDasharray="75 125"
            strokeDashoffset="0"
            transform="rotate(-90 25 25)"
          />
          <circle
            cx="25" cy="25" r="20" fill="none"
            stroke="#E8833A" strokeWidth="8"
            strokeDasharray="35 165"
            strokeDashoffset="-75"
            transform="rotate(-90 25 25)"
          />
          <text x="25" y="27" textAnchor="middle" className="text-[9px] font-bold fill-[#2D4B8E]">60%</text>
        </svg>
        <p className="text-[8px] text-gray-400 text-center">{slide.visual.description}</p>
      </div>
    );
  }

  // Diagram: hub/radial
  if (isDiagramVisual && (diagramType.includes('hub') || diagramType.includes('radial'))) {
    return (
      <div className="flex flex-col items-center gap-2 px-2">
        <div className="relative w-full flex items-center justify-center" style={{ height: '80px' }}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2D4B8E] to-[#4A90D9] flex items-center justify-center shadow-md z-10 border-2 border-white">
            <Activity className="w-4 h-4 text-white" />
          </div>
          {[0, 1, 2, 3].map((i) => {
            const angle = (i * 360) / 4 - 90;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * 40;
            const y = Math.sin(rad) * 30;
            const colors = ['bg-[#E8EFF8] border-[#B8CEE8]', 'bg-[#EBF4FB] border-[#B8D8F0]', 'bg-[#FDF0E6] border-[#F0C9A0]', 'bg-[#E8EFF8] border-[#B8CEE8]'];
            return (
              <div key={i} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                <div className={`px-1.5 py-0.5 rounded text-[6px] font-medium ${colors[i]} border shadow-sm`}>
                  {i + 1}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[8px] text-gray-400 text-center leading-tight">{slide.visual.description}</p>
      </div>
    );
  }

  // Diagram: layered/stack
  if (isDiagramVisual && (diagramType.includes('layer') || diagramType.includes('stack'))) {
    const layerColors = ['from-[#2D4B8E] to-[#1F3668]', 'from-[#4A90D9] to-[#3A7BC0]', 'from-[#E8833A] to-[#D0702E]'];
    return (
      <div className="flex flex-col items-center gap-1.5 px-3 w-full">
        {layerColors.map((color, i) => (
          <div key={i} className={`h-5 rounded-md bg-gradient-to-r ${color} flex items-center justify-center shadow-sm`}
            style={{ width: `${90 - i * 15}%` }}>
            <span className="text-[7px] text-white font-medium">{i + 1}단계</span>
          </div>
        ))}
        <p className="text-[8px] text-gray-400 text-center leading-tight mt-1">{slide.visual.description}</p>
      </div>
    );
  }

  // Diagram: flow (default)
  if (isDiagramVisual) {
    return (
      <div className="flex flex-col items-center gap-2 px-2">
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => {
            const colors = ['from-[#E8EFF8] to-[#D1E4F2] border-[#B8CEE8]', 'from-[#EBF4FB] to-[#D1E4F2] border-[#B8D8F0]', 'from-[#FDF0E6] to-[#F0C9A0] border-[#F0C9A0]'];
            const iconColors = ['text-[#2D4B8E]', 'text-[#4A90D9]', 'text-[#E8833A]'];
            return (
              <div key={i} className="flex items-center gap-1">
                <div className={`w-10 h-8 rounded-md bg-gradient-to-br ${colors[i]} border flex items-center justify-center`}>
                  <Activity className={`w-3.5 h-3.5 ${iconColors[i]}`} />
                </div>
                {i < 2 && <ArrowRight className="w-3 h-3 text-[var(--slide-accent-light)]" />}
              </div>
            );
          })}
        </div>
        <p className="text-[8px] text-gray-400 text-center leading-tight">{slide.visual.description}</p>
      </div>
    );
  }

  // Default placeholder
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--slide-accent)]/15 to-[var(--slide-accent-light)]/30 flex items-center justify-center shadow-sm border border-[var(--slide-accent)]/20">
        <Layers className="w-7 h-7 text-[var(--slide-accent)]" />
      </div>
      <p className="text-[8px] text-gray-400 text-center leading-tight max-w-[90%]">{slide.visual.description}</p>
    </div>
  );
}

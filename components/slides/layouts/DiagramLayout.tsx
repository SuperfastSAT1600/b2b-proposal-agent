'use client';

import { Slide } from '@/types/slide';
import { ArrowDown, ArrowRight, Layers, GitBranch, Network } from 'lucide-react';

// 3-color navy palette (matching PPT NODE_COLORS)
const NODE_COLORS = [
  { bg: 'from-[#2D4B8E] to-[#1F3668]', light: 'bg-[#E8EFF8]', text: 'text-[#2D4B8E]', border: 'border-[#B8CEE8]' },
  { bg: 'from-[#4A90D9] to-[#3A7BC0]', light: 'bg-[#EBF4FB]', text: 'text-[#4A90D9]', border: 'border-[#B8D8F0]' },
  { bg: 'from-[#E8833A] to-[#D0702E]', light: 'bg-[#FDF0E6]', text: 'text-[#E8833A]', border: 'border-[#F0C9A0]' },
];

function FlowDiagram({ items }: { items: string[] }) {
  return (
    <div className="flex items-center justify-center gap-1 w-full px-1">
      {items.map((item, i) => {
        const color = NODE_COLORS[i % NODE_COLORS.length];
        return (
          <div key={i} className="flex items-center gap-1">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${color.bg} flex items-center justify-center shadow-md`}>
                <span className="text-[9px] text-white font-bold">{i + 1}</span>
              </div>
              <div className={`px-2 py-1 rounded-md ${color.light} border ${color.border} shadow-sm max-w-[80px]`}>
                <span className={`text-[8px] ${color.text} font-medium text-center block leading-tight`}>
                  {item.length > 20 ? item.slice(0, 20) + '...' : item}
                </span>
              </div>
            </div>
            {i < items.length - 1 && (
              <ArrowRight className="w-3 h-3 text-gray-300 flex-shrink-0 -mt-3" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function HubDiagram({ items }: { items: string[] }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--slide-accent)] to-[var(--slide-accent-light)] flex items-center justify-center shadow-lg shadow-[var(--slide-accent)]/20 z-10 border-2 border-white">
        <Network className="w-6 h-6 text-white" />
      </div>
      {items.map((item, i) => {
        const angle = (i * 360) / items.length - 90;
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 58;
        const y = Math.sin(rad) * 44;
        const color = NODE_COLORS[i % NODE_COLORS.length];
        return (
          <div key={i} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-px">
              <div className="absolute bg-[var(--slide-accent-light)]/40" style={{
                width: '1px',
                height: `${Math.sqrt(x * x + y * y) * 0.6}px`,
                transformOrigin: 'top',
                transform: `rotate(${angle + 90}deg)`,
              }} />
            </div>
            <div className={`px-2 py-1 rounded-md bg-white border ${color.border} shadow-sm`}>
              <span className="text-[7px] text-gray-600 whitespace-nowrap font-medium">
                {item.length > 12 ? item.slice(0, 12) + '...' : item}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LayeredDiagram({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col items-center gap-1 w-full px-2">
      {items.map((item, i) => {
        const color = NODE_COLORS[i % NODE_COLORS.length];
        const width = 95 - i * 6;
        return (
          <div key={i} className="flex flex-col items-center w-full">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${color.light} border ${color.border} shadow-sm`}
              style={{ width: `${width}%` }}
            >
              <div className={`w-4 h-4 rounded-md bg-gradient-to-br ${color.bg} flex items-center justify-center flex-shrink-0`}>
                <span className="text-[7px] text-white font-bold">{i + 1}</span>
              </div>
              <span className={`text-[9px] ${color.text} font-medium`}>{item}</span>
            </div>
            {i < items.length - 1 && (
              <ArrowDown className="w-3 h-3 text-gray-300 my-0.5" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function DiagramLayout({ slide }: { slide: Slide }) {
  const diagramType = slide.visual?.diagramType?.toLowerCase() || 'flow';
  const items = slide.bodyContent.slice(0, 5);

  const isHub = diagramType.includes('hub') || diagramType.includes('radial');
  const isLayered = diagramType.includes('layer') || diagramType.includes('stack');

  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(var(--slide-accent) 1px, transparent 1px), linear-gradient(90deg, var(--slide-accent) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex items-center gap-2 mb-1">
        {isHub ? (
          <GitBranch className="w-3.5 h-3.5 text-[var(--slide-accent)]" />
        ) : (
          <Layers className="w-3.5 h-3.5 text-[var(--slide-accent)]" />
        )}
        <h2 className="text-base font-bold tracking-tight">{slide.title}</h2>
      </div>
      <p className="relative z-10 text-[10px] text-[var(--slide-accent)] font-semibold mb-3">{slide.keyMessage}</p>

      <div className="flex-1 relative z-10 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center p-3 border border-gray-100 shadow-sm">
        {items.length > 0 ? (
          isHub ? <HubDiagram items={items} /> :
          isLayered ? <LayeredDiagram items={items} /> :
          items.length <= 4 ? <FlowDiagram items={items} /> :
          <LayeredDiagram items={items} />
        ) : (
          <div className="text-center space-y-2 text-gray-300">
            <Layers className="w-8 h-8 mx-auto" />
            <p className="text-[10px]">다이어그램 영역</p>
          </div>
        )}
      </div>

      <div className="relative z-10 mt-2 flex justify-end">
        <span className="text-[9px] text-gray-300 font-mono">{String(slide.index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

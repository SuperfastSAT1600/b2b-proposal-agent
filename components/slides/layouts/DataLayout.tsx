'use client';

import { useMemo } from 'react';
import { Slide } from '@/types/slide';
import { BarChart3, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList,
  PieChart, Pie, Cell,
  ResponsiveContainer,
} from 'recharts';

// Navy scale (matching PPT CHART_COLORS / PIE_COLORS)
const COLORS = ['#2D4B8E', '#4A90D9', '#7AB3E0', '#A8CCE8', '#D1E4F2'];
const PIE_COLORS = ['#2D4B8E', '#4A90D9', '#E8833A', '#7AB3E0', '#A8CCE8'];

function seededValue(seed: number, range: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return Math.floor((x - Math.floor(x)) * range);
}

function generateBarData(items: string[]) {
  return items.slice(0, 5).map((label, i) => ({
    name: label.length > 6 ? label.slice(0, 6) + '..' : label,
    value: 80 - i * 12 + seededValue(i, 10),
  }));
}

function generatePieData(items: string[]) {
  return items.slice(0, 5).map((label, i) => ({
    name: label.length > 8 ? label.slice(0, 8) + '..' : label,
    value: 30 - i * 4 + seededValue(i + 100, 5),
  }));
}

function ChartContent({ slide }: { slide: Slide }) {
  const chartType = slide.visual?.chartType?.toLowerCase() || 'bar';

  const data = useMemo(() => {
    const items = slide.bodyContent.length > 0 ? slide.bodyContent : ['항목 1', '항목 2', '항목 3'];
    if (chartType.includes('pie') || chartType.includes('donut')) {
      return generatePieData(items);
    }
    return generateBarData(items);
  }, [chartType, slide.bodyContent]);

  if (chartType.includes('pie') || chartType.includes('donut')) {
    const total = data.reduce((s, d) => s + d.value, 0);
    return (
      <div className="w-full h-full flex items-center">
        <div className="w-[50%] h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={chartType.includes('donut') ? 18 : 0}
                outerRadius={36}
                dataKey="value"
                stroke="#fff"
                strokeWidth={2}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-[50%] space-y-1.5 pr-1">
          {data.map((d, i) => {
            const pct = Math.round((d.value / total) * 100);
            return (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-[8px] text-gray-600 truncate flex-1">{d.name}</span>
                <span className="text-[8px] font-bold text-gray-800">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
        <defs>
          {data.map((_, i) => (
            <linearGradient key={i} id={`barGrad${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS[i % COLORS.length]} stopOpacity={1} />
              <stop offset="100%" stopColor={COLORS[i % COLORS.length]} stopOpacity={0.7} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#666666' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 7, fill: '#999999' }} axisLine={false} tickLine={false} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={`url(#barGrad${i})`} />
          ))}
          <LabelList dataKey="value" position="top" style={{ fontSize: 7, fill: '#666666', fontWeight: 600 }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function DataLayout({ slide }: { slide: Slide }) {
  return (
    <div className="slide-preview rounded-lg overflow-hidden p-5 flex flex-col relative">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--slide-accent)]" />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'linear-gradient(var(--slide-accent) 1px, transparent 1px), linear-gradient(90deg, var(--slide-accent) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex items-center gap-2 mb-1">
        <div className="w-5 h-5 rounded-md bg-[var(--slide-accent)]/10 flex items-center justify-center">
          <BarChart3 className="w-3 h-3 text-[var(--slide-accent)]" />
        </div>
        <h2 className="text-base font-bold tracking-tight">{slide.title}</h2>
      </div>
      <div className="relative z-10 flex items-center gap-1.5 mb-3">
        <TrendingUp className="w-3 h-3 text-emerald-500" />
        <p className="text-[10px] text-[var(--slide-accent)] font-semibold">{slide.keyMessage}</p>
      </div>

      <div className="flex-1 relative z-10 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm p-3">
        <ChartContent slide={slide} />
      </div>

      {slide.visual?.description && (
        <p className="relative z-10 mt-2 text-[8px] text-gray-400 text-center italic">{slide.visual.description}</p>
      )}

      <div className="relative z-10 mt-1 flex justify-end">
        <span className="text-[9px] text-gray-300 font-mono">{String(slide.index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

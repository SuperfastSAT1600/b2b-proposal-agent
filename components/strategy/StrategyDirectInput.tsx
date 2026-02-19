'use client';

import { useState, FormEvent } from 'react';
import { ProposalStrategy, StorytellingFramework } from '@/types/strategy';

interface StrategyDirectInputProps {
  onSubmit: (strategy: ProposalStrategy) => void;
}

export default function StrategyDirectInput({ onSubmit }: StrategyDirectInputProps) {
  const [form, setForm] = useState({
    problemHeadline: '',
    painPoints: '',
    marketContext: '',
    solutionHeadline: '',
    valueProps: '',
    howItWorks: '',
    visionHeadline: '',
    outcomes: '',
    callToAction: '',
    targetAudience: '',
    toneAndStyle: '전문적이고 신뢰감 있는',
    estimatedSlideCount: '12',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const framework: StorytellingFramework = {
      problem: {
        headline: form.problemHeadline,
        painPoints: form.painPoints.split('\n').filter(Boolean),
        marketContext: form.marketContext,
      },
      solution: {
        headline: form.solutionHeadline,
        valueProps: form.valueProps.split('\n').filter(Boolean),
        howItWorks: form.howItWorks,
      },
      vision: {
        headline: form.visionHeadline,
        outcomes: form.outcomes.split('\n').filter(Boolean),
        callToAction: form.callToAction,
      },
    };

    onSubmit({
      framework,
      targetAudience: form.targetAudience,
      toneAndStyle: form.toneAndStyle,
      estimatedSlideCount: parseInt(form.estimatedSlideCount) || 12,
    });
  };

  const sections = [
    {
      title: '⚠️ 문제 정의',
      fields: [
        { key: 'problemHeadline', label: '문제 헤드라인', placeholder: '핵심 문제 한 줄 요약' },
        { key: 'painPoints', label: '고충점 (줄바꿈 구분)', placeholder: '첫 번째 고충점\n두 번째 고충점\n세 번째 고충점', rows: 3 },
        { key: 'marketContext', label: '시장 맥락', placeholder: '관련 시장 현황 또는 데이터' },
      ],
    },
    {
      title: '💡 해결 방안',
      fields: [
        { key: 'solutionHeadline', label: '솔루션 헤드라인', placeholder: '솔루션 한 줄 요약' },
        { key: 'valueProps', label: '가치 제안 (줄바꿈 구분)', placeholder: '가치 제안 1\n가치 제안 2\n가치 제안 3', rows: 3 },
        { key: 'howItWorks', label: '작동 방식', placeholder: '어떻게 문제를 해결하는지' },
      ],
    },
    {
      title: '🚀 비전',
      fields: [
        { key: 'visionHeadline', label: '비전 헤드라인', placeholder: '미래 비전 한 줄 요약' },
        { key: 'outcomes', label: '기대 효과 (줄바꿈 구분)', placeholder: '기대 효과 1\n기대 효과 2\n기대 효과 3', rows: 3 },
        { key: 'callToAction', label: 'CTA', placeholder: '행동 촉구 문구' },
      ],
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {sections.map((section) => (
        <div key={section.title} className="space-y-3">
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">{section.title}</h4>
          {section.fields.map(({ key, label, placeholder, rows }) => (
            <div key={key} className="space-y-1">
              <label className="text-xs text-[var(--text-muted)]">{label}</label>
              {rows ? (
                <textarea
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  placeholder={placeholder}
                  rows={rows}
                  className="w-full px-3 py-2 bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all resize-none"
                />
              ) : (
                <input
                  type="text"
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full px-3 py-2 bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
                />
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs text-[var(--text-muted)]">타겟 독자</label>
          <input
            type="text"
            value={form.targetAudience}
            onChange={(e) => setForm((f) => ({ ...f, targetAudience: e.target.value }))}
            placeholder="C-level, 실무 담당자 등"
            className="w-full px-3 py-2 bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-[var(--text-muted)]">슬라이드 수</label>
          <input
            type="number"
            value={form.estimatedSlideCount}
            onChange={(e) => setForm((f) => ({ ...f, estimatedSlideCount: e.target.value }))}
            min={6}
            max={20}
            className="w-full px-3 py-2 bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-all"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-xl text-sm font-medium transition-all"
      >
        이 전략으로 슬라이드 생성 →
      </button>
    </form>
  );
}

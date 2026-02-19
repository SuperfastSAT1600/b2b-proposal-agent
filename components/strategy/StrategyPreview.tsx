'use client';

import { ProposalStrategy } from '@/types/strategy';

interface StrategyPreviewProps {
  strategy: ProposalStrategy | null;
}

export default function StrategyPreview({ strategy }: StrategyPreviewProps) {
  if (!strategy) {
    return (
      <div className="h-full flex items-center justify-center text-[var(--text-muted)] text-sm">
        <div className="text-center space-y-3">
          <div className="text-4xl">🎯</div>
          <p>AI와 대화하면 전략이 여기에 표시됩니다</p>
        </div>
      </div>
    );
  }

  const { framework } = strategy;

  return (
    <div className="space-y-5 p-1 animate-fade-in">
      <h3 className="text-sm font-semibold text-[var(--accent)] uppercase tracking-wider">
        전략 프리뷰
      </h3>

      {/* Problem */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">⚠️</span>
          <h4 className="text-sm font-semibold text-[var(--danger)]">문제</h4>
        </div>
        <p className="text-sm font-medium text-[var(--text-primary)]">{framework.problem.headline}</p>
        <ul className="space-y-1">
          {framework.problem.painPoints.map((p, i) => (
            <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5">
              <span className="text-[var(--danger)] mt-0.5">•</span>
              {p}
            </li>
          ))}
        </ul>
        <p className="text-xs text-[var(--text-muted)] italic">{framework.problem.marketContext}</p>
      </div>

      {/* Solution */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">💡</span>
          <h4 className="text-sm font-semibold text-[var(--accent)]">해결</h4>
        </div>
        <p className="text-sm font-medium text-[var(--text-primary)]">{framework.solution.headline}</p>
        <ul className="space-y-1">
          {framework.solution.valueProps.map((v, i) => (
            <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5">
              <span className="text-[var(--accent)] mt-0.5">•</span>
              {v}
            </li>
          ))}
        </ul>
        <p className="text-xs text-[var(--text-muted)] italic">{framework.solution.howItWorks}</p>
      </div>

      {/* Vision */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">🚀</span>
          <h4 className="text-sm font-semibold text-[var(--success)]">비전</h4>
        </div>
        <p className="text-sm font-medium text-[var(--text-primary)]">{framework.vision.headline}</p>
        <ul className="space-y-1">
          {framework.vision.outcomes.map((o, i) => (
            <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5">
              <span className="text-[var(--success)] mt-0.5">•</span>
              {o}
            </li>
          ))}
        </ul>
        <p className="text-xs text-[var(--warning)] font-medium">🎯 {framework.vision.callToAction}</p>
      </div>

      {/* Meta */}
      <div className="pt-3 border-t border-[var(--border)] space-y-1 text-xs text-[var(--text-muted)]">
        <p>타겟: {strategy.targetAudience}</p>
        <p>톤: {strategy.toneAndStyle}</p>
        <p>예상 슬라이드: {strategy.estimatedSlideCount}장</p>
      </div>
    </div>
  );
}

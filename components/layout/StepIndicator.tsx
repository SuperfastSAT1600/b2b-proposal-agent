'use client';

import { useRouter } from 'next/navigation';
import { useProposalContext } from '@/contexts/ProposalContext';

const STEPS = [
  { num: 1, label: '기본 정보', path: '/new' },
  { num: 2, label: '전략 수립', path: '/strategy' },
  { num: 3, label: '슬라이드 덱', path: '/slides' },
  { num: 4, label: '상세 조정', path: '' },
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const router = useRouter();
  const { dispatch } = useProposalContext();

  const handleStepClick = (step: typeof STEPS[number]) => {
    if (step.num >= currentStep) return;
    dispatch({ type: 'SET_STEP', step: step.num });
    if (step.path) router.push(step.path);
  };

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {STEPS.map((step, i) => {
        const isCompleted = step.num < currentStep;
        return (
          <div key={step.num} className="flex items-center">
            <div
              className={`flex items-center gap-1.5 ${isCompleted ? 'cursor-pointer group' : ''}`}
              onClick={() => handleStepClick(step)}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  isCompleted
                    ? 'bg-[var(--accent)] text-white group-hover:ring-2 group-hover:ring-[var(--accent)]/40'
                    : step.num === currentStep
                    ? 'bg-[var(--accent)] text-white animate-pulse-glow'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-muted)] border border-[var(--border)]'
                }`}
              >
                {isCompleted ? '✓' : step.num}
              </div>
              <span
                className={`text-xs hidden sm:inline ${
                  step.num === currentStep
                    ? 'text-[var(--text-primary)] font-medium'
                    : isCompleted
                    ? 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-6 sm:w-10 h-px mx-1 sm:mx-2 ${
                  step.num < currentStep ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

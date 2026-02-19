'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useProposalContext } from '@/contexts/ProposalContext';
import StrategyChat from '@/components/strategy/StrategyChat';
import StrategyDirectInput from '@/components/strategy/StrategyDirectInput';
import StrategyPreview from '@/components/strategy/StrategyPreview';
import { ProposalStrategy } from '@/types/strategy';

type Mode = 'chat' | 'direct';

export default function StrategyPage() {
  const router = useRouter();
  const { state, dispatch } = useProposalContext();
  const [mode, setMode] = useState<Mode>('chat');
  const [strategy, setStrategy] = useState<ProposalStrategy | null>(state.strategy);
  const originalStrategyRef = useRef<string>(
    state.strategy ? JSON.stringify(state.strategy) : '',
  );
  const hasExistingSlides = state.slides.length > 0;

  const handleStrategyUpdate = useCallback((json: string) => {
    try {
      const parsed = JSON.parse(json) as ProposalStrategy;
      setStrategy(parsed);
    } catch {
      // Invalid JSON
    }
  }, []);

  const handleDirectSubmit = useCallback((s: ProposalStrategy) => {
    setStrategy(s);
    dispatch({ type: 'SET_STRATEGY', strategy: s });
    dispatch({ type: 'SET_STEP', step: 3 });
    router.push('/slides');
  }, [dispatch, router]);

  const handleProceed = useCallback(() => {
    if (!strategy) return;
    const strategyChanged = JSON.stringify(strategy) !== originalStrategyRef.current;
    dispatch({ type: 'SET_STRATEGY', strategy });
    if (strategyChanged && hasExistingSlides) {
      dispatch({ type: 'SET_SLIDES', slides: [] });
    }
    dispatch({ type: 'SET_STEP', step: 3 });
    router.push('/slides');
  }, [strategy, dispatch, router, hasExistingSlides]);

  useEffect(() => {
    if (!state.info) {
      router.push('/new');
    }
  }, [state.info, router]);

  if (!state.info) {
    return null;
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] flex animate-fade-in">
      {/* Left: Chat or Direct Input */}
      <div className="flex-1 flex flex-col border-r border-[var(--border)]">
        {/* Mode Toggle */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <div className="flex gap-1 bg-[var(--bg-tertiary)] rounded-lg p-0.5">
            <button
              onClick={() => setMode('chat')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'chat'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
            >
              AI 대화
            </button>
            <button
              onClick={() => setMode('direct')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'direct'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
            >
              직접 입력
            </button>
          </div>
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">전략 수립</h2>
        </div>

        <div className="flex-1 overflow-hidden">
          {mode === 'chat' ? (
            <StrategyChat
              proposalInfo={state.info}
              onStrategyUpdate={handleStrategyUpdate}
              hasStrategy={!!strategy}
            />
          ) : (
            <div className="p-4 overflow-y-auto h-full">
              <StrategyDirectInput onSubmit={handleDirectSubmit} />
            </div>
          )}
        </div>
      </div>

      {/* Right: Strategy Preview */}
      <div className="w-80 lg:w-96 flex flex-col bg-[var(--bg-secondary)]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <h3 className="text-sm font-semibold text-[var(--text-secondary)]">전략 프리뷰</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <StrategyPreview strategy={strategy} />
        </div>
        {mode === 'chat' && (
          <div className="p-4 border-t border-[var(--border)]">
            {hasExistingSlides && (
              <div className="mb-3 px-3 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                <p className="text-xs text-amber-400">
                  전략을 수정하면 기존 슬라이드가 재생성됩니다.
                </p>
              </div>
            )}
            <button
              onClick={handleProceed}
              disabled={!strategy}
              className={`w-full py-3 rounded-xl text-sm font-medium transition-all ${
                strategy
                  ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white hover:shadow-lg hover:shadow-[var(--accent-glow)]'
                  : 'bg-[var(--bg-tertiary)] text-[var(--text-muted)] cursor-not-allowed'
              }`}
            >
              {strategy
                ? hasExistingSlides
                  ? '전략 확정 → 슬라이드로 돌아가기'
                  : '이 전략으로 슬라이드 생성 →'
                : 'AI가 전략을 완성하면 활성화됩니다'}
            </button>
            {!strategy && (
              <p className="text-[10px] text-[var(--text-muted)] text-center mt-2">
                대화를 계속하면 AI가 json:strategy 블록을 생성합니다
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

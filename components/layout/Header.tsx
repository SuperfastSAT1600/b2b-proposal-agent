'use client';

import { Save, Check } from 'lucide-react';
import StepIndicator from './StepIndicator';
import { useProposalContext } from '@/contexts/ProposalContext';
import { useAutoSaveContext } from '@/app/providers';

export default function Header() {
  const { state } = useProposalContext();
  const { saveStatus, saveNow } = useAutoSaveContext();
  const hasData = !!(state.info || state.strategy || state.slides.length > 0);

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[var(--accent)] rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <span className="text-sm font-semibold text-[var(--text-primary)] hidden sm:inline">
            제안서 에이전트
          </span>
        </div>
        <StepIndicator currentStep={state.currentStep} />
        <div className="flex items-center gap-2">
          {hasData && (
            <>
              {saveStatus === 'saved' && (
                <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                  <Check className="w-3 h-3" />
                  저장됨
                </span>
              )}
              {saveStatus === 'saving' && (
                <span className="text-[10px] text-[var(--text-muted)] animate-pulse">
                  저장 중...
                </span>
              )}
              <button
                onClick={saveNow}
                className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all"
                title="수동 저장"
              >
                <Save className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

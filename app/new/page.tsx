'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProposalContext } from '@/contexts/ProposalContext';
import { DraftData } from '@/contexts/ProposalContext';
import ProposalInfoForm from '@/components/form/ProposalInfoForm';
import { ProposalInfo } from '@/types/proposal';

const STEP_PATHS: Record<number, string> = {
  1: '/new',
  2: '/strategy',
  3: '/slides',
  4: '/slides',
};

export default function NewProposalPage() {
  const router = useRouter();
  const { state, dispatch, loadDraft, clearDraft } = useProposalContext();
  const [draft, setDraft] = useState<DraftData | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Only show draft banner if no current work in progress
    if (state.info) {
      setChecked(true);
      return;
    }
    const saved = loadDraft();
    if (saved && saved.info) {
      setDraft(saved);
    }
    setChecked(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRestore = () => {
    if (!draft) return;
    dispatch({ type: 'LOAD_DRAFT', draft });
    const path = STEP_PATHS[draft.currentStep] || '/new';
    router.push(path);
  };

  const handleDismiss = () => {
    clearDraft();
    setDraft(null);
  };

  const handleSubmit = (info: ProposalInfo) => {
    dispatch({ type: 'SET_INFO', info });
    dispatch({ type: 'SET_STEP', step: 2 });
    router.push('/strategy');
  };

  if (!checked) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      {/* Draft restore banner */}
      {draft && (
        <div className="mb-6 p-4 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-xl">
          <p className="text-sm text-[var(--text-primary)] font-medium mb-1">
            이전 작업이 있습니다
          </p>
          <p className="text-xs text-[var(--text-secondary)] mb-3">
            {new Date(draft.savedAt).toLocaleString('ko-KR')} 에 저장됨
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleRestore}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg transition-all"
            >
              이어서 하기
            </button>
            <button
              onClick={handleDismiss}
              className="px-4 py-2 text-xs font-medium bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
            >
              새로 시작
            </button>
          </div>
        </div>
      )}

      <div className="mb-8 space-y-2">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          기본 정보 입력
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          제안서의 기본 정보를 입력해주세요. AI가 이 정보를 바탕으로 전략을 수립합니다.
        </p>
      </div>
      <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6">
        <ProposalInfoForm onSubmit={handleSubmit} initialData={state.info} />
      </div>
    </div>
  );
}

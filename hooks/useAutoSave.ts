'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useProposalContext } from '@/contexts/ProposalContext';

const DEBOUNCE_MS = 2000;

export type SaveStatus = 'idle' | 'saving' | 'saved';

export function useAutoSave() {
  const { state, saveDraft } = useProposalContext();
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstRender = useRef(true);

  // Auto-save on state change (debounced)
  useEffect(() => {
    // Skip initial render to avoid saving empty/default state
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Only save if there's meaningful data
    if (!state.info && !state.strategy && state.slides.length === 0) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    setSaveStatus('saving');
    timerRef.current = setTimeout(() => {
      saveDraft();
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, DEBOUNCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.info, state.strategy, state.slides, state.currentStep, saveDraft]);

  const saveNow = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    saveDraft();
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  }, [saveDraft]);

  return { saveStatus, saveNow };
}

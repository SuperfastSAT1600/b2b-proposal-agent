'use client';

import { createContext, useContext, useReducer, useMemo, useCallback, ReactNode } from 'react';
import { ProposalInfo } from '@/types/proposal';
import { ProposalStrategy } from '@/types/strategy';
import { Slide, SlideVisual } from '@/types/slide';

interface ProposalState {
  currentStep: number;
  info: ProposalInfo | null;
  strategy: ProposalStrategy | null;
  slides: Slide[];
}

type ProposalAction =
  | { type: 'SET_STEP'; step: number }
  | { type: 'SET_INFO'; info: ProposalInfo }
  | { type: 'SET_STRATEGY'; strategy: ProposalStrategy }
  | { type: 'SET_SLIDES'; slides: Slide[] }
  | { type: 'ADD_SLIDE'; slide: Slide }
  | { type: 'UPDATE_SLIDE'; index: number; slide: Slide }
  | { type: 'REMOVE_SLIDE'; index: number }
  | { type: 'REORDER_SLIDES'; fromIndex: number; toIndex: number }
  | { type: 'UPDATE_SLIDE_VISUAL'; index: number; visual: Partial<SlideVisual> }
  | { type: 'LOAD_DRAFT'; draft: DraftData }
  | { type: 'CLEAR_DRAFT' }
  | { type: 'RESET' };

const DRAFT_KEY = 'b2b-proposal-draft';

export interface DraftData {
  version: 1;
  info: ProposalInfo | null;
  strategy: ProposalStrategy | null;
  slides: Slide[];
  currentStep: number;
  savedAt: string;
}

const initialState: ProposalState = {
  currentStep: 1,
  info: null,
  strategy: null,
  slides: [],
};

function proposalReducer(state: ProposalState, action: ProposalAction): ProposalState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.step };
    case 'SET_INFO':
      return { ...state, info: action.info };
    case 'SET_STRATEGY':
      return { ...state, strategy: action.strategy };
    case 'SET_SLIDES':
      return { ...state, slides: action.slides };
    case 'ADD_SLIDE':
      return { ...state, slides: [...state.slides, action.slide] };
    case 'UPDATE_SLIDE':
      return {
        ...state,
        slides: state.slides.map((s, i) =>
          i === action.index ? { ...action.slide, index: i } : s
        ),
      };
    case 'REMOVE_SLIDE':
      return {
        ...state,
        slides: state.slides
          .filter((_, i) => i !== action.index)
          .map((s, i) => ({ ...s, index: i })),
      };
    case 'UPDATE_SLIDE_VISUAL':
      return {
        ...state,
        slides: state.slides.map((s, i) =>
          i === action.index && s.visual
            ? { ...s, visual: { ...s.visual, ...action.visual } }
            : s
        ),
      };
    case 'REORDER_SLIDES': {
      const slides = [...state.slides];
      const [moved] = slides.splice(action.fromIndex, 1);
      slides.splice(action.toIndex, 0, moved);
      return {
        ...state,
        slides: slides.map((s, i) => ({ ...s, index: i })),
      };
    }
    case 'LOAD_DRAFT':
      return {
        currentStep: action.draft.currentStep,
        info: action.draft.info,
        strategy: action.draft.strategy,
        slides: action.draft.slides,
      };
    case 'CLEAR_DRAFT':
      if (typeof window !== 'undefined') {
        localStorage.removeItem(DRAFT_KEY);
      }
      return initialState;
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface ProposalContextType {
  state: ProposalState;
  dispatch: React.Dispatch<ProposalAction>;
  saveDraft: () => void;
  loadDraft: () => DraftData | null;
  clearDraft: () => void;
  hasDraft: () => boolean;
}

const ProposalContext = createContext<ProposalContextType | null>(null);

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(proposalReducer, initialState);

  const saveDraft = useCallback(() => {
    const draft: DraftData = {
      version: 1,
      info: state.info,
      strategy: state.strategy,
      slides: state.slides,
      currentStep: state.currentStep,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [state]);

  const loadDraft = useCallback((): DraftData | null => {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as DraftData;
      if (parsed.version !== 1) return null;
      return parsed;
    } catch {
      return null;
    }
  }, []);

  const clearDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
  }, []);

  const hasDraft = useCallback((): boolean => {
    return localStorage.getItem(DRAFT_KEY) !== null;
  }, []);

  const value = useMemo(
    () => ({ state, dispatch, saveDraft, loadDraft, clearDraft, hasDraft }),
    [state, saveDraft, loadDraft, clearDraft, hasDraft],
  );

  return (
    <ProposalContext.Provider value={value}>
      {children}
    </ProposalContext.Provider>
  );
}

export function useProposalContext() {
  const ctx = useContext(ProposalContext);
  if (!ctx) throw new Error('useProposalContext must be used within ProposalProvider');
  return ctx;
}

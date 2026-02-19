'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Download, ArrowLeft } from 'lucide-react';
import { useProposalContext } from '@/contexts/ProposalContext';
import SlideDeck from '@/components/slides/SlideDeck';
import SlidePreview from '@/components/slides/SlidePreview';
import ExportPanel from '@/components/export/ExportPanel';
import { BatchImageGenerationButton } from '@/components/slides/ImageGenerationButton';
import { Slide } from '@/types/slide';

function parseSlideData(slideJson: string, index: number): Slide | null {
  try {
    const d = JSON.parse(slideJson);
    return {
      id: crypto.randomUUID(),
      index,
      type: d.type || 'full-text',
      layout: d.layout || 'full-text',
      title: d.title || '',
      subtitle: d.subtitle,
      keyMessage: d.keyMessage || '',
      bodyContent: d.bodyContent || [],
      visual: d.visual,
      speakerNotes: d.speakerNotes,
      designNotes: d.designNotes,
    };
  } catch {
    return null;
  }
}

async function fetchSlides(
  info: unknown,
  strategy: unknown,
  signal: AbortSignal,
  onStatus: (msg: string) => void,
  onText: (text: string) => void,
  onSlide: (slide: Slide, count: number) => void,
) {
  const res = await fetch('/api/slides', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ proposalInfo: info, strategy }),
    signal,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: { message: '생성 실패' } }));
    throw new Error(err.error?.message || '생성 실패');
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('스트리밍 시작 불가');

  const decoder = new TextDecoder();
  let buffer = '';
  let slideCount = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6);
      if (data === '[DONE]') break;

      try {
        const parsed = JSON.parse(data);
        if (parsed.status) onStatus(parsed.status);
        if (parsed.text) onText(parsed.text);
        if (parsed.slide) {
          const slide = parseSlideData(parsed.slide, slideCount);
          if (slide) {
            slideCount++;
            onSlide(slide, slideCount);
          }
        }
        if (parsed.error) throw new Error(parsed.error);
      } catch (parseError) {
        if (parseError instanceof Error && parseError.message && !parseError.message.includes('JSON')) {
          throw parseError;
        }
      }
    }
  }
}

export default function SlidesPage() {
  const router = useRouter();
  const { state, dispatch } = useProposalContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showExport, setShowExport] = useState(false);
  const regenerateRef = useRef(0);
  const slideContainerRef = useRef<HTMLDivElement>(null);

  // Auto-generate on mount (StrictMode-safe)
  useEffect(() => {
    if (!state.info || !state.strategy) {
      router.push('/new');
      return;
    }
    if (state.slides.length > 0) return;

    dispatch({ type: 'SET_STEP', step: 3 });

    let cancelled = false;
    const controller = new AbortController();

    (async () => {
      setIsGenerating(true);
      setStatusMessage('슬라이드 덱 생성 중...');

      try {
        await fetchSlides(
          state.info,
          state.strategy,
          controller.signal,
          (msg) => { if (!cancelled) setStatusMessage(msg); },
          () => {},
          (slide, count) => {
            if (cancelled) return;
            dispatch({ type: 'ADD_SLIDE', slide });
            setStatusMessage(`슬라이드 ${count}개 생성됨`);
          },
        );
      } catch (error) {
        if (cancelled || (error instanceof DOMException && error.name === 'AbortError')) return;
        console.error('Slide generation error:', error);
        setStatusMessage(`오류: ${error instanceof Error ? error.message : '슬라이드 생성 실패'}`);
        return; // Don't clear error status
      }

      if (!cancelled) {
        setIsGenerating(false);
        setStatusMessage(null);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleBackToStrategy = useCallback(() => {
    dispatch({ type: 'SET_STEP', step: 2 });
    router.push('/strategy');
  }, [dispatch, router]);

  const handleRegenerate = useCallback(() => {
    dispatch({ type: 'SET_SLIDES', slides: [] });
    setIsGenerating(true);
    setStatusMessage('슬라이드 덱 재생성 중...');

    const version = ++regenerateRef.current;
    const controller = new AbortController();

    (async () => {
      try {
        await fetchSlides(
          state.info,
          state.strategy,
          controller.signal,
          (msg) => { if (regenerateRef.current === version) setStatusMessage(msg); },
          () => {},
          (slide, count) => {
            if (regenerateRef.current !== version) return;
            dispatch({ type: 'ADD_SLIDE', slide });
            setStatusMessage(`슬라이드 ${count}개 생성됨`);
          },
        );
      } catch (error) {
        if (regenerateRef.current !== version) return;
        if (error instanceof DOMException && error.name === 'AbortError') return;
        console.error('Slide regeneration error:', error);
        setStatusMessage(`오류: ${error instanceof Error ? error.message : '슬라이드 생성 실패'}`);
        return;
      }

      if (regenerateRef.current === version) {
        setIsGenerating(false);
        setStatusMessage(null);
      }
    })();
  }, [state.info, state.strategy, dispatch]);

  const handleSlideClick = useCallback((index: number) => {
    dispatch({ type: 'SET_STEP', step: 4 });
    router.push(`/slides/${index}`);
  }, [dispatch, router]);

  const handleSlideDelete = useCallback((index: number) => {
    dispatch({ type: 'REMOVE_SLIDE', index });
  }, [dispatch]);

  const handleReorder = useCallback((from: number, to: number) => {
    dispatch({ type: 'REORDER_SLIDES', fromIndex: from, toIndex: to });
  }, [dispatch]);

  if (!state.info || !state.strategy) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBackToStrategy}
            disabled={isGenerating}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-[var(--accent)]/50 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            전략 수정
          </button>
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">슬라이드 덱</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {state.slides.length}개 슬라이드 · 클릭하여 상세 편집 · 드래그하여 순서 변경
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {isGenerating && statusMessage && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--accent-glow)] border border-[var(--accent)]/30 rounded-lg">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] dot-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] dot-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] dot-bounce" />
              </div>
              <span className="text-xs text-[var(--accent)]">{statusMessage}</span>
            </div>
          )}
          {!isGenerating && state.slides.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={handleRegenerate}
                className="px-4 py-2 text-xs font-medium bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-all"
              >
                다시 생성
              </button>
              <BatchImageGenerationButton slides={state.slides} />
              <button
                onClick={() => setShowExport(true)}
                className="px-4 py-2 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                내보내기
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Deck Grid */}
      <SlideDeck
        slides={state.slides}
        onSlideClick={handleSlideClick}
        onSlideDelete={handleSlideDelete}
        onReorder={handleReorder}
      />

      {/* Export panel modal */}
      {showExport && (
        <ExportPanel
          slides={state.slides}
          onClose={() => setShowExport(false)}
          slideContainerRef={slideContainerRef}
        />
      )}

      {/* Hidden slide render container for PDF export — only rendered when exporting */}
      {showExport && (
        <div
          ref={slideContainerRef}
          className="fixed left-[-9999px] top-0"
          style={{ width: '960px' }}
          aria-hidden="true"
        >
          {state.slides.map((slide) => (
            <div key={slide.id} data-slide-export style={{ width: '960px', aspectRatio: '16/9' }}>
              <SlidePreview slide={slide} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

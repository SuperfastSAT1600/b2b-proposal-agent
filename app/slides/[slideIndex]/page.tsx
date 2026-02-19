'use client';

import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';
import { useProposalContext } from '@/contexts/ProposalContext';
import SlidePreview from '@/components/slides/SlidePreview';
import SlideRefineChat from '@/components/chat/SlideRefineChat';
import ImageGenerationButton from '@/components/slides/ImageGenerationButton';
import { Slide, SLIDE_TYPE_LABELS } from '@/types/slide';

export default function SlideDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { state, dispatch } = useProposalContext();
  const slideIndex = parseInt(params.slideIndex as string, 10);

  const slide = state.slides[slideIndex];

  const handleSlideUpdate = useCallback((updates: Partial<Slide>) => {
    if (!slide) return;
    const updatedSlide: Slide = {
      ...slide,
      ...updates,
      id: slide.id,
      index: slide.index,
    };
    dispatch({ type: 'UPDATE_SLIDE', index: slideIndex, slide: updatedSlide });
  }, [slide, slideIndex, dispatch]);

  const goToSlide = useCallback((idx: number) => {
    router.push(`/slides/${idx}`);
  }, [router]);

  useEffect(() => {
    if (state.slides.length === 0 || !slide) {
      router.push('/slides');
    }
  }, [state.slides.length, slide, router]);

  if (!slide) {
    return null;
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] flex animate-fade-in">
      {/* Left: Slide Preview (large) */}
      <div className="flex-1 flex flex-col bg-[var(--bg-primary)]">
        {/* Navigation bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <button
            onClick={() => router.push('/slides')}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            ← 덱으로 돌아가기
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => goToSlide(slideIndex - 1)}
              disabled={slideIndex === 0}
              className="px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 transition-colors"
            >
              ‹ 이전
            </button>
            <span className="text-xs text-[var(--text-secondary)]">
              {slideIndex + 1} / {state.slides.length}
            </span>
            <button
              onClick={() => goToSlide(slideIndex + 1)}
              disabled={slideIndex === state.slides.length - 1}
              className="px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 transition-colors"
            >
              다음 ›
            </button>
          </div>
        </div>

        {/* Large Preview */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-3xl">
            <SlidePreview slide={slide} />
          </div>
        </div>

        {/* Slide meta */}
        <div className="px-6 py-3 border-t border-[var(--border)] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-xs text-[var(--text-muted)] space-x-4">
              <span>타입: {SLIDE_TYPE_LABELS[slide.type]}</span>
              <span>레이아웃: {slide.layout}</span>
            </div>
            <ImageGenerationButton slide={slide} slideIndex={slideIndex} />
          </div>
          {slide.speakerNotes && (
            <div className="max-w-md">
              <p className="text-[10px] text-[var(--text-muted)] truncate">
                {slide.speakerNotes}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right: Refine Chat */}
      <div className="w-96 flex flex-col border-l border-[var(--border)] bg-[var(--bg-secondary)]">
        <div className="px-4 py-3 border-b border-[var(--border)]">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">슬라이드 수정</h3>
          <p className="text-[10px] text-[var(--text-muted)]">AI에게 수정을 요청하세요</p>
        </div>
        <div className="flex-1 overflow-hidden">
          <SlideRefineChat slide={slide} onSlideUpdate={handleSlideUpdate} />
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { ImageIcon, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { Slide } from '@/types/slide';
import { useProposalContext } from '@/contexts/ProposalContext';

interface ImageGenerationButtonProps {
  slide: Slide;
  slideIndex: number;
  size?: 'sm' | 'md';
}

export default function ImageGenerationButton({ slide, slideIndex, size = 'md' }: ImageGenerationButtonProps) {
  const { dispatch } = useProposalContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasImage = !!slide.visual?.imageUrl;

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true);
    setError(null);

    dispatch({
      type: 'UPDATE_SLIDE_VISUAL',
      index: slideIndex,
      visual: { imageStatus: 'generating' },
    });

    try {
      const res = await fetch('/api/images/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slide }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: { message: '생성 실패' } }));
        throw new Error(err.error?.message || '이미지 생성 실패');
      }

      const { imageUrl } = await res.json();

      dispatch({
        type: 'UPDATE_SLIDE_VISUAL',
        index: slideIndex,
        visual: { imageUrl, imageStatus: 'done' },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : '이미지 생성 실패';
      setError(message);
      dispatch({
        type: 'UPDATE_SLIDE_VISUAL',
        index: slideIndex,
        visual: { imageStatus: 'error' },
      });
    } finally {
      setIsGenerating(false);
    }
  }, [slide, slideIndex, dispatch]);

  if (slide.visual?.type !== 'image') return null;

  const isSmall = size === 'sm';

  return (
    <div className={isSmall ? '' : 'mt-2'}>
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`
          flex items-center gap-1.5 font-medium transition-all disabled:opacity-50
          ${isSmall
            ? 'px-2 py-1 text-[10px] rounded-md bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20 border border-[var(--accent)]/20'
            : 'px-3 py-1.5 text-xs rounded-lg bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
          }
        `}
      >
        {isGenerating ? (
          <>
            <Loader2 className={`${isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'} animate-spin`} />
            {!isSmall && '생성 중...'}
          </>
        ) : hasImage ? (
          <>
            <RefreshCw className={`${isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'}`} />
            {!isSmall && '다시 생성'}
          </>
        ) : (
          <>
            <ImageIcon className={`${isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'}`} />
            {!isSmall && '이미지 생성'}
          </>
        )}
      </button>
      {error && (
        <div className="flex items-center gap-1 mt-1 text-[10px] text-red-400">
          <AlertCircle className="w-3 h-3" />
          {error}
        </div>
      )}
    </div>
  );
}

const BATCH_CONCURRENCY = 3;

/** Batch generate button for all image-type slides */
export function BatchImageGenerationButton({ slides }: { slides: Slide[] }) {
  const { dispatch } = useProposalContext();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const abortRef = useRef<AbortController | null>(null);

  const imageSlides = useMemo(
    () => slides.filter(s => s.visual?.type === 'image' && !s.visual?.imageUrl),
    [slides],
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => { abortRef.current?.abort(); };
  }, []);

  const handleBatchGenerate = useCallback(async () => {
    if (imageSlides.length === 0) return;

    const controller = new AbortController();
    abortRef.current = controller;
    setIsGenerating(true);
    setProgress({ done: 0, total: imageSlides.length });

    // Mark all as generating
    for (const slide of imageSlides) {
      dispatch({
        type: 'UPDATE_SLIDE_VISUAL',
        index: slide.index,
        visual: { imageStatus: 'generating' },
      });
    }

    // Process in parallel with concurrency limit
    let idx = 0;
    const processNext = async (): Promise<void> => {
      while (idx < imageSlides.length) {
        if (controller.signal.aborted) return;
        const slide = imageSlides[idx++];

        try {
          const res = await fetch('/api/images/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slide }),
            signal: controller.signal,
          });

          if (res.ok) {
            const { imageUrl } = await res.json();
            dispatch({
              type: 'UPDATE_SLIDE_VISUAL',
              index: slide.index,
              visual: { imageUrl, imageStatus: 'done' },
            });
          } else {
            dispatch({
              type: 'UPDATE_SLIDE_VISUAL',
              index: slide.index,
              visual: { imageStatus: 'error' },
            });
          }
        } catch {
          if (controller.signal.aborted) return;
          dispatch({
            type: 'UPDATE_SLIDE_VISUAL',
            index: slide.index,
            visual: { imageStatus: 'error' },
          });
        }

        setProgress(p => ({ ...p, done: p.done + 1 }));
      }
    };

    await Promise.allSettled(
      Array.from({ length: Math.min(BATCH_CONCURRENCY, imageSlides.length) }, () => processNext())
    );

    if (!controller.signal.aborted) {
      setIsGenerating(false);
    }
  }, [imageSlides, dispatch]);

  if (imageSlides.length === 0) return null;

  return (
    <button
      onClick={handleBatchGenerate}
      disabled={isGenerating}
      className="px-3 py-1.5 text-xs font-medium bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg flex items-center gap-1.5 transition-all"
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          {progress.done}/{progress.total} 생성 중...
        </>
      ) : (
        <>
          <ImageIcon className="w-3.5 h-3.5" />
          이미지 일괄 생성 ({imageSlides.length}장)
        </>
      )}
    </button>
  );
}

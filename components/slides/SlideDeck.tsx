'use client';

import { useState, useCallback } from 'react';
import { Slide } from '@/types/slide';
import SlideCard from './SlideCard';

interface SlideDeckProps {
  slides: Slide[];
  onSlideClick: (index: number) => void;
  onSlideDelete: (index: number) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export default function SlideDeck({ slides, onSlideClick, onSlideDelete, onReorder }: SlideDeckProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = useCallback((index: number) => {
    setDragIndex(index);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  }, []);

  const handleDrop = useCallback((toIndex: number) => {
    if (dragIndex !== null && dragIndex !== toIndex) {
      onReorder(dragIndex, toIndex);
    }
    setDragIndex(null);
    setDragOverIndex(null);
  }, [dragIndex, onReorder]);

  const handleDragEnd = useCallback(() => {
    setDragIndex(null);
    setDragOverIndex(null);
  }, []);

  if (slides.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-[var(--text-muted)]">
        <div className="text-center space-y-3">
          <div className="text-4xl">🖼️</div>
          <p className="text-sm">슬라이드가 생성되면 여기에 표시됩니다</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          draggable
          onDragStart={() => handleDragStart(i)}
          onDragOver={(e) => handleDragOver(e, i)}
          onDrop={() => handleDrop(i)}
          onDragEnd={handleDragEnd}
          className={`transition-transform ${
            dragOverIndex === i && dragIndex !== i ? 'scale-105 border-2 border-dashed border-[var(--accent)] rounded-xl' : ''
          }`}
        >
          <SlideCard
            slide={slide}
            onClick={() => onSlideClick(i)}
            onDelete={() => onSlideDelete(i)}
            isDragging={dragIndex === i}
          />
        </div>
      ))}
    </div>
  );
}

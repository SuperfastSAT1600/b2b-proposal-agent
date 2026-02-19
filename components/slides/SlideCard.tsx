'use client';

import { memo } from 'react';
import { Slide, SLIDE_TYPE_LABELS, SLIDE_TYPE_ICONS } from '@/types/slide';
import SlidePreview from './SlidePreview';

interface SlideCardProps {
  slide: Slide;
  onClick: () => void;
  onDelete: () => void;
  isDragging?: boolean;
}

export default memo(function SlideCard({ slide, onClick, onDelete, isDragging }: SlideCardProps) {
  return (
    <div
      className={`group relative bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden cursor-pointer transition-all hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent-glow)] animate-slide-up ${
        isDragging ? 'opacity-50 scale-95' : ''
      }`}
      onClick={onClick}
    >
      {/* Slide Preview */}
      <div className="p-2">
        <SlidePreview slide={slide} />
      </div>

      {/* Info Bar */}
      <div className="px-3 py-2 border-t border-[var(--border)] flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs flex-shrink-0">
            {SLIDE_TYPE_ICONS[slide.type]}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-primary)] truncate">
              {slide.title}
            </p>
            <p className="text-[10px] text-[var(--text-muted)]">
              {SLIDE_TYPE_LABELS[slide.type]}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] text-[var(--text-muted)] bg-[var(--bg-tertiary)] px-1.5 py-0.5 rounded">
            {slide.index + 1}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--danger)] p-0.5 transition-colors"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
});

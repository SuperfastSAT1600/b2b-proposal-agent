'use client';

import { Slide } from '@/types/slide';
import CoverLayout from './layouts/CoverLayout';
import FullTextLayout from './layouts/FullTextLayout';
import SplitLayout from './layouts/SplitLayout';
import ComparisonLayout from './layouts/ComparisonLayout';
import DiagramLayout from './layouts/DiagramLayout';
import TimelineLayout from './layouts/TimelineLayout';
import DataLayout from './layouts/DataLayout';
import CTALayout from './layouts/CTALayout';
import IconGridLayout from './layouts/IconGridLayout';
import QuoteLayout from './layouts/QuoteLayout';

interface SlidePreviewProps {
  slide: Slide;
  className?: string;
}

const LAYOUT_MAP = {
  cover: CoverLayout,
  'full-text': FullTextLayout,
  'split-text-visual': SplitLayout,
  'comparison-columns': ComparisonLayout,
  diagram: DiagramLayout,
  timeline: TimelineLayout,
  'data-chart': DataLayout,
  cta: CTALayout,
  'icon-grid': IconGridLayout,
  quote: QuoteLayout,
} as const;

export default function SlidePreview({ slide, className = '' }: SlidePreviewProps) {
  const LayoutComponent = LAYOUT_MAP[slide.layout] || FullTextLayout;

  return (
    <div className={`shadow-lg rounded-lg overflow-hidden ring-1 ring-black/5 ${className}`}>
      <LayoutComponent slide={slide} />
    </div>
  );
}

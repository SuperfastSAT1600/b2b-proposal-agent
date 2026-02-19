import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { renderCover } from './layouts/cover';
import { renderFullText } from './layouts/full-text';
import { renderSplit } from './layouts/split';
import { renderComparison } from './layouts/comparison';
import { renderDiagram } from './layouts/diagram';
import { renderTimeline } from './layouts/timeline';
import { renderDataChart } from './layouts/data-chart';
import { renderCTA } from './layouts/cta';
import { renderIconGrid } from './layouts/icon-grid';
import { renderQuote } from './layouts/quote';

type LayoutRenderer = (pptx: PptxGenJS, slide: Slide, slideIndex: number) => PptxGenJS.Slide;

const RENDERERS: Record<string, LayoutRenderer> = {
  cover: renderCover,
  'full-text': renderFullText,
  'split-text-visual': renderSplit,
  'comparison-columns': renderComparison,
  diagram: renderDiagram,
  timeline: renderTimeline,
  'data-chart': renderDataChart,
  cta: renderCTA,
  'icon-grid': renderIconGrid,
  quote: renderQuote,
};

export interface RenderOptions {
  includeNotes?: boolean;
  slideIndex?: number;
}

export function renderSlide(pptx: PptxGenJS, slide: Slide, options: RenderOptions = {}): PptxGenJS.Slide {
  const renderer = RENDERERS[slide.layout] || renderFullText;
  const slideIndex = options.slideIndex ?? slide.index ?? 0;
  const pptxSlide = renderer(pptx, slide, slideIndex);

  // Only add speaker notes if option is enabled (default true)
  if (options.includeNotes === false && slide.speakerNotes) {
    // Notes were already added by the layout renderer via addSpeakerNotes.
    // To exclude them, we clear the notes. pptxgenjs doesn't have removeNotes,
    // but addNotes('') effectively clears.
    pptxSlide.addNotes('');
  }

  return pptxSlide;
}

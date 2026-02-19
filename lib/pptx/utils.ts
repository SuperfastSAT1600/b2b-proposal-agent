import PptxGenJS from 'pptxgenjs';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_HEIGHT, SLIDE_WIDTH } from './theme';

/**
 * Apply master template to content slides (not cover/CTA).
 * Adds: top accent bar, bottom divider line, page number.
 */
export function applyMasterTemplate(slide: PptxGenJS.Slide, pptx: PptxGenJS, index: number) {
  // Top accent bar — full width
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_WIDTH,
    h: 0.04,
    fill: { color: COLORS.primary },
  });

  // Bottom divider line
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.8,
    y: 5.15,
    w: SLIDE_WIDTH - 1.6,
    h: 0.005,
    fill: { color: COLORS.border },
  });

  // Page number — bottom right
  slide.addText(String(index + 1).padStart(2, '0'), {
    x: SLIDE_WIDTH - 1,
    y: SLIDE_HEIGHT - 0.4,
    w: 0.5,
    h: 0.25,
    fontSize: FONT_SIZES.slideNumber,
    fontFace: FONT_FACE,
    color: COLORS.textMuted,
    align: 'right',
  });
}

export function addSpeakerNotes(slide: PptxGenJS.Slide, notes?: string) {
  if (notes) {
    slide.addNotes(notes);
  }
}

export function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen) + '...';
}

// Generate deterministic pseudo-random values (same as web UI)
export function seededValue(seed: number, range: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return Math.floor((x - Math.floor(x)) * range);
}

export function generateBarData(items: string[]) {
  return items.slice(0, 5).map((label, i) => ({
    name: label.length > 14 ? label.slice(0, 14) + '..' : label,
    value: Math.max(5, 80 - i * 12 + seededValue(i, 10)),
  }));
}

export function generatePieData(items: string[]) {
  return items.slice(0, 5).map((label, i) => ({
    name: label.length > 16 ? label.slice(0, 16) + '..' : label,
    value: Math.max(1, 30 - i * 4 + seededValue(i + 100, 5)),
  }));
}

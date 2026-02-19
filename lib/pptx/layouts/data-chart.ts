import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';
import { renderChartOnSlide } from '../chart-builder';

export function renderDataChart(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  // Title — 20pt
  s.addText(slide.title, {
    x: 0.6,
    y: 0.45,
    w: SLIDE_WIDTH - 1.2,
    h: 0.5,
    fontSize: FONT_SIZES.title,
    fontFace: FONT_FACE,
    color: COLORS.text,
    bold: true,
  });

  // Key message — 14pt
  s.addText(slide.keyMessage, {
    x: 0.6,
    y: 0.95,
    w: SLIDE_WIDTH - 1.2,
    h: 0.35,
    fontSize: FONT_SIZES.keyMessage,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
  });

  // Subtle background behind chart area
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.5,
    y: 1.5,
    w: SLIDE_WIDTH - 1,
    h: SLIDE_HEIGHT - 2.2,
    fill: { color: 'F9FAFB' },
    rectRadius: 0.08,
  });

  // Chart area
  renderChartOnSlide(s, slide, {
    x: 0.6,
    y: 1.6,
    w: SLIDE_WIDTH - 1.2,
    h: SLIDE_HEIGHT - 2.4,
  });

  // Description
  if (slide.visual?.description) {
    s.addText(slide.visual.description, {
      x: 0.6,
      y: SLIDE_HEIGHT - 0.55,
      w: SLIDE_WIDTH - 1.8,
      h: 0.3,
      fontSize: FONT_SIZES.caption,
      fontFace: FONT_FACE,
      color: COLORS.textMuted,
      italic: true,
      align: 'center',
    });
  }

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

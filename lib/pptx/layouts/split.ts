import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, ACCENT_BAR_WIDTH, LINE_SPACING } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';
import { renderChartOnSlide } from '../chart-builder';

export function renderSplit(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  const textW = SLIDE_WIDTH * 0.52;
  const visualX = textW;
  const visualW = SLIDE_WIDTH - textW;

  // Right panel background — slightly stronger
  s.addShape(pptx.ShapeType.rect, {
    x: visualX,
    y: 0,
    w: visualW,
    h: SLIDE_HEIGHT,
    fill: { color: 'F1F5F9' },
  });

  // Divider line — thicker
  s.addShape(pptx.ShapeType.rect, {
    x: visualX,
    y: 0,
    w: 0.015,
    h: SLIDE_HEIGHT,
    fill: { color: COLORS.border },
  });

  // Left accent bar — 0.07
  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0.5,
    w: ACCENT_BAR_WIDTH,
    h: SLIDE_HEIGHT - 1,
    fill: { color: COLORS.primary },
  });

  // Slide number
  s.addText(String(slide.index + 1).padStart(2, '0'), {
    x: 0.6,
    y: 0.55,
    w: 0.5,
    h: 0.25,
    fontSize: 8,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
  });

  // Title — 20pt
  s.addText(slide.title, {
    x: 0.6,
    y: 0.85,
    w: textW - 0.9,
    h: 0.7,
    fontSize: FONT_SIZES.title,
    fontFace: FONT_FACE,
    color: COLORS.text,
    bold: true,
    valign: 'top',
  });

  // Key message
  s.addText(slide.keyMessage, {
    x: 0.6,
    y: 1.55,
    w: textW - 0.9,
    h: 0.5,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
    valign: 'top',
  });

  // Body bullets
  const startY = 2.2;
  slide.bodyContent.slice(0, 4).forEach((item, i) => {
    const y = startY + i * 0.55;
    // Bullet dot
    s.addShape(pptx.ShapeType.ellipse, {
      x: 0.65,
      y: y + 0.1,
      w: 0.08,
      h: 0.08,
      fill: { color: COLORS.primary },
    });
    s.addText(item, {
      x: 0.85,
      y,
      w: textW - 1.2,
      h: 0.45,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  });

  // Right panel: chart or image or placeholder
  if (slide.visual?.imageUrl) {
    s.addImage({
      path: slide.visual.imageUrl,
      x: visualX + 0.3,
      y: 0.5,
      w: visualW - 0.6,
      h: SLIDE_HEIGHT - 1,
      sizing: { type: 'contain', w: visualW - 0.6, h: SLIDE_HEIGHT - 1 },
    });
  } else if (slide.visual?.type === 'chart') {
    renderChartOnSlide(s, slide, {
      x: visualX + 0.3,
      y: 0.6,
      w: visualW - 0.6,
      h: SLIDE_HEIGHT - 1.2,
    });
  } else if (slide.visual?.description) {
    // Placeholder with description
    s.addShape(pptx.ShapeType.roundRect, {
      x: visualX + 0.5,
      y: 1.2,
      w: visualW - 1,
      h: 2.5,
      fill: { color: COLORS.primary, transparency: 92 },
      line: { color: COLORS.primary, width: 0.5, dashType: 'dash' },
      rectRadius: 0.1,
    });
    s.addText(slide.visual.description, {
      x: visualX + 0.5,
      y: 1.2,
      w: visualW - 1,
      h: 2.5,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: COLORS.textMuted,
      align: 'center',
      valign: 'middle',
    });
  }

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

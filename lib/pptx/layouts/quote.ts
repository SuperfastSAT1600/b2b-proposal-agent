import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, LINE_SPACING } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';

export function renderQuote(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: 'F5F7FC' };

  applyMasterTemplate(s, pptx, slideIndex);

  // Corner decorations — stronger at 50% and 40% transparency
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0,
    y: 0,
    w: 2,
    h: 2,
    fill: { color: COLORS.primary, transparency: 50 },
    rectRadius: 0,
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: SLIDE_WIDTH - 1.5,
    y: SLIDE_HEIGHT - 1.5,
    w: 1.5,
    h: 1.5,
    fill: { color: COLORS.primary, transparency: 60 },
    rectRadius: 0,
  });

  // Large quote marks — stronger at 40% transparency
  s.addText('\u201C', {
    x: 0.5,
    y: 0.3,
    w: 1,
    h: 1,
    fontSize: 60,
    fontFace: 'Georgia',
    color: COLORS.primary,
    transparency: 40,
  });
  s.addText('\u201D', {
    x: SLIDE_WIDTH - 1.5,
    y: SLIDE_HEIGHT - 1.5,
    w: 1,
    h: 1,
    fontSize: 60,
    fontFace: 'Georgia',
    color: COLORS.primary,
    transparency: 40,
  });

  // Quote icon circle
  s.addShape(pptx.ShapeType.ellipse, {
    x: SLIDE_WIDTH / 2 - 0.3,
    y: 1,
    w: 0.6,
    h: 0.6,
    fill: { color: COLORS.primary },
  });
  s.addText('\u275D', {
    x: SLIDE_WIDTH / 2 - 0.3,
    y: 1,
    w: 0.6,
    h: 0.6,
    fontSize: 16,
    color: COLORS.white,
    align: 'center',
    valign: 'middle',
  });

  // Quote text — Georgia font, relaxed line spacing
  s.addText('\u201C' + slide.title + '\u201D', {
    x: 1.2,
    y: 2,
    w: SLIDE_WIDTH - 2.4,
    h: 1.2,
    fontSize: FONT_SIZES.title,
    fontFace: 'Georgia',
    color: COLORS.text,
    bold: true,
    italic: true,
    align: 'center',
    valign: 'middle',
    lineSpacingMultiple: LINE_SPACING.relaxed,
  });

  // Key message
  s.addText(slide.keyMessage, {
    x: 1.5,
    y: 3.3,
    w: SLIDE_WIDTH - 3,
    h: 0.4,
    fontSize: FONT_SIZES.bodySmall,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
    align: 'center',
    valign: 'middle',
  });

  // Attribution (subtitle)
  if (slide.subtitle) {
    const lineW = 0.6;
    const centerX = SLIDE_WIDTH / 2;
    const attrY = 3.9;

    s.addShape(pptx.ShapeType.rect, {
      x: centerX - 1.5 - lineW,
      y: attrY + 0.12,
      w: lineW,
      h: 0.01,
      fill: { color: COLORS.textMuted },
    });
    s.addText(slide.subtitle, {
      x: centerX - 1.5,
      y: attrY,
      w: 3,
      h: 0.25,
      fontSize: FONT_SIZES.bodyLarge,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      bold: true,
      align: 'center',
      valign: 'middle',
    });
    s.addShape(pptx.ShapeType.rect, {
      x: centerX + 1.5,
      y: attrY + 0.12,
      w: lineW,
      h: 0.01,
      fill: { color: COLORS.textMuted },
    });
  }

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

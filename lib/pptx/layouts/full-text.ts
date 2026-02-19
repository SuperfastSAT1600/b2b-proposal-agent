import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, ACCENT_BAR_WIDTH, LINE_SPACING, SHADOW } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';

export function renderFullText(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  // Master template (top bar, bottom line, page number)
  applyMasterTemplate(s, pptx, slideIndex);

  // Left accent bar — 0.07 width
  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0.5,
    w: ACCENT_BAR_WIDTH,
    h: SLIDE_HEIGHT - 1,
    fill: { color: COLORS.primary },
  });

  // Slide number label
  s.addText(String(slide.index + 1).padStart(2, '0'), {
    x: 0.6,
    y: 0.5,
    w: 0.5,
    h: 0.3,
    fontSize: 9,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
  });

  // Title — 20pt
  s.addText(slide.title, {
    x: 0.6,
    y: 0.8,
    w: SLIDE_WIDTH - 1.4,
    h: 0.6,
    fontSize: FONT_SIZES.title,
    fontFace: FONT_FACE,
    color: COLORS.text,
    bold: true,
    valign: 'top',
  });

  // Subtitle
  if (slide.subtitle) {
    s.addText(slide.subtitle, {
      x: 0.6,
      y: 1.3,
      w: SLIDE_WIDTH - 1.4,
      h: 0.3,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: COLORS.textMuted,
    });
  }

  // Key message box — transparency 90 (more visible)
  s.addShape(pptx.ShapeType.rect, {
    x: 0.6,
    y: 1.6,
    w: SLIDE_WIDTH - 1.4,
    h: 0.5,
    fill: { color: COLORS.primary, transparency: 90 },
    rectRadius: 0.05,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: 0.6,
    y: 1.6,
    w: 0.04,
    h: 0.5,
    fill: { color: COLORS.primary },
  });
  s.addText(slide.keyMessage, {
    x: 0.8,
    y: 1.6,
    w: SLIDE_WIDTH - 1.7,
    h: 0.5,
    fontSize: FONT_SIZES.keyMessage,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
    valign: 'middle',
  });

  // Body content — numbered list with shadow
  const startY = 2.3;
  slide.bodyContent.forEach((item, i) => {
    const y = startY + i * 0.55;
    if (y > SLIDE_HEIGHT - 0.7) return;

    // Number box with subtle shadow
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y,
      w: 0.3,
      h: 0.3,
      fill: { color: 'F9FAFB' },
      line: { color: COLORS.border, width: 0.5 },
      rectRadius: 0.05,
      shadow: SHADOW.sm,
    });
    s.addText(String(i + 1), {
      x: 0.6,
      y,
      w: 0.3,
      h: 0.3,
      fontSize: 9,
      fontFace: FONT_FACE,
      color: COLORS.primary,
      bold: true,
      align: 'center',
      valign: 'middle',
    });

    // Item text
    s.addText(item, {
      x: 1.05,
      y,
      w: SLIDE_WIDTH - 1.9,
      h: 0.35,
      fontSize: FONT_SIZES.bodyLarge,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      valign: 'middle',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  });

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

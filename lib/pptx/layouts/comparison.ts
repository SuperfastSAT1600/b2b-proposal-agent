import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, SHADOW, LINE_SPACING } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';

export function renderComparison(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  const midpoint = Math.ceil(slide.bodyContent.length / 2);
  const leftCol = slide.bodyContent.slice(0, midpoint);
  const rightCol = slide.bodyContent.slice(midpoint);

  // Header - number
  s.addText(String(slide.index + 1).padStart(2, '0'), {
    x: 0.6,
    y: 0.35,
    w: 0.5,
    h: 0.25,
    fontSize: 8,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
    align: 'center',
  });

  // Title — 20pt
  s.addText(slide.title, {
    x: 0.6,
    y: 0.55,
    w: SLIDE_WIDTH - 1.2,
    h: 0.5,
    fontSize: FONT_SIZES.title,
    fontFace: FONT_FACE,
    color: COLORS.text,
    bold: true,
    align: 'center',
  });

  // Key message
  s.addText(slide.keyMessage, {
    x: 0.6,
    y: 1.0,
    w: SLIDE_WIDTH - 1.2,
    h: 0.3,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
    align: 'center',
  });

  const colW = (SLIDE_WIDTH - 2) / 2;
  const colY = 1.55;
  const colH = SLIDE_HEIGHT - 2.1;

  // LEFT COLUMN — "Problem" (red) with stronger shadow
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6,
    y: colY,
    w: colW,
    h: colH,
    fill: { color: COLORS.white },
    line: { color: 'FCA5A5', width: 1 },
    rectRadius: 0.1,
    shadow: SHADOW.md,
  });

  // Red header
  s.addShape(pptx.ShapeType.ellipse, {
    x: 0.8,
    y: colY + 0.15,
    w: 0.28,
    h: 0.28,
    fill: { color: COLORS.red },
  });
  s.addText('X', {
    x: 0.8,
    y: colY + 0.15,
    w: 0.28,
    h: 0.28,
    fontSize: 10,
    fontFace: FONT_FACE,
    color: COLORS.white,
    bold: true,
    align: 'center',
    valign: 'middle',
  });
  s.addText('\uD604\uC7AC \uBB38\uC81C', {
    x: 1.2,
    y: colY + 0.15,
    w: 1.5,
    h: 0.28,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.red,
    bold: true,
    valign: 'middle',
  });

  // Left items
  leftCol.forEach((item, i) => {
    const y = colY + 0.7 + i * 0.5;
    if (y + 0.4 > colY + colH) return;
    s.addShape(pptx.ShapeType.ellipse, {
      x: 0.8,
      y: y + 0.1,
      w: 0.06,
      h: 0.06,
      fill: { color: 'FCA5A5' },
    });
    s.addText(item, {
      x: 1.0,
      y,
      w: colW - 0.6,
      h: 0.4,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  });

  // CENTER ARROW — primary color
  const centerX = 0.6 + colW + 0.1;
  s.addShape(pptx.ShapeType.ellipse, {
    x: centerX,
    y: colY + colH / 2 - 0.2,
    w: 0.4,
    h: 0.4,
    fill: { color: COLORS.primary },
  });
  s.addText('\u2192', {
    x: centerX,
    y: colY + colH / 2 - 0.2,
    w: 0.4,
    h: 0.4,
    fontSize: 14,
    fontFace: FONT_FACE,
    color: COLORS.white,
    bold: true,
    align: 'center',
    valign: 'middle',
  });

  // RIGHT COLUMN — "Benefits" (green) with stronger shadow
  const rightX = 0.6 + colW + 0.6;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: colY,
    w: colW,
    h: colH,
    fill: { color: COLORS.white },
    line: { color: '6EE7B7', width: 1 },
    rectRadius: 0.1,
    shadow: SHADOW.md,
  });

  // Green header
  s.addShape(pptx.ShapeType.ellipse, {
    x: rightX + 0.2,
    y: colY + 0.15,
    w: 0.28,
    h: 0.28,
    fill: { color: COLORS.green },
  });
  s.addText('\u2713', {
    x: rightX + 0.2,
    y: colY + 0.15,
    w: 0.28,
    h: 0.28,
    fontSize: 10,
    fontFace: FONT_FACE,
    color: COLORS.white,
    bold: true,
    align: 'center',
    valign: 'middle',
  });
  s.addText('\uB3C4\uC785 \uD6A8\uACFC', {
    x: rightX + 0.6,
    y: colY + 0.15,
    w: 1.5,
    h: 0.28,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.green,
    bold: true,
    valign: 'middle',
  });

  // Right items
  rightCol.forEach((item, i) => {
    const y = colY + 0.7 + i * 0.5;
    if (y + 0.4 > colY + colH) return;
    s.addShape(pptx.ShapeType.ellipse, {
      x: rightX + 0.2,
      y: y + 0.1,
      w: 0.06,
      h: 0.06,
      fill: { color: '6EE7B7' },
    });
    s.addText(item, {
      x: rightX + 0.4,
      y,
      w: colW - 0.6,
      h: 0.4,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  });

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, GRID_COLORS, SHADOW, BORDER_RADIUS } from '../theme';
import { applyMasterTemplate, addSpeakerNotes } from '../utils';

// Unicode icons to replace Lucide icons in PPT
const GRID_ICONS = ['\uD83D\uDCA1', '\uD83C\uDFAF', '\u26A1', '\uD83D\uDEE1\uFE0F', '\uD83D\uDCC8', '\uD83D\uDD04', '\uD83C\uDF10', '\u2728'];

export function renderIconGrid(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  // Number
  s.addText(String(slide.index + 1).padStart(2, '0'), {
    x: 0.6,
    y: 0.35,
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
    y: 0.55,
    w: SLIDE_WIDTH - 1.2,
    h: 0.5,
    fontSize: FONT_SIZES.title,
    fontFace: FONT_FACE,
    color: COLORS.text,
    bold: true,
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
  });

  // Grid
  const cols = 2;
  const gridStartY = 1.55;
  const cardW = (SLIDE_WIDTH - 1.5) / cols;
  const cardH = 0.65;
  const gap = 0.15;

  slide.bodyContent.forEach((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 0.6 + col * (cardW + gap);
    const y = gridStartY + row * (cardH + gap);

    if (y + cardH > SLIDE_HEIGHT - 0.5) return;

    const color = GRID_COLORS[i % GRID_COLORS.length];

    // Card background with shadow
    s.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w: cardW,
      h: cardH,
      fill: { color: COLORS.white },
      line: { color: color.light, width: 1 },
      rectRadius: BORDER_RADIUS,
      shadow: SHADOW.sm,
    });

    // Icon circle
    s.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.12,
      y: y + (cardH - 0.35) / 2,
      w: 0.35,
      h: 0.35,
      fill: { color: color.main },
      rectRadius: 0.06,
    });
    s.addText(GRID_ICONS[i % GRID_ICONS.length], {
      x: x + 0.12,
      y: y + (cardH - 0.35) / 2,
      w: 0.35,
      h: 0.35,
      fontSize: 12,
      align: 'center',
      valign: 'middle',
    });

    // Text
    s.addText(item, {
      x: x + 0.58,
      y,
      w: cardW - 0.7,
      h: cardH,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      bold: true,
      valign: 'middle',
    });
  });

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

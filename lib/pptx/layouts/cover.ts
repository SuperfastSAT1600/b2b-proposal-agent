import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, ACCENT_BAR_WIDTH, LINE_SPACING } from '../theme';
import { addSpeakerNotes } from '../utils';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function renderCover(pptx: PptxGenJS, slide: Slide, _slideIndex: number) {
  const s = pptx.addSlide();

  // Dark navy background
  s.background = { color: COLORS.coverBg };

  // Right-side accent shape — visible at 40% transparency
  s.addShape(pptx.ShapeType.rect, {
    x: SLIDE_WIDTH * 0.45,
    y: 0,
    w: SLIDE_WIDTH * 0.55,
    h: SLIDE_HEIGHT,
    fill: { color: COLORS.white, transparency: 40 },
  });

  // Left accent bar — bold
  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: SLIDE_HEIGHT * 0.25,
    w: ACCENT_BAR_WIDTH,
    h: SLIDE_HEIGHT * 0.5,
    fill: { color: COLORS.primaryLight },
  });

  // "PROPOSAL" badge — stronger color
  s.addText('PROPOSAL', {
    x: 0.9,
    y: 0.8,
    w: 1.2,
    h: 0.3,
    fontSize: 9,
    fontFace: FONT_FACE,
    color: COLORS.primaryLight,
    bold: true,
    charSpacing: 2,
  });

  // Title — 32pt, 1.4 line spacing
  s.addText(slide.title, {
    x: 0.9,
    y: 1.3,
    w: SLIDE_WIDTH * 0.55,
    h: 1.8,
    fontSize: FONT_SIZES.coverTitle,
    fontFace: FONT_FACE,
    color: COLORS.white,
    bold: true,
    valign: 'top',
    lineSpacingMultiple: LINE_SPACING.normal,
  });

  // Subtitle
  if (slide.subtitle) {
    s.addText(slide.subtitle, {
      x: 0.9,
      y: 3.2,
      w: SLIDE_WIDTH * 0.55,
      h: 0.6,
      fontSize: FONT_SIZES.subtitle,
      fontFace: FONT_FACE,
      color: COLORS.primaryLight,
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  }

  // Key message at bottom
  if (slide.keyMessage) {
    // Separator line — visible at 50% transparency
    s.addShape(pptx.ShapeType.rect, {
      x: 0.9,
      y: 4.2,
      w: SLIDE_WIDTH * 0.45,
      h: 0.01,
      fill: { color: COLORS.white, transparency: 50 },
    });

    s.addText(slide.keyMessage, {
      x: 0.9,
      y: 4.35,
      w: SLIDE_WIDTH * 0.55,
      h: 0.6,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: '8899BB',
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  }

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

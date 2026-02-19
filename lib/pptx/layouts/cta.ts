import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, SLIDE_HEIGHT, LINE_SPACING, SHADOW } from '../theme';
import { addSpeakerNotes } from '../utils';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function renderCTA(pptx: PptxGenJS, slide: Slide, _slideIndex: number) {
  const s = pptx.addSlide();

  // Dark navy background
  s.background = { color: COLORS.ctaBg };

  // Accent glow shapes — visible at 35-45% transparency
  s.addShape(pptx.ShapeType.ellipse, {
    x: SLIDE_WIDTH * 0.6,
    y: -0.5,
    w: 3,
    h: 3,
    fill: { color: COLORS.primary, transparency: 35 },
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: -0.5,
    y: SLIDE_HEIGHT - 2,
    w: 2.5,
    h: 2.5,
    fill: { color: COLORS.primaryLight, transparency: 45 },
  });

  // Title — 26pt, centered, no sparkle emoji
  s.addText(slide.title, {
    x: 1,
    y: 1.2,
    w: SLIDE_WIDTH - 2,
    h: 1,
    fontSize: FONT_SIZES.ctaTitle,
    fontFace: FONT_FACE,
    color: COLORS.white,
    bold: true,
    align: 'center',
    valign: 'middle',
    lineSpacingMultiple: LINE_SPACING.normal,
  });

  // Key message
  s.addText(slide.keyMessage, {
    x: 1.5,
    y: 2.3,
    w: SLIDE_WIDTH - 3,
    h: 0.6,
    fontSize: FONT_SIZES.subtitle,
    fontFace: FONT_FACE,
    color: COLORS.primaryLight,
    align: 'center',
    valign: 'middle',
    lineSpacingMultiple: LINE_SPACING.normal,
  });

  // Body content
  if (slide.bodyContent.length > 0) {
    const bodyText = slide.bodyContent.join('\n');
    s.addText(bodyText, {
      x: 1.5,
      y: 3.1,
      w: SLIDE_WIDTH - 3,
      h: 0.8,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: '8899BB',
      align: 'center',
      valign: 'top',
      lineSpacingMultiple: LINE_SPACING.normal,
    });
  }

  // CTA Button with stronger shadow
  const btnW = 2.5;
  const btnH = 0.45;
  s.addShape(pptx.ShapeType.roundRect, {
    x: SLIDE_WIDTH / 2 - btnW / 2,
    y: SLIDE_HEIGHT - 1.2,
    w: btnW,
    h: btnH,
    fill: { color: COLORS.white },
    rectRadius: 0.2,
    shadow: SHADOW.lg,
  });
  s.addText(slide.subtitle || '\uC9C0\uAE08 \uC2DC\uC791\uD558\uAE30  \u2192', {
    x: SLIDE_WIDTH / 2 - btnW / 2,
    y: SLIDE_HEIGHT - 1.2,
    w: btnW,
    h: btnH,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.primaryDark,
    bold: true,
    align: 'center',
    valign: 'middle',
  });

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

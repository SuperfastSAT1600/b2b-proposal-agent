import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, NODE_COLORS, SHADOW } from '../theme';
import { applyMasterTemplate, addSpeakerNotes, truncateText } from '../utils';

export function renderTimeline(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  const items = slide.bodyContent.slice(0, 6);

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

  // Key message
  s.addText(slide.keyMessage, {
    x: 0.6,
    y: 0.95,
    w: SLIDE_WIDTH - 1.2,
    h: 0.35,
    fontSize: FONT_SIZES.body,
    fontFace: FONT_FACE,
    color: COLORS.primary,
    bold: true,
  });

  if (items.length === 0) return s;

  const lineY = 2.7;
  const startX = 0.9;
  const endX = SLIDE_WIDTH - 0.9;
  const lineW = endX - startX;

  // Connector line — stronger
  s.addShape(pptx.ShapeType.rect, {
    x: startX,
    y: lineY,
    w: lineW,
    h: 0.04,
    fill: { color: COLORS.accentLighter },
  });

  const spacing = lineW / (items.length);
  items.forEach((item, i) => {
    const cx = startX + spacing * (i + 0.5);
    const color = NODE_COLORS[i % NODE_COLORS.length];
    const nodeR = 0.22;

    // Circle node
    s.addShape(pptx.ShapeType.ellipse, {
      x: cx - nodeR,
      y: lineY - nodeR + 0.02,
      w: nodeR * 2,
      h: nodeR * 2,
      fill: { color: color.main },
    });
    s.addText(String(i + 1), {
      x: cx - nodeR,
      y: lineY - nodeR + 0.02,
      w: nodeR * 2,
      h: nodeR * 2,
      fontSize: 10,
      fontFace: FONT_FACE,
      color: COLORS.white,
      bold: true,
      align: 'center',
      valign: 'middle',
    });

    // Label card below with shadow
    const labelW = spacing - 0.15;
    s.addShape(pptx.ShapeType.roundRect, {
      x: cx - labelW / 2,
      y: lineY + 0.4,
      w: labelW,
      h: 0.65,
      fill: { color: color.light },
      line: { color: color.main, width: 0.5 },
      rectRadius: 0.05,
      shadow: SHADOW.sm,
    });
    s.addText(truncateText(item, 30), {
      x: cx - labelW / 2,
      y: lineY + 0.4,
      w: labelW,
      h: 0.65,
      fontSize: FONT_SIZES.caption,
      fontFace: FONT_FACE,
      color: color.main,
      bold: true,
      align: 'center',
      valign: 'middle',
    });
  });

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

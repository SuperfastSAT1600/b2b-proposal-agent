import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { COLORS, FONT_FACE, FONT_SIZES, SLIDE_WIDTH, NODE_COLORS, SHADOW } from '../theme';
import { applyMasterTemplate, addSpeakerNotes, truncateText } from '../utils';

function renderFlowDiagram(s: PptxGenJS.Slide, pptx: PptxGenJS, items: string[]) {
  const count = items.length;
  const nodeW = 1.4;
  const gap = 0.3;
  const totalW = count * nodeW + (count - 1) * gap;
  const startX = (SLIDE_WIDTH - totalW) / 2;
  const centerY = 2.8;

  items.forEach((item, i) => {
    const x = startX + i * (nodeW + gap);
    const color = NODE_COLORS[i % NODE_COLORS.length];

    // Circle
    s.addShape(pptx.ShapeType.ellipse, {
      x: x + nodeW / 2 - 0.22,
      y: centerY - 0.22,
      w: 0.44,
      h: 0.44,
      fill: { color: color.main },
    });
    s.addText(String(i + 1), {
      x: x + nodeW / 2 - 0.22,
      y: centerY - 0.22,
      w: 0.44,
      h: 0.44,
      fontSize: 11,
      fontFace: FONT_FACE,
      color: COLORS.white,
      bold: true,
      align: 'center',
      valign: 'middle',
    });

    // Label card with shadow
    s.addShape(pptx.ShapeType.roundRect, {
      x,
      y: centerY + 0.4,
      w: nodeW,
      h: 0.6,
      fill: { color: color.light },
      line: { color: color.main, width: 0.5 },
      rectRadius: 0.05,
      shadow: SHADOW.sm,
    });
    s.addText(truncateText(item, 25), {
      x,
      y: centerY + 0.4,
      w: nodeW,
      h: 0.6,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: color.main,
      bold: true,
      align: 'center',
      valign: 'middle',
    });

    // Arrow
    if (i < count - 1) {
      s.addText('\u2192', {
        x: x + nodeW,
        y: centerY - 0.15,
        w: gap,
        h: 0.3,
        fontSize: 14,
        fontFace: FONT_FACE,
        color: COLORS.textMuted,
        align: 'center',
        valign: 'middle',
      });
    }
  });
}

function renderLayeredDiagram(s: PptxGenJS.Slide, pptx: PptxGenJS, items: string[]) {
  const startY = 1.8;
  const layerH = 0.55;
  const gap = 0.15;

  items.forEach((item, i) => {
    const widthPct = 0.95 - i * 0.06;
    const w = (SLIDE_WIDTH - 1.2) * widthPct;
    const x = (SLIDE_WIDTH - w) / 2;
    const y = startY + i * (layerH + gap);
    const color = NODE_COLORS[i % NODE_COLORS.length];

    s.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w,
      h: layerH,
      fill: { color: color.light },
      line: { color: color.main, width: 0.5 },
      rectRadius: 0.05,
      shadow: SHADOW.sm,
    });

    // Number circle
    s.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.15,
      y: y + (layerH - 0.28) / 2,
      w: 0.28,
      h: 0.28,
      fill: { color: color.main },
    });
    s.addText(String(i + 1), {
      x: x + 0.15,
      y: y + (layerH - 0.28) / 2,
      w: 0.28,
      h: 0.28,
      fontSize: 9,
      fontFace: FONT_FACE,
      color: COLORS.white,
      bold: true,
      align: 'center',
      valign: 'middle',
    });

    s.addText(item, {
      x: x + 0.55,
      y,
      w: w - 0.7,
      h: layerH,
      fontSize: FONT_SIZES.body,
      fontFace: FONT_FACE,
      color: color.main,
      bold: true,
      valign: 'middle',
    });

    // Arrow down between layers
    if (i < items.length - 1) {
      s.addText('\u2193', {
        x: SLIDE_WIDTH / 2 - 0.15,
        y: y + layerH - 0.05,
        w: 0.3,
        h: gap + 0.1,
        fontSize: 12,
        fontFace: FONT_FACE,
        color: COLORS.textMuted,
        align: 'center',
        valign: 'middle',
      });
    }
  });
}

function renderHubDiagram(s: PptxGenJS.Slide, pptx: PptxGenJS, items: string[]) {
  const cx = SLIDE_WIDTH / 2;
  const cy = 3.2;
  const hubR = 0.4;

  // Central hub
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - hubR,
    y: cy - hubR,
    w: hubR * 2,
    h: hubR * 2,
    fill: { color: COLORS.primary },
  });
  s.addText('\u2B50', {
    x: cx - hubR,
    y: cy - hubR,
    w: hubR * 2,
    h: hubR * 2,
    fontSize: 16,
    align: 'center',
    valign: 'middle',
  });

  const radius = 1.6;
  items.forEach((item, i) => {
    const angle = (i * 360) / items.length - 90;
    const rad = (angle * Math.PI) / 180;
    const nx = cx + Math.cos(rad) * radius;
    const ny = cy + Math.sin(rad) * (radius * 0.7);
    const color = NODE_COLORS[i % NODE_COLORS.length];
    const labelW = 1.5;

    // Connector line — stronger
    const dx = nx - cx;
    const dy = ny - cy;
    s.addShape(pptx.ShapeType.line, {
      x: Math.min(cx, nx),
      y: Math.min(cy, ny),
      w: Math.abs(dx),
      h: Math.abs(dy),
      flipH: dx < 0,
      flipV: dy < 0,
      line: { color: COLORS.accentLighter, width: 1.5, dashType: 'dash' },
    });

    // Node label with shadow
    s.addShape(pptx.ShapeType.roundRect, {
      x: nx - labelW / 2,
      y: ny - 0.2,
      w: labelW,
      h: 0.4,
      fill: { color: COLORS.white },
      line: { color: color.main, width: 0.5 },
      rectRadius: 0.05,
      shadow: SHADOW.sm,
    });
    s.addText(truncateText(item, 18), {
      x: nx - labelW / 2,
      y: ny - 0.2,
      w: labelW,
      h: 0.4,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: color.main,
      bold: true,
      align: 'center',
      valign: 'middle',
    });
  });
}

export function renderDiagram(pptx: PptxGenJS, slide: Slide, slideIndex: number) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.white };

  applyMasterTemplate(s, pptx, slideIndex);

  const diagramType = slide.visual?.diagramType?.toLowerCase() || 'flow';
  const items = slide.bodyContent.slice(0, 5);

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

  const isHub = diagramType.includes('hub') || diagramType.includes('radial');
  const isLayered = diagramType.includes('layer') || diagramType.includes('stack');

  if (items.length > 0) {
    if (isHub) {
      renderHubDiagram(s, pptx, items);
    } else if (isLayered || items.length > 4) {
      renderLayeredDiagram(s, pptx, items);
    } else {
      renderFlowDiagram(s, pptx, items);
    }
  }

  addSpeakerNotes(s, slide.speakerNotes);
  return s;
}

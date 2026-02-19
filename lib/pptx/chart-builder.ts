import PptxGenJS from 'pptxgenjs';
import { Slide } from '@/types/slide';
import { CHART_COLORS, PIE_COLORS, COLORS, FONT_FACE, FONT_SIZES } from './theme';
import { generateBarData, generatePieData } from './utils';

interface ChartArea {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function renderChartOnSlide(
  s: PptxGenJS.Slide,
  slide: Slide,
  area: ChartArea,
  pptx?: PptxGenJS,
) {
  const chartType = slide.visual?.chartType?.toLowerCase() || 'bar';
  const items = slide.bodyContent.length > 0 ? slide.bodyContent : ['항목 1', '항목 2', '항목 3'];

  if (chartType.includes('pie') || chartType.includes('donut')) {
    renderPieChart(s, items, area, pptx);
  } else {
    renderBarChart(s, items, area);
  }
}

function renderBarChart(s: PptxGenJS.Slide, items: string[], area: ChartArea) {
  const data = generateBarData(items);

  s.addChart(
    'bar' as unknown as PptxGenJS.CHART_NAME,
    [{
      name: 'Values',
      labels: data.map(d => d.name),
      values: data.map(d => d.value),
    }],
    {
      x: area.x,
      y: area.y,
      w: area.w,
      h: area.h,
      showTitle: false,
      showValue: true,
      catAxisOrientation: 'minMax',
      valAxisOrientation: 'minMax',
      chartColors: CHART_COLORS,
      catGridLine: { style: 'none' } as PptxGenJS.OptsChartGridLine,
      valGridLine: { color: 'E5E5E5', style: 'solid', size: 0.3 } as PptxGenJS.OptsChartGridLine,
      catAxisLabelColor: COLORS.textLight,
      catAxisLabelFontSize: 9,
      valAxisLabelColor: COLORS.textMuted,
      valAxisLabelFontSize: 8,
      showLegend: false,
      barGapWidthPct: 60,
    },
  );
}

function renderPieChart(s: PptxGenJS.Slide, items: string[], area: ChartArea, pptx?: PptxGenJS) {
  const data = generatePieData(items);

  const chartW = area.w * 0.55;
  const legendX = area.x + chartW;
  const legendW = area.w - chartW;

  s.addChart(
    'pie' as unknown as PptxGenJS.CHART_NAME,
    [{
      name: 'Values',
      labels: data.map(d => d.name),
      values: data.map(d => d.value),
    }],
    {
      x: area.x,
      y: area.y,
      w: chartW,
      h: area.h,
      showTitle: false,
      showPercent: true,
      showLegend: false,
      chartColors: PIE_COLORS,
      dataLabelFontSize: 8,
      dataLabelColor: COLORS.white,
    },
  );

  // Manual legend
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) return;

  data.forEach((d, i) => {
    const y = area.y + 0.3 + i * 0.45;
    if (y + 0.3 > area.y + area.h) return;

    const shapeType = pptx?.ShapeType?.roundRect || ('roundRect' as unknown as PptxGenJS.ShapeType);
    s.addShape(shapeType, {
      x: legendX + 0.1,
      y: y + 0.05,
      w: 0.15,
      h: 0.15,
      fill: { color: PIE_COLORS[i % PIE_COLORS.length] },
      rectRadius: 0.02,
    });

    const pct = Math.round((d.value / total) * 100);
    s.addText(d.name + '  ' + pct + '%', {
      x: legendX + 0.35,
      y,
      w: legendW - 0.5,
      h: 0.25,
      fontSize: FONT_SIZES.bodySmall,
      fontFace: FONT_FACE,
      color: COLORS.textLight,
      valign: 'middle',
    });
  });
}

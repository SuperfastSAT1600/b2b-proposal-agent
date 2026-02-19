export type SlideType =
  | 'cover'
  | 'agenda'
  | 'problem'
  | 'market-context'
  | 'pain-points'
  | 'solution-overview'
  | 'solution-detail'
  | 'how-it-works'
  | 'features'
  | 'case-study'
  | 'comparison'
  | 'timeline'
  | 'pricing'
  | 'team'
  | 'cta';

export type SlideLayout =
  | 'cover'
  | 'full-text'
  | 'split-text-visual'
  | 'comparison-columns'
  | 'diagram'
  | 'timeline'
  | 'data-chart'
  | 'cta'
  | 'icon-grid'
  | 'quote';

export type ImageStatus = 'idle' | 'generating' | 'done' | 'error';

export interface SlideVisual {
  type: 'chart' | 'diagram' | 'icon' | 'image';
  description: string;
  chartType?: string;
  diagramType?: string;
  imageUrl?: string;
  imageStatus?: ImageStatus;
}

export interface Slide {
  id: string;
  index: number;
  type: SlideType;
  layout: SlideLayout;
  title: string;
  subtitle?: string;
  keyMessage: string;
  bodyContent: string[];
  visual?: SlideVisual;
  speakerNotes?: string;
  designNotes?: string;
}

export const SLIDE_TYPE_LABELS: Record<SlideType, string> = {
  cover: '표지',
  agenda: '목차',
  problem: '문제 정의',
  'market-context': '시장 현황',
  'pain-points': '고객 고충',
  'solution-overview': '솔루션 개요',
  'solution-detail': '솔루션 상세',
  'how-it-works': '작동 방식',
  features: '주요 기능',
  'case-study': '사례 연구',
  comparison: '비교 분석',
  timeline: '타임라인',
  pricing: '가격 정책',
  team: '팀 소개',
  cta: 'CTA',
};

export const SLIDE_TYPE_ICONS: Record<SlideType, string> = {
  cover: '📋',
  agenda: '📑',
  problem: '⚠️',
  'market-context': '📊',
  'pain-points': '😣',
  'solution-overview': '💡',
  'solution-detail': '🔍',
  'how-it-works': '⚙️',
  features: '✨',
  'case-study': '📈',
  comparison: '⚖️',
  timeline: '🗓️',
  pricing: '💰',
  team: '👥',
  cta: '🎯',
};

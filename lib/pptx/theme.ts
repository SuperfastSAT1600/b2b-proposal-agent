// Design system constants for PPT generation
// Navy-based corporate palette with modular type scale (1.25x)

export const SLIDE_WIDTH = 10; // inches (16:9 at 10x5.625)
export const SLIDE_HEIGHT = 5.625;

export const FONT_FACE = 'Pretendard';

export const COLORS = {
  // Primary palette — navy-based corporate
  primary: '2D4B8E',
  primaryLight: '4A90D9',
  primaryDark: '1B2A4A',
  accentWarm: 'E8833A',

  // Backward-compatible aliases
  accent: '2D4B8E',
  accentDark: '1F3668',
  accentLight: '4A90D9',
  accentLighter: '7AB3E0',
  accentLightest: 'D1E4F2',

  // Cover/CTA dark backgrounds
  coverBg: '1B2A4A',
  coverBgMid: '243660',
  coverBgEnd: '2D4B8E',
  ctaBg: '1B2A4A',
  ctaBgMid: '1F3355',

  // Light theme (slide body)
  white: 'FFFFFF',
  bg: 'F9FAFB',
  text: '333333',
  textLight: '666666',
  textMuted: '999999',
  border: 'E5E7EB',

  // Semantic
  red: 'EF4444',
  redLight: 'FEF2F2',
  green: '10B981',
  greenLight: 'ECFDF5',
  yellow: 'F59E0B',
} as const;

// 3-color palette for diagrams/timelines (professional, not rainbow)
export const NODE_COLORS = [
  { main: COLORS.primary, light: 'E8EFF8' },
  { main: COLORS.primaryLight, light: 'EBF4FB' },
  { main: COLORS.accentWarm, light: 'FDF0E6' },
];

export const GRID_COLORS = [
  { main: COLORS.primary, light: 'E8EFF8' },
  { main: COLORS.primaryLight, light: 'EBF4FB' },
  { main: COLORS.accentWarm, light: 'FDF0E6' },
];

// Navy scale for charts
export const CHART_COLORS = ['2D4B8E', '4A90D9', '7AB3E0', 'A8CCE8', 'D1E4F2'];
export const PIE_COLORS = ['2D4B8E', '4A90D9', 'E8833A', '7AB3E0', 'A8CCE8'];

export const MARGINS = {
  slide: { left: 0.8, top: 0.6, right: 0.8, bottom: 0.5 },
  content: { left: 0.9, top: 0.9, right: 0.8, bottom: 0.5 },
} as const;

// 1.25x modular type scale
export const FONT_SIZES = {
  slideNumber: 7,
  caption: 8,
  bodySmall: 9,
  body: 11,
  bodyLarge: 12,
  subtitle: 14,
  keyMessage: 14,
  title: 20,
  coverTitle: 32,
  ctaTitle: 26,
} as const;

// Design tokens
export const LINE_SPACING = {
  tight: 1.2,
  normal: 1.4,
  relaxed: 1.6,
} as const;

export const ACCENT_BAR_WIDTH = 0.07;
export const BORDER_RADIUS = 0.08;

export const SHADOW = {
  sm: { type: 'outer' as const, blur: 4, offset: 1, color: '000000', opacity: 0.15 },
  md: { type: 'outer' as const, blur: 6, offset: 2, color: '000000', opacity: 0.25 },
  lg: { type: 'outer' as const, blur: 8, offset: 3, color: '000000', opacity: 0.35 },
} as const;

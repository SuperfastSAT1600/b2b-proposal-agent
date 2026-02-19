import { Slide } from '@/types/slide';

export interface ExportOptions {
  title?: string;
  author?: string;
  company?: string;
  subject?: string;
  includeNotes?: boolean;
}

export async function generatePptx(
  slides: Slide[],
  options: ExportOptions = {},
): Promise<Blob> {
  if (slides.length === 0) {
    throw new Error('내보낼 슬라이드가 없습니다.');
  }

  // Dynamic import to avoid webpack bundling node: protocol modules
  const PptxGenJS = (await import('pptxgenjs')).default;
  const { renderSlide } = await import('./slide-renderer');
  const { SLIDE_WIDTH, SLIDE_HEIGHT } = await import('./theme');

  const pptx = new PptxGenJS();

  pptx.title = options.title || '제안서';
  pptx.author = options.author || '';
  pptx.company = options.company || '';
  pptx.subject = options.subject || 'B2B Proposal';

  pptx.defineLayout({ name: 'WIDESCREEN', width: SLIDE_WIDTH, height: SLIDE_HEIGHT });
  pptx.layout = 'WIDESCREEN';

  const includeNotes = options.includeNotes !== false; // default true
  slides.forEach((slide, i) => {
    renderSlide(pptx, slide, { includeNotes, slideIndex: i });
  });

  const blob = await pptx.write({ outputType: 'blob' }) as Blob;
  return blob;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  try {
    a.click();
  } finally {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

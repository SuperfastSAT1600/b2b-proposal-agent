'use client';

import { useState, useCallback } from 'react';
import { FileText, Presentation, X, Loader2, AlertCircle } from 'lucide-react';
import { Slide } from '@/types/slide';
import { downloadBlob } from '@/lib/pptx';
import type { ExportOptions } from '@/lib/pptx';

interface ExportPanelProps {
  slides: Slide[];
  onClose: () => void;
  slideContainerRef?: React.RefObject<HTMLDivElement>;
}

export default function ExportPanel({ slides, onClose, slideContainerRef }: ExportPanelProps) {
  const [exporting, setExporting] = useState<'pptx' | 'pdf' | null>(null);
  const [company, setCompany] = useState('');
  const [author, setAuthor] = useState('');
  const [includeNotes, setIncludeNotes] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handlePptxExport = useCallback(async () => {
    if (slides.length === 0) return;
    setExporting('pptx');
    setError(null);
    try {
      const { generatePptx } = await import('@/lib/pptx');
      const options: ExportOptions = {
        title: slides[0]?.title || '제안서',
        company,
        author,
        includeNotes,
      };
      const blob = await generatePptx(slides, options);
      const filename = (company || '제안서') + '_proposal.pptx';
      downloadBlob(blob, filename);
    } catch (err) {
      console.error('PPT export failed:', err);
      setError('PPT 내보내기에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setExporting(null);
    }
  }, [slides, company, author, includeNotes]);

  const handlePdfExport = useCallback(async () => {
    if (slides.length === 0) return;
    setExporting('pdf');
    setError(null);
    try {
      const { generatePdf } = await import('@/lib/pdf');

      const container = slideContainerRef?.current;
      if (!container) {
        setError('PDF 렌더링 컨테이너를 찾을 수 없습니다.');
        setExporting(null);
        return;
      }

      const slideEls = Array.from(container.querySelectorAll('[data-slide-export]')) as HTMLElement[];
      if (slideEls.length === 0) {
        setError('렌더링된 슬라이드가 없습니다.');
        setExporting(null);
        return;
      }

      const blob = await generatePdf(slideEls, {
        title: slides[0]?.title || '제안서',
        quality: 2,
      });
      const filename = (company || '제안서') + '_proposal.pdf';
      downloadBlob(blob, filename);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      console.error('PDF export failed:', err);
      setError('PDF 내보내기에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setExporting(null);
    }
  }, [slides, company, slideContainerRef]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl w-full max-w-md p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">제안서 내보내기</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-5">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">회사명</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="예: 주식회사 테크솔루션"
              className="w-full px-3 py-2 text-sm bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">작성자</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="예: 홍길동"
              className="w-full px-3 py-2 text-sm bg-[var(--bg-input)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNotes}
              onChange={(e) => setIncludeNotes(e.target.checked)}
              className="rounded border-[var(--border)] accent-[var(--accent)]"
            />
            <span className="text-xs text-[var(--text-secondary)]">발표자 노트 포함</span>
          </label>
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
            <p className="text-xs text-red-400">{error}</p>
          </div>
        )}

        {/* Export buttons */}
        <div className="space-y-2">
          <button
            onClick={handlePptxExport}
            disabled={exporting !== null || slides.length === 0}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all"
          >
            {exporting === 'pptx' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Presentation className="w-4 h-4" />
            )}
            {exporting === 'pptx' ? 'PPT 생성 중...' : 'PowerPoint (.pptx) 다운로드'}
          </button>
          <button
            onClick={handlePdfExport}
            disabled={exporting !== null || slides.length === 0}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-tertiary)] hover:bg-[var(--border)] disabled:opacity-50 border border-[var(--border)] text-[var(--text-primary)] rounded-xl text-sm font-medium transition-all"
          >
            {exporting === 'pdf' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileText className="w-4 h-4" />
            )}
            {exporting === 'pdf' ? 'PDF 생성 중...' : 'PDF 다운로드'}
          </button>
        </div>

        {/* Info */}
        <p className="mt-4 text-[10px] text-[var(--text-muted)] text-center">
          PPT: 텍스트 편집 가능 · PDF: 미리보기와 동일한 결과물
        </p>
        <p className="mt-1 text-[10px] text-[var(--text-muted)] text-center">
          {slides.length}개 슬라이드
        </p>
      </div>
    </div>
  );
}

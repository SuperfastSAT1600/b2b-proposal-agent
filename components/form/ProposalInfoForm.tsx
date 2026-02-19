'use client';

import { useState, FormEvent } from 'react';
import { z } from 'zod';
import { ProposalInfo } from '@/types/proposal';
import FileUpload from './FileUpload';

const proposalSchema = z.object({
  purpose: z.string().min(5, '제안 목적을 5자 이상 입력해주세요.'),
  targetCompany: z.string().min(1, '대상 기업을 입력해주세요.'),
  targetIndustry: z.string().min(1, '대상 산업을 입력해주세요.'),
  product: z.string().min(2, '제품/서비스를 입력해주세요.'),
  differentiator: z.string().min(5, '핵심 차별점을 5자 이상 입력해주세요.'),
  additionalContext: z.string().optional(),
});

interface ProposalInfoFormProps {
  onSubmit: (info: ProposalInfo) => void;
  initialData?: ProposalInfo | null;
}

const FIELDS = [
  { key: 'purpose' as const, label: '제안 목적', placeholder: '예: 디지털 전환 컨설팅 서비스 도입 제안', rows: 2 },
  { key: 'targetCompany' as const, label: '대상 기업', placeholder: '예: 삼성전자, 중견 제조업체' },
  { key: 'targetIndustry' as const, label: '대상 산업', placeholder: '예: 반도체, 이커머스, 교육' },
  { key: 'product' as const, label: '제품/서비스', placeholder: '예: AI 기반 공정 최적화 솔루션', rows: 2 },
  { key: 'differentiator' as const, label: '핵심 차별점', placeholder: '예: 업계 유일 실시간 데이터 분석, 30% 비용 절감 실증', rows: 2 },
  { key: 'additionalContext' as const, label: '추가 맥락 (선택)', placeholder: '예: 경쟁 PT 상황, 의사결정자 특성, 특별한 요구사항 등', rows: 3 },
];

export default function ProposalInfoForm({ onSubmit, initialData }: ProposalInfoFormProps) {
  const [form, setForm] = useState({
    purpose: initialData?.purpose || '',
    targetCompany: initialData?.targetCompany || '',
    targetIndustry: initialData?.targetIndustry || '',
    product: initialData?.product || '',
    differentiator: initialData?.differentiator || '',
    additionalContext: initialData?.additionalContext || '',
  });
  const [pdfFiles, setPdfFiles] = useState<{ fileName: string; text: string }[]>(initialData?.uploadedPdfTexts || []);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = proposalSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    onSubmit({ ...result.data, uploadedPdfTexts: pdfFiles.length > 0 ? pdfFiles : undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {FIELDS.map(({ key, label, placeholder, rows }) => (
        <div key={key} className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--text-secondary)]">
            {label}
          </label>
          {rows ? (
            <textarea
              value={form[key]}
              onChange={(e) => {
                setForm((f) => ({ ...f, [key]: e.target.value }));
                if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
              }}
              placeholder={placeholder}
              rows={rows}
              className="w-full px-4 py-3 bg-[var(--bg-input)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all resize-none"
            />
          ) : (
            <input
              type="text"
              value={form[key]}
              onChange={(e) => {
                setForm((f) => ({ ...f, [key]: e.target.value }));
                if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
              }}
              placeholder={placeholder}
              className="w-full px-4 py-3 bg-[var(--bg-input)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
            />
          )}
          {errors[key] && (
            <p className="text-xs text-[var(--danger)]">{errors[key]}</p>
          )}
        </div>
      ))}

      <FileUpload onFilesChanged={setPdfFiles} initialFiles={pdfFiles} />

      <button
        type="submit"
        className="w-full py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-xl font-medium text-sm transition-all hover:shadow-lg hover:shadow-[var(--accent-glow)] active:scale-[0.99]"
      >
        다음: 전략 수립 →
      </button>
    </form>
  );
}

export interface ProposalInfo {
  purpose: string;
  targetCompany: string;
  targetIndustry: string;
  product: string;
  differentiator: string;
  additionalContext?: string;
  uploadedPdfTexts?: { fileName: string; text: string }[];
}

export const PROPOSAL_INFO_LABELS: Record<keyof Omit<ProposalInfo, 'uploadedPdfTexts'>, string> = {
  purpose: '제안 목적',
  targetCompany: '대상 기업',
  targetIndustry: '대상 산업',
  product: '제품/서비스',
  differentiator: '핵심 차별점',
  additionalContext: '추가 맥락',
};

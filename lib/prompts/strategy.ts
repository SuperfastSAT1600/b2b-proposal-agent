import { ProposalInfo } from '@/types/proposal';

export function buildStrategyPrompt(info: ProposalInfo): string {
  return `사용자가 B2B 제안서를 준비하고 있습니다. 아래 정보를 바탕으로 스토리텔링 전략을 수립해주세요.

## 제안 정보
- 제안 목적: ${info.purpose}
- 대상 기업: ${info.targetCompany}
- 대상 산업: ${info.targetIndustry}
- 제품/서비스: ${info.product}
- 핵심 차별점: ${info.differentiator}
${info.additionalContext ? `- 추가 맥락: ${info.additionalContext}` : ''}
${info.uploadedPdfTexts?.length ? `\n## 참고 자료 (PDF ${info.uploadedPdfTexts.length}개)\n${info.uploadedPdfTexts.map((f, i) => `### ${i + 1}. ${f.fileName}\n${f.text.slice(0, 2000)}`).join('\n\n')}` : ''}

## 전략 수립 가이드

**스토리텔링 프레임워크 (문제→해결→비전)**를 사용하여:

1. **문제(Problem)**: 대상 기업이 겪고 있을 핵심 문제와 고충점을 3-5개 도출
2. **해결(Solution)**: 우리 제품/서비스가 어떻게 이 문제를 해결하는지 가치 제안 3-5개
3. **비전(Vision)**: 도입 후 기대 효과와 미래 비전, 명확한 CTA

대화를 통해 전략을 구체화하겠습니다. 먼저 문제 정의부터 시작하겠습니다.

각 단계에서 구체적인 질문을 하며 전략을 발전시켜 주세요.
사용자의 답변을 바탕으로 전략을 점진적으로 구체화합니다.

전략이 충분히 구체화되면, 반드시 아래 JSON 형식으로 최종 전략을 제시해주세요:

\`\`\`json:strategy
{
  "framework": {
    "problem": {
      "headline": "문제 한 줄 요약",
      "painPoints": ["고충점1", "고충점2", "고충점3"],
      "marketContext": "시장 맥락 설명"
    },
    "solution": {
      "headline": "솔루션 한 줄 요약",
      "valueProps": ["가치제안1", "가치제안2", "가치제안3"],
      "howItWorks": "작동 방식 설명"
    },
    "vision": {
      "headline": "비전 한 줄 요약",
      "outcomes": ["기대효과1", "기대효과2", "기대효과3"],
      "callToAction": "CTA 문구"
    }
  },
  "targetAudience": "타겟 독자 설명",
  "toneAndStyle": "톤앤매너",
  "estimatedSlideCount": 12
}
\`\`\``;
}

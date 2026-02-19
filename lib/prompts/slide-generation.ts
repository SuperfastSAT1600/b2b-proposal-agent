import { ProposalInfo } from '@/types/proposal';
import { ProposalStrategy } from '@/types/strategy';

export function buildSlideGenerationPrompt(info: ProposalInfo, strategy: ProposalStrategy): string {
  return `아래 제안 정보와 전략을 바탕으로 B2B 제안서 슬라이드 덱을 생성해주세요.

## 제안 정보
- 제안 목적: ${info.purpose}
- 대상 기업: ${info.targetCompany}
- 대상 산업: ${info.targetIndustry}
- 제품/서비스: ${info.product}
- 핵심 차별점: ${info.differentiator}

## 전략
- 문제: ${strategy.framework.problem.headline}
  - 고충점: ${strategy.framework.problem.painPoints.join(', ')}
  - 시장 맥락: ${strategy.framework.problem.marketContext}
- 해결: ${strategy.framework.solution.headline}
  - 가치 제안: ${strategy.framework.solution.valueProps.join(', ')}
  - 작동 방식: ${strategy.framework.solution.howItWorks}
- 비전: ${strategy.framework.vision.headline}
  - 기대 효과: ${strategy.framework.vision.outcomes.join(', ')}
  - CTA: ${strategy.framework.vision.callToAction}
- 타겟 독자: ${strategy.targetAudience}
- 톤앤매너: ${strategy.toneAndStyle}
- 예상 슬라이드 수: ${strategy.estimatedSlideCount}

## 출력 형식

**각 슬라이드를 하나씩 별도의 JSON 블록으로 출력**해주세요. 슬라이드 사이에 간단한 설명을 넣어도 됩니다.

\`\`\`json:slide
{
  "type": "cover",
  "layout": "cover",
  "title": "제목",
  "subtitle": "부제",
  "keyMessage": "핵심 메시지",
  "bodyContent": ["내용1", "내용2"],
  "visual": {
    "type": "icon",
    "description": "비주얼 설명"
  },
  "speakerNotes": "발표자 노트",
  "designNotes": "디자인 참고사항"
}
\`\`\`

## visual 필드 작성 규칙

visual.type은 반드시 레이아웃에 맞게 선택하세요:

### layout별 권장 visual 설정

| layout | visual.type | 추가 필드 | 설명 |
|--------|------------|-----------|------|
| data-chart | "chart" | chartType 필수 | 차트 중심 슬라이드 |
| diagram | "diagram" | diagramType 필수 | 다이어그램 슬라이드 |
| split-text-visual | "chart", "diagram", 또는 "image" | chartType 또는 diagramType 필수 | 좌 텍스트 + 우 비주얼 |
| icon-grid | "icon" | - | 아이콘 그리드 |
| 기타 (cover, full-text, cta 등) | "icon" | - | 텍스트 중심 |

### chartType 값 (visual.type이 "chart"일 때 필수)
- "bar" : 막대 차트 (수치 비교)
- "line" : 라인 차트 (시간 추이)
- "pie" : 파이 차트 (비율/구성)
- "donut" : 도넛 차트 (비율/구성, 중앙 빈 형태)

### diagramType 값 (visual.type이 "diagram"일 때 필수)
- "flow" : 플로우 다이어그램 (프로세스, 절차, 단계)
- "hub" : 허브 다이어그램 (중심-주변 관계, 구성 요소)
- "layered" : 계층 다이어그램 (위에서 아래로 레이어)

### visual.type = "image" (실제 이미지 생성이 필요한 경우)
- 제품 사진, 스크린샷, 일러스트 등 실제 이미지가 필요할 때만 사용
- description에 이미지를 구체적으로 설명

**중요**: data-chart 레이아웃에는 반드시 visual.type = "chart" + chartType을, diagram 레이아웃에는 반드시 visual.type = "diagram" + diagramType을 설정하세요.

## 슬라이드 작성 규칙
1. 제목은 핵심 메시지를 담되 15자 이내
2. keyMessage는 해당 슬라이드의 핵심을 1문장으로
3. bodyContent는 3-5개 불릿 포인트 (각 30자 이내)
4. visual.description은 디자이너가 바로 작업할 수 있을 만큼 구체적으로
5. speakerNotes는 발표 시 참고할 부연 설명
6. designNotes는 색상, 레이아웃 등 디자인 힌트

총 ${strategy.estimatedSlideCount}개의 슬라이드를 생성해주세요.`;
}

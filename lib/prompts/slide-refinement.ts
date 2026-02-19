import { Slide } from '@/types/slide';

export function buildSlideRefinementPrompt(slide: Slide, userRequest: string): string {
  return `현재 슬라이드를 사용자의 요청에 맞게 수정해주세요.

## 현재 슬라이드
\`\`\`json
${JSON.stringify(slide, null, 2)}
\`\`\`

## 사용자 요청
${userRequest}

## 출력 형식
수정된 슬라이드를 아래 형식으로 출력해주세요:

\`\`\`json:slide
{
  "type": "${slide.type}",
  "layout": "레이아웃",
  "title": "제목",
  "subtitle": "부제",
  "keyMessage": "핵심 메시지",
  "bodyContent": ["내용1", "내용2"],
  "visual": {
    "type": "비주얼 타입",
    "description": "비주얼 설명"
  },
  "speakerNotes": "발표자 노트",
  "designNotes": "디자인 참고사항"
}
\`\`\`

수정 사항을 먼저 간단히 설명한 후 JSON을 출력해주세요.`;
}

import { NextRequest } from 'next/server';
import { getClaudeClient, streamClaude, createSSEStream, sendSSE } from '@/lib/claude';
import { SYSTEM_PROMPT } from '@/lib/prompts/system';
import { buildSlideGenerationPrompt } from '@/lib/prompts/slide-generation';
import { ProposalInfo } from '@/types/proposal';
import { ProposalStrategy } from '@/types/strategy';

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      // Aborted request (StrictMode) sends truncated body
      return Response.json(
        { error: { code: 'INVALID_REQUEST', message: '요청이 중단되었습니다.' } },
        { status: 400 }
      );
    }
    const { proposalInfo, strategy } = body as {
      proposalInfo: ProposalInfo;
      strategy: ProposalStrategy;
    };

    if (!proposalInfo || !strategy) {
      return Response.json(
        { error: { code: 'INVALID_REQUEST', message: '제안 정보와 전략이 필요합니다.' } },
        { status: 400 }
      );
    }

    const client = getClaudeClient();

    return createSSEStream(async (controller, encoder) => {
      sendSSE(controller, encoder, { status: '슬라이드 덱 생성 중...' });

      const prompt = buildSlideGenerationPrompt(proposalInfo, strategy);
      let statusCleared = false;
      let lastSlideEnd = 0;
      let buffer = '';

      await streamClaude(
        client,
        {
          model: 'claude-sonnet-4-5-20250929',
          max_tokens: 8192,
          system: SYSTEM_PROMPT,
          messages: [{ role: 'user', content: prompt }],
        },
        (delta) => {
          // Clear status message on first text
          if (!statusCleared) {
            statusCleared = true;
          }

          // Stream text to client in real-time
          sendSSE(controller, encoder, { text: delta });

          // Buffer for slide block detection
          buffer += delta;

          // Detect completed json:slide blocks (scan only new portion)
          const tail = buffer.slice(lastSlideEnd);
          const slideRegex = /```json:slide\n([\s\S]*?)```/g;
          let match;
          while ((match = slideRegex.exec(tail)) !== null) {
            try {
              const slideJson = match[1].trim();
              JSON.parse(slideJson); // validate
              sendSSE(controller, encoder, { slide: slideJson });
              lastSlideEnd += match.index + match[0].length;
            } catch {
              // Invalid JSON, will retry on next delta
            }
          }
        }
      );
    });
  } catch (error) {
    console.error('[slides] Error:', error);
    const message = error instanceof Error ? error.message : 'AI 응답 실패';
    return Response.json(
      { error: { code: 'SLIDES_ERROR', message } },
      { status: 500 }
    );
  }
}

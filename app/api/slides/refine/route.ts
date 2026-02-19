import { NextRequest } from 'next/server';
import { getClaudeClient, streamClaude, createSSEStream, sendSSE } from '@/lib/claude';
import { SYSTEM_PROMPT } from '@/lib/prompts/system';
import { buildSlideRefinementPrompt } from '@/lib/prompts/slide-refinement';
import { Slide } from '@/types/slide';

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { error: { code: 'INVALID_REQUEST', message: '요청이 중단되었습니다.' } },
        { status: 400 }
      );
    }
    const { slide, userRequest, messages } = body as {
      slide: Slide;
      userRequest: string;
      messages?: { role: string; content: string }[];
    };

    if (!slide || !userRequest) {
      return Response.json(
        { error: { code: 'INVALID_REQUEST', message: '슬라이드와 수정 요청이 필요합니다.' } },
        { status: 400 }
      );
    }

    const client = getClaudeClient();

    return createSSEStream(async (controller, encoder) => {
      sendSSE(controller, encoder, { status: '슬라이드 수정 중...' });

      const prompt = buildSlideRefinementPrompt(slide, userRequest);

      const allMessages = [
        ...(messages || []).map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
        { role: 'user' as const, content: prompt },
      ];

      let buffer = '';
      let slideDetected = false;
      let scanStart = 0;

      await streamClaude(
        client,
        {
          model: 'claude-sonnet-4-5-20250929',
          max_tokens: 4096,
          system: SYSTEM_PROMPT,
          messages: allMessages,
        },
        (delta) => {
          // Stream text to client in real-time
          sendSSE(controller, encoder, { text: delta });

          // Buffer for slide block detection
          buffer += delta;

          // Detect completed json:slide block (only first one matters for refine)
          if (!slideDetected) {
            const tail = buffer.slice(scanStart);
            const slideMatch = tail.match(/```json:slide\n([\s\S]*?)```/);
            if (slideMatch) {
              try {
                const slideJson = slideMatch[1].trim();
                JSON.parse(slideJson); // validate
                sendSSE(controller, encoder, { slide: slideJson });
                slideDetected = true;
              } catch {
                // Incomplete JSON — advance scanStart past the opening marker
                const markerIdx = tail.indexOf('```json:slide\n');
                if (markerIdx >= 0) scanStart += markerIdx;
              }
            }
          }
        }
      );
    });
  } catch (error) {
    console.error('[slides/refine] Error:', error);
    const message = error instanceof Error ? error.message : 'AI 응답 실패';
    return Response.json(
      { error: { code: 'REFINE_ERROR', message } },
      { status: 500 }
    );
  }
}

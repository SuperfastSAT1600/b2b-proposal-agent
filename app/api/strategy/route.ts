import { NextRequest } from 'next/server';
import { getClaudeClient, streamClaude, createSSEStream, sendSSE } from '@/lib/claude';
import { SYSTEM_PROMPT } from '@/lib/prompts/system';
import { buildStrategyPrompt } from '@/lib/prompts/strategy';
import { ProposalInfo } from '@/types/proposal';
import Anthropic from '@anthropic-ai/sdk';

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
    const { messages: chatMessages, proposalInfo } = body as {
      messages: { role: string; content: string }[];
      proposalInfo: ProposalInfo;
    };

    if (!chatMessages?.length || !proposalInfo) {
      return Response.json(
        { error: { code: 'INVALID_REQUEST', message: '잘못된 요청입니다.' } },
        { status: 400 }
      );
    }

    const client = getClaudeClient();

    return createSSEStream(async (controller, encoder) => {
      const isFirstMessage = chatMessages.length === 1;
      const systemContent = SYSTEM_PROMPT + '\n\n' + (
        isFirstMessage ? buildStrategyPrompt(proposalInfo) : ''
      );

      const messages: Anthropic.MessageParam[] = chatMessages.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }));

      let buffer = '';
      let scanStart = 0;

      await streamClaude(
        client,
        {
          model: 'claude-sonnet-4-5-20250929',
          max_tokens: 8192,
          system: systemContent,
          messages,
        },
        (delta) => {
          // Stream text to client in real-time
          sendSSE(controller, encoder, { text: delta });

          // Buffer for strategy block detection
          buffer += delta;

          // Detect completed json:strategy block (scan only new portion)
          const tail = buffer.slice(scanStart);
          const strategyMatch = tail.match(/```json:strategy\n([\s\S]*?)```/);
          if (strategyMatch) {
            try {
              const strategyJson = strategyMatch[1].trim();
              JSON.parse(strategyJson); // validate
              sendSSE(controller, encoder, { strategy: strategyJson });
              scanStart += strategyMatch.index! + strategyMatch[0].length;
            } catch {
              // Incomplete or invalid JSON, will retry on next delta
            }
          }
        }
      );
    });
  } catch (error) {
    console.error('[strategy] Error:', error);
    const message = error instanceof Error ? error.message : 'AI 응답 실패';
    return Response.json(
      { error: { code: 'STRATEGY_ERROR', message } },
      { status: 500 }
    );
  }
}

import Anthropic from '@anthropic-ai/sdk';
import { getEnvOrThrow } from './env';

let cachedClient: Anthropic | null = null;

export function getClaudeClient(): Anthropic {
  if (cachedClient) return cachedClient;
  const apiKey = getEnvOrThrow('ANTHROPIC_API_KEY');
  cachedClient = new Anthropic({ apiKey });
  return cachedClient;
}

const MAX_RETRIES = 3;

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function callClaudeWithRetry(
  client: Anthropic,
  params: Anthropic.MessageCreateParamsNonStreaming
): Promise<Anthropic.Message> {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      return await client.messages.create(params);
    } catch (err) {
      const isRateLimit = err instanceof Error && (
        err.message.includes('rate_limit') ||
        err.message.includes('429') ||
        err.message.includes('overloaded')
      );

      if (isRateLimit && attempt < MAX_RETRIES - 1) {
        const delay = Math.pow(2, attempt + 1) * 5000;
        console.log(`[claude] Rate limited, retrying in ${Math.round(delay / 1000)}s (attempt ${attempt + 1}/${MAX_RETRIES})`);
        await sleep(delay);
        continue;
      }
      throw err;
    }
  }
  throw new Error('Max retries exceeded');
}

export async function streamClaude(
  client: Anthropic,
  params: {
    model: string;
    max_tokens: number;
    system: string;
    messages: Anthropic.MessageParam[];
  },
  onText: (delta: string) => void,
): Promise<string> {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const stream = client.messages.stream(params);
      let fullText = '';

      stream.on('text', (text) => {
        fullText += text;
        onText(text);
      });

      await stream.finalMessage();
      return fullText;
    } catch (err) {
      const isRateLimit = err instanceof Error && (
        err.message.includes('rate_limit') ||
        err.message.includes('429') ||
        err.message.includes('overloaded')
      );

      if (isRateLimit && attempt < MAX_RETRIES - 1) {
        const delay = Math.pow(2, attempt + 1) * 5000;
        console.log(`[claude] Rate limited, retrying in ${Math.round(delay / 1000)}s (attempt ${attempt + 1}/${MAX_RETRIES})`);
        await sleep(delay);
        continue;
      }
      throw err;
    }
  }
  throw new Error('Max retries exceeded');
}

export function createSSEStream(handler: (controller: ReadableStreamDefaultController, encoder: TextEncoder) => Promise<void>) {
  const encoder = new TextEncoder();
  const readableStream = new ReadableStream({
    async start(controller) {
      try {
        await handler(controller, encoder);
      } catch (err) {
        console.error('[sse] Stream error:', err);
        const errorMessage = getErrorMessage(err);
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
        );
      } finally {
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      }
    },
  });

  return new Response(readableStream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}

export function sendSSE(controller: ReadableStreamDefaultController, encoder: TextEncoder, data: Record<string, unknown>) {
  controller.enqueue(
    encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
  );
}


function getErrorMessage(err: unknown): string {
  if (!(err instanceof Error)) return 'AI 응답 중 오류가 발생했습니다.';
  if (err.message.includes('credit balance is too low')) return 'Anthropic API 크레딧이 부족합니다.';
  if (err.message.includes('authentication') || err.message.includes('api_key')) return 'Anthropic API 키가 올바르지 않습니다.';
  if (err.message.includes('rate_limit') || err.message.includes('429')) return 'API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
  return err.message;
}

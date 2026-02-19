import { useState, useCallback, useRef } from 'react';
import { ChatMessage, SSEData } from '@/types/chat';

interface UseChatOptions {
  endpoint: string;
  onStrategyUpdate?: (strategy: string) => void;
  onSlideReceived?: (slideJson: string) => void;
}

export function useChat({ endpoint, onStrategyUpdate, onSlideReceived }: UseChatOptions) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (
    content: string,
    extraBody?: Record<string, unknown>
  ) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setIsStreaming(true);
    setStatusMessage(null);

    let accumulatedText = '';
    let rafId: number | null = null;
    const assistantId = assistantMessage.id;

    const flushUpdate = () => {
      rafId = null;
      const text = accumulatedText;
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: text } : m))
      );
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(flushUpdate);
      }
    };

    try {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content }],
          ...extraBody,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: { message: '응답 실패' } }));
        throw new Error(err.error?.message || '응답 실패');
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('스트리밍 시작 불가');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6);
          if (data === '[DONE]') break;

          try {
            const parsed: SSEData = JSON.parse(data);
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.status) setStatusMessage(parsed.status);
            if (parsed.text) {
              setStatusMessage(null);
              accumulatedText += parsed.text;
              scheduleUpdate();
            }
            if (parsed.strategy && onStrategyUpdate) {
              onStrategyUpdate(parsed.strategy);
            }
            if (parsed.slide && onSlideReceived) {
              onSlideReceived(parsed.slide);
            }
          } catch (parseError) {
            if (parseError instanceof Error && parseError.message && !parseError.message.includes('JSON')) {
              throw parseError;
            }
          }
        }
      }

      if (rafId !== null) cancelAnimationFrame(rafId);
      flushUpdate();
    } catch (error) {
      if (rafId !== null) cancelAnimationFrame(rafId);
      const msg = error instanceof Error ? error.message : '오류가 발생했습니다.';
      if ((error as { name?: string }).name === 'AbortError') return;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: `오류: ${msg}` } : m
        )
      );
    } finally {
      setIsStreaming(false);
      setStatusMessage(null);
    }
  }, [endpoint, onStrategyUpdate, onSlideReceived]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setStatusMessage(null);
  }, []);

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
  }, []);

  return { messages, isStreaming, statusMessage, sendMessage, clearMessages, stopStreaming };
}

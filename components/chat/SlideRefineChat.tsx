'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useChat } from '@/hooks/useChat';
import { Slide } from '@/types/slide';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import SuggestedActions from './SuggestedActions';

interface SlideRefineChatProps {
  slide: Slide;
  onSlideUpdate: (slide: Partial<Slide>) => void;
}

const SUGGESTED_ACTIONS = [
  { label: '제목 변경', prompt: '이 슬라이드의 제목을 더 임팩트 있게 변경해주세요.' },
  { label: '내용 추가', prompt: '본문 내용을 보강해주세요. 더 구체적인 포인트를 추가해주세요.' },
  { label: '레이아웃 변경', prompt: '이 슬라이드에 더 적합한 레이아웃을 제안해주세요.' },
  { label: '비주얼 변경', prompt: '비주얼 요소를 변경하거나 추가해주세요.' },
  { label: '톤 변경', prompt: '더 전문적이고 격식 있는 톤으로 수정해주세요.' },
  { label: '간결하게', prompt: '내용을 더 간결하게 줄여주세요. 핵심만 남기세요.' },
];

export default function SlideRefineChat({ slide, onSlideUpdate }: SlideRefineChatProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSlideReceived = useCallback((slideJson: string) => {
    try {
      const parsed = JSON.parse(slideJson);
      onSlideUpdate(parsed);
    } catch {
      // Invalid JSON
    }
  }, [onSlideUpdate]);

  const { messages, isStreaming, statusMessage, sendMessage } = useChat({
    endpoint: '/api/slides/refine',
    onSlideReceived: handleSlideReceived,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, statusMessage]);

  const handleSend = useCallback((content: string) => {
    sendMessage(content, { slide, userRequest: content });
  }, [sendMessage, slide]);

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="text-center text-[var(--text-muted)] text-sm py-4">
              이 슬라이드를 수정하려면 아래에서 선택하거나 직접 입력하세요
            </div>
            <SuggestedActions
              actions={SUGGESTED_ACTIONS}
              onSelect={handleSend}
              disabled={isStreaming}
            />
          </div>
        )}
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            isStreaming={isStreaming && msg === messages[messages.length - 1]}
          />
        ))}
        {statusMessage && (
          <div className="flex justify-start">
            <div className="px-3 py-2 rounded-lg bg-[var(--bg-tertiary)] text-xs text-[var(--text-muted)] animate-pulse">
              {statusMessage}
            </div>
          </div>
        )}
      </div>

      {messages.length > 0 && (
        <div className="px-4 py-2">
          <SuggestedActions
            actions={SUGGESTED_ACTIONS}
            onSelect={handleSend}
            disabled={isStreaming}
          />
        </div>
      )}

      <ChatInput
        onSend={handleSend}
        disabled={isStreaming}
        placeholder="수정 요청을 입력하세요..."
      />
    </div>
  );
}

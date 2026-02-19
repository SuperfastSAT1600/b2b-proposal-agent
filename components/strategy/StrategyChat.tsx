'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useChat } from '@/hooks/useChat';
import { ProposalInfo } from '@/types/proposal';
import ChatMessage from '@/components/chat/ChatMessage';
import ChatInput from '@/components/chat/ChatInput';

interface StrategyChatProps {
  proposalInfo: ProposalInfo;
  onStrategyUpdate: (strategyJson: string) => void;
  hasStrategy: boolean;
}

const FINALIZE_MESSAGE = `지금까지 논의한 내용을 바탕으로 최종 전략을 아래 json:strategy 형식으로 정리해주세요.

\`\`\`json:strategy
{
  "framework": {
    "problem": { "headline": "...", "painPoints": [...], "marketContext": "..." },
    "solution": { "headline": "...", "valueProps": [...], "howItWorks": "..." },
    "vision": { "headline": "...", "outcomes": [...], "callToAction": "..." }
  },
  "targetAudience": "...",
  "toneAndStyle": "...",
  "estimatedSlideCount": 12
}
\`\`\``;

export default function StrategyChat({ proposalInfo, onStrategyUpdate, hasStrategy }: StrategyChatProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  const { messages, isStreaming, statusMessage, sendMessage } = useChat({
    endpoint: '/api/strategy',
    onStrategyUpdate,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, statusMessage]);

  // Auto-start the conversation (guard against StrictMode double-fire)
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    sendMessage(
      '제안서 전략을 수립해주세요. 스토리텔링 프레임워크(문제→해결→비전)로 진행해주세요.',
      { proposalInfo }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = useCallback((content: string) => {
    const allMessages = [...messages, { role: 'user' as const, content }].map((m) => ({
      role: m.role,
      content: m.content,
    }));
    sendMessage(content, { proposalInfo, messages: allMessages });
  }, [messages, sendMessage, proposalInfo]);

  const handleFinalize = useCallback(() => {
    handleSend(FINALIZE_MESSAGE);
  }, [handleSend]);

  const showFinalizeButton = !hasStrategy && !isStreaming && messages.length >= 2;

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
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

      {showFinalizeButton && (
        <div className="px-4 py-2 border-t border-[var(--border)]">
          <button
            onClick={handleFinalize}
            className="w-full py-2.5 bg-[var(--success)] hover:bg-green-600 text-white rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2"
          >
            <span>전략 확정 요청</span>
            <span className="text-white/70">— AI에게 최종 전략 JSON 출력을 요청합니다</span>
          </button>
        </div>
      )}

      <ChatInput
        onSend={handleSend}
        disabled={isStreaming}
        placeholder="전략에 대한 의견이나 요청을 입력하세요..."
      />
    </div>
  );
}

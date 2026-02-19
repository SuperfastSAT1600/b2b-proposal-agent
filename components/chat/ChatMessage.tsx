'use client';

import { memo } from 'react';
import { ChatMessage as ChatMessageType } from '@/types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
  isStreaming?: boolean;
}

export default memo(function ChatMessage({ message, isStreaming }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-[var(--user-msg)] text-white rounded-br-md'
            : 'bg-[var(--ai-msg)] border border-[var(--border)] text-[var(--text-primary)] rounded-bl-md'
        }`}
      >
        {message.content ? (
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
        ) : isStreaming ? (
          <div className="flex gap-1 py-1">
            <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
            <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
            <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
          </div>
        ) : null}
      </div>
    </div>
  );
});

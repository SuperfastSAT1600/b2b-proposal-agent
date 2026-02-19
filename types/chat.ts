export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface SSEData {
  text?: string;
  status?: string;
  error?: string;
  slide?: string;
  strategy?: string;
  done?: boolean;
}

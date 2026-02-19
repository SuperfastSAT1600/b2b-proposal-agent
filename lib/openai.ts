import OpenAI from 'openai';

let client: OpenAI | null = null;
let cachedKey: string | undefined;

export function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is required');
  }
  if (!client || cachedKey !== apiKey) {
    client = new OpenAI({ apiKey });
    cachedKey = apiKey;
  }
  return client;
}

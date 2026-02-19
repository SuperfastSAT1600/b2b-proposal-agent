import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getOpenAIClient } from '@/lib/openai';
import { buildImagePrompt, getImageSize } from '@/lib/prompts/image-generation';

const requestSchema = z.object({
  slide: z.object({
    title: z.string().default(''),
    keyMessage: z.string().default(''),
    bodyContent: z.array(z.string()).default([]),
    visual: z.object({
      type: z.string(),
      description: z.string().min(1, 'visual description이 필요합니다.'),
      chartType: z.string().optional(),
      diagramType: z.string().optional(),
    }),
  }),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: { message: parsed.error.issues[0]?.message || '잘못된 요청입니다.' } },
        { status: 400 },
      );
    }

    const { slide } = parsed.data;
    const client = getOpenAIClient();
    const prompt = buildImagePrompt(slide);

    const response = await client.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: getImageSize(),
      quality: 'standard',
      style: 'natural',
      response_format: 'b64_json',
    });

    const b64 = response.data?.[0]?.b64_json;
    if (!b64) {
      return NextResponse.json(
        { error: { message: '이미지 생성에 실패했습니다.' } },
        { status: 500 },
      );
    }

    // Return as data URI so it never expires
    const imageUrl = `data:image/png;base64,${b64}`;
    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Image generation error:', error);
    const message = error instanceof Error ? error.message : '이미지 생성 중 오류가 발생했습니다.';
    return NextResponse.json(
      { error: { message } },
      { status: 500 },
    );
  }
}

import { NextRequest } from 'next/server';
import { parsePDF } from '@/lib/pdf-parser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return Response.json(
        { error: { code: 'NO_FILE', message: '파일이 없습니다.' } },
        { status: 400 }
      );
    }

    if (file.type !== 'application/pdf') {
      return Response.json(
        { error: { code: 'INVALID_TYPE', message: 'PDF 파일만 지원합니다.' } },
        { status: 400 }
      );
    }

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_FILE_SIZE) {
      return Response.json(
        { error: { code: 'FILE_TOO_LARGE', message: '파일 크기는 10MB 이하만 지원합니다.' } },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const parsed = await parsePDF(buffer);

    return Response.json({
      data: {
        text: parsed.text,
        pages: parsed.pages,
        fileName: file.name,
      },
    });
  } catch (error) {
    console.error('[upload] Error:', error);
    return Response.json(
      { error: { code: 'PARSE_ERROR', message: 'PDF 파싱 중 오류가 발생했습니다.' } },
      { status: 500 }
    );
  }
}

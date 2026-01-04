import { NextRequest, NextResponse } from 'next/server';
import { getVideos } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (isNaN(page) || page < 1) {
      return NextResponse.json(
        { error: 'رقم الصفحة غير صحيح' },
        { status: 400 }
      );
    }

    if (isNaN(limit) || limit < 1 || limit > 100) {
      return NextResponse.json(
        { error: 'حد العناصر يجب أن يكون بين 1 و 100' },
        { status: 400 }
      );
    }

    const result = await getVideos(page, limit);

    return NextResponse.json(result);

  } catch (error) {
    console.error('خطأ في جلب الفيديوهات:', error);
    return NextResponse.json(
      { error: 'خطأ داخلي في الخادم' },
      { status: 500 }
    );
  }
}
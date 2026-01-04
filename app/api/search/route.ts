import { NextRequest, NextResponse } from 'next/server';
import { searchVideos } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parâmetros de busca
    const searchTerm = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;
    const creator = searchParams.get('creator') || undefined;
    const minDownloads = searchParams.get('minDownloads') ? parseInt(searchParams.get('minDownloads')!) : undefined;
    const maxDownloads = searchParams.get('maxDownloads') ? parseInt(searchParams.get('maxDownloads')!) : undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    // Validación de parámetros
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

    if (minDownloads !== undefined && (isNaN(minDownloads) || minDownloads < 0)) {
      return NextResponse.json(
        { error: 'الحد الأدنى للتحميلات غير صحيح' },
        { status: 400 }
      );
    }

    if (maxDownloads !== undefined && (isNaN(maxDownloads) || maxDownloads < 0)) {
      return NextResponse.json(
        { error: 'الحد الأقصى للتحميلات غير صحيح' },
        { status: 400 }
      );
    }

    if (minDownloads !== undefined && maxDownloads !== undefined && minDownloads > maxDownloads) {
      return NextResponse.json(
        { error: 'الحد الأدنى لا يمكن أن يكون أكبر من الحد الأقصى' },
        { status: 400 }
      );
    }

    const result = await searchVideos(searchTerm, category, creator, minDownloads, maxDownloads, page, limit);

    return NextResponse.json(result);

  } catch (error) {
    console.error('خطأ في البحث المتقدم:', error);
    return NextResponse.json(
      { error: 'خطأ داخلي في الخادم' },
      { status: 500 }
    );
  }
}
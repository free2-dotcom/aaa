import { NextResponse } from 'next/server';
import { getCreators } from '@/lib/db';

export async function GET() {
  try {
    const creators = await getCreators();

    return NextResponse.json({
      success: true,
      data: creators
    });

  } catch (error) {
    console.error('خطأ في جلب المبدعين:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'خطأ في جلب المبدعين' 
      },
      { status: 500 }
    );
  }
}
import { NextResponse } from 'next/server';
import { getCategories } from '@/lib/db';

export async function GET() {
  try {
    const categories = await getCategories();

    return NextResponse.json({
      success: true,
      data: categories
    });

  } catch (error) {
    console.error('خطأ في جلب الفئات:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'خطأ في جلب الفئات' 
      },
      { status: 500 }
    );
  }
}
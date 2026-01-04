import { NextResponse } from 'next/server';
import { getKeywordAnalysis } from '@/lib/db';

export async function GET() {
  try {
    const keywordAnalysis = await getKeywordAnalysis();

    return NextResponse.json({
      success: true,
      data: keywordAnalysis,
      analysisDate: new Date().toISOString()
    });

  } catch (error) {
    console.error('خطأ في تحليل الكلمات المفتاحية:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'خطأ في تحليل الكلمات المفتاحية' 
      },
      { status: 500 }
    );
  }
}
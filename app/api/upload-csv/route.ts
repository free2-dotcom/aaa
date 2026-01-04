import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase, insertVideos } from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { filename } = body;

    if (!filename) {
      return NextResponse.json(
        { error: 'اسم الملف مطلوب' },
        { status: 400 }
      );
    }

    // التحقق من وجود الملف
    const filePath = path.join(process.cwd(), 'public', 'data', filename);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: 'الملف غير موجود' },
        { status: 404 }
      );
    }

    // قراءة وتحليل ملف CSV
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    try {
      // تحليل بسيط لـ CSV
      const lines = fileContent.trim().split('\n');
      
      const videos = [];
      
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        
        if (values.length >= 7) {
          const video = {
            title: values[1]?.trim() || '',
            creator_id: parseInt(values[2]) || 0,
            creator_name: values[3]?.trim() || '',
            downloads: parseInt(values[4]) || 0,
            category: values[5]?.trim() || '',
            creation_date: values[6]?.trim() || '',
            thumbnail_url: values[7]?.trim(),
            keywords: values[8]?.trim()
          };
          
          if (video.title && video.creator_name && video.category) {
            videos.push(video);
          }
        }
      }

      // تهيئة قاعدة البيانات
      await initializeDatabase();
      
      // إدراج البيانات
      const insertedCount = await insertVideos(videos);
      
      return NextResponse.json({
        message: 'تم رفع وتحليل ملف CSV بنجاح',
        filename,
        totalRows: videos.length,
        insertedCount
      });
      
    } catch (parseError) {
      console.error('خطأ في تحليل CSV:', parseError);
      return NextResponse.json(
        { error: 'خطأ في تحليل ملف CSV' },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('خطأ في رفع الملف:', error);
    return NextResponse.json(
      { error: 'خطأ داخلي في الخادم' },
      { status: 500 }
    );
  }
}
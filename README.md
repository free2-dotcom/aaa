# نظام تحليل بيانات الفيديوهات CSV مع SQLite

نظام تحليل بيانات متكامل مبني بـ Next.js 16 يتيح للمستخدمين رفع وتحليل ملفات CSV وعرض البيانات في قاعدة بيانات SQLite.

## المميزات

- 📊 **تحليل بيانات CSV**: قراءة وتحليل ملفات CSV تلقائياً
- 🗄️ **قاعدة بيانات SQLite**: تخزين البيانات في قاعدة بيانات محلية
- 📈 **إحصائيات مرئية**: رسوم بيانية لتوزيع البيانات
- 📱 **تصميم متجاوب**: يعمل على جميع الأجهزة
- 🌙 **الوضع الليلي**: دعم الوضع الفاتح والداكن
- 🔍 **التنقل بالصفحات**: عرض البيانات مع ترقيم الصفحات
- ⚡ **أداء سريع**: مبني على Next.js 16

## التقنيات المستخدمة

- **Next.js 16** - إطار عمل React
- **TypeScript** - لغة البرمجة
- **Tailwind CSS v4** - إطار عمل CSS
- **SQLite3** - قاعدة البيانات
- **Recharts** - مكتبة الرسوم البيانية
- **csv-parse** - مكتبة تحليل CSV

## المتطلبات

- Node.js 18+
- npm أو yarn

## التثبيت

```bash
# تثبيت المكتبات
npm install

# تشغيل الخادم التطويري
npm run dev

# بناء المشروع للإنتاج
npm run build

# تشغيل المشروع في وضع الإنتاج
npm start
```

## هيكل المشروع

```
/home/engine/project
├── app/
│   ├── api/
│   │   ├── upload-csv/
│   │   │   └── route.ts      # API لرفع وتحليل CSV
│   │   ├── videos/
│   │   │   └── route.ts      # API لجلب الفيديوهات
│   │   └── stats/
│   │       └── route.ts      # API لجلب الإحصائيات
│   ├── globals.css           # الأنماط العامة
│   ├── layout.tsx            # تخطيط الصفحة
│   └── page.tsx              # الصفحة الرئيسية
├── lib/
│   └── db.ts                 # إعدادات قاعدة البيانات
├── public/
│   └── data/
│       └── sample-videos.csv # مثال على ملف CSV
└── package.json
```

## الاستخدام

### 1. رفع ملف CSV

1. انقر على زر "رفع CSV"
2. سيتم تحليل الملف تلقائياً وحفظه في قاعدة البيانات
3. ستظهر رسالة نجاح مع عدد السجلات المعالجة

### 2. عرض الإحصائيات

- انقر على "عرض الإحصائيات" لرؤية:
  - إجمالي عدد الفيديوهات
  - إجمالي عدد التحميلات
  - توزيع الفيديوهات حسب الفئة (رسم دائري)
  - أفضل المنشئين (رسم بياني عمودي)

### 3. تصفح الفيديوهات

- عرض البيانات في جدول مع ترقيم الصفحات
- البحث والفلترة
- عرض تفاصيل كل فيديو

## تنسيق ملف CSV

يجب أن يحتوي ملف CSV على الأعمدة التالية:

```csv
id,title,creator_id,creator_name,downloads,category,creation_date,thumbnail_url,keywords
1,Learn JavaScript,1,Ahmed Hassan,15420,Education,2023-01-15,https://example.com/thumb1.jpg,javascript,programming,tutorial
```

### الأعمدة المطلوبة:
- `id` - معرف الفيديو
- `title` - عنوان الفيديو
- `creator_id` - معرف المنشئ
- `creator_name` - اسم المنشئ
- `downloads` - عدد التحميلات
- `category` - فئة الفيديو
- `creation_date` - تاريخ الإنشاء

### الأعمدة الاختيارية:
- `thumbnail_url` - رابط الصورة المصغرة
- `keywords` - الكلمات المفتاحية

## API Endpoints

### POST /api/upload-csv
رفع وتحليل ملف CSV

**Request Body:**
```json
{
  "filename": "sample-videos.csv"
}
```

**Response:**
```json
{
  "message": "تم رفع وتحليل ملف CSV بنجاح",
  "filename": "sample-videos.csv",
  "totalRows": 10,
  "insertedCount": 10
}
```

### GET /api/videos
جلب الفيديوهات مع الترقيم

**Query Parameters:**
- `page` - رقم الصفحة (افتراضي: 1)
- `limit` - عدد العناصر في الصفحة (افتراضي: 10)

**Response:**
```json
{
  "videos": [
    {
      "id": 1,
      "title": "Learn JavaScript",
      "creator_id": 1,
      "creator_name": "Ahmed Hassan",
      "downloads": 15420,
      "category": "Education",
      "creation_date": "2023-01-15",
      "thumbnail_url": "https://example.com/thumb1.jpg",
      "keywords": "javascript,programming,tutorial"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 2,
    "totalItems": 15,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### GET /api/stats
جلب الإحصائيات العامة

**Response:**
```json
{
  "totalVideos": 15,
  "totalDownloads": 125430,
  "categoryStats": [
    {
      "category": "Education",
      "count": 5
    },
    {
      "category": "Technology",
      "count": 4
    }
  ],
  "topCreators": [
    {
      "creator_name": "Ahmed Hassan",
      "video_count": 5,
      "total_downloads": 75000
    }
  ]
}
```

## قاعدة البيانات

### جدول videos

```sql
CREATE TABLE videos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  creator_id INTEGER NOT NULL,
  creator_name TEXT NOT NULL,
  downloads INTEGER DEFAULT 0,
  category TEXT NOT NULL,
  creation_date TEXT NOT NULL,
  thumbnail_url TEXT,
  keywords TEXT
);
```

## التطوير

### إضافة ميزات جديدة

1. إنشاء API endpoints جديدة في `/app/api/`
2. تحديث قاعدة البيانات في `/lib/db.ts`
3. تحديث الواجهة في `/app/page.tsx`

### تخصيص التصميم

- استخدم Tailwind CSS classes
- الألوان متغيرة حسب الوضع الفاتح والداكن
- تصميم متجاوب لجميع الشاشات

## الأمان

- التحقق من صحة البيانات
- منع حقن SQL
- معالجة الأخطاء
- تنظيف البيانات المدخلة

## الأداء

- استخدام Server Components حيث أمكن
- تحسين استعلامات قاعدة البيانات
- تحميل البيانات بتقنية Pagination
- تحسين الصور والأصول

## المساهمة

1. Fork المشروع
2. إنشاء branch جديد
3. تطبيق التغييرات
4. إرسال Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT.

## الدعم

للحصول على المساعدة، يرجى إنشاء Issue في المستودع.

---

تم تطوير هذا النظام باستخدام أحدث التقنيات لضمان الأداء والموثوقية.
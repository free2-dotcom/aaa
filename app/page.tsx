'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface Video {
  id: number;
  title: string;
  creator_id: number;
  creator_name: string;
  downloads: number;
  category: string;
  creation_date: string;
  thumbnail_url?: string;
  keywords?: string;
  view_count?: number;
  rating?: number;
  duration?: string;
  language?: string;
}

interface Stats {
  totalVideos: number;
  totalDownloads: number;
  totalViews: number;
  averageRating: number;
  categoryStats: { category: string; count: number }[];
  topCreators: { creator_name: string; video_count: number; total_downloads: number }[];
  monthlyStats: { month: string; videos: number; downloads: number }[];
  analysisDate: string;
}

interface SearchFilters {
  searchTerm: string;
  category: string;
  creator: string;
  minDownloads: string;
  maxDownloads: string;
}

interface ApiError {
  error: string;
}

interface KeywordAnalysis {
  keyword: string;
  count: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C'];

// مكونات أيقونات بسيطة
const IconPlay = ({ className = "h-8 w-8 text-blue-600 ml-2" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M8 5v10l8-5-8-5z"/>
  </svg>
);

const IconUpload = ({ className = "h-4 w-4 ml-2" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const IconDatabase = ({ className = "h-8 w-8 text-blue-600" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>
);

const IconBarChart3 = ({ className = "h-8 w-8 text-green-600" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconLoader2 = ({ className = "h-4 w-4" }) => (
  <svg className={`animate-spin ${className}`} fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const IconCheckCircle = () => (
  <svg className="h-5 w-5 text-green-400 ml-2" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const IconAlertCircle = () => (
  <svg className="h-5 w-5 text-red-400 ml-2" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
  </svg>
);

const IconSearch = ({ className = "h-4 w-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showStats, setShowStats] = useState(false);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [categories, setCategories] = useState<{ category: string; count: number }[]>([]);
  const [creators, setCreators] = useState<{ creator_name: string; video_count: number; total_downloads: number }[]>([]);
  const [keywords, setKeywords] = useState<KeywordAnalysis[]>([]);
  
  // Advanced search filters
  const [filters, setFilters] = useState<SearchFilters>({
    searchTerm: '',
    category: '',
    creator: '',
    minDownloads: '',
    maxDownloads: ''
  });

  const loadVideos = async (page: number = 1) => {
    try {
      setLoading(true);
      const searchParams = new URLSearchParams({
        page: page.toString(),
        limit: '10'
      });
      
      const response = await fetch(`/api/videos?${searchParams}`);
      const data = await response.json();
      
      if (response.ok) {
        setVideos(data.videos);
        setTotalPages(data.pagination.totalPages);
        setCurrentPage(data.pagination.currentPage);
        setError(null);
      } else {
        setError(data.error || 'خطأ في جلب البيانات');
      }
    } catch {
      setError('خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  const loadAdvancedSearch = async (page: number = 1) => {
    try {
      setLoading(true);
      const searchParams = new URLSearchParams({
        page: page.toString(),
        limit: '10'
      });
      
      // Add filters to search params
      if (filters.searchTerm) searchParams.append('search', filters.searchTerm);
      if (filters.category) searchParams.append('category', filters.category);
      if (filters.creator) searchParams.append('creator', filters.creator);
      if (filters.minDownloads) searchParams.append('minDownloads', filters.minDownloads);
      if (filters.maxDownloads) searchParams.append('maxDownloads', filters.maxDownloads);
      
      const response = await fetch(`/api/search?${searchParams}`);
      const data = await response.json();
      
      if (response.ok) {
        setVideos(data.videos);
        setTotalPages(data.pagination.totalPages);
        setCurrentPage(data.pagination.currentPage);
        setError(null);
      } else {
        setError((data as ApiError).error || 'خطأ في البحث');
      }
    } catch {
      setError('خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      
      if (response.ok) {
        setStats(data);
        setError(null);
      } else {
        setError(data.error || 'خطأ في جلب الإحصائيات');
      }
    } catch {
      setError('خطأ في جلب الإحصائيات');
    }
  };

  const loadCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      
      if (response.ok) {
        setCategories(data.data);
      }
    } catch (err) {
      console.error('خطأ في جلب الفئات:', err);
    }
  };

  const loadCreators = async () => {
    try {
      const response = await fetch('/api/creators');
      const data = await response.json();
      
      if (response.ok) {
        setCreators(data.data);
      }
    } catch (err) {
      console.error('خطأ في جلب المبدعين:', err);
    }
  };

  const loadKeywords = async () => {
    try {
      const response = await fetch('/api/keywords');
      const data = await response.json();
      
      if (response.ok) {
        setKeywords(data.data);
      }
    } catch (err) {
      console.error('خطأ في جلب الكلمات المفتاحية:', err);
    }
  };

  const uploadCSV = async (filename: string = 'sample-videos.csv') => {
    try {
      setUploadLoading(true);
      setError(null);
      setSuccess(null);

      const response = await fetch('/api/upload-csv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ filename }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(`تم رفع ${data.insertedCount} فيديو بنجاح`);
        await loadVideos();
        await loadStats();
        await loadCategories();
        await loadCreators();
        await loadKeywords();
      } else {
        setError(data.error || 'خطأ في رفع الملف');
      }
    } catch {
      setError('خطأ في رفع الملف');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    loadAdvancedSearch(1);
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      category: '',
      creator: '',
      minDownloads: '',
      maxDownloads: ''
    });
    setCurrentPage(1);
    loadVideos(1);
  };

  useEffect(() => {
    loadVideos();
    loadStats();
    loadCategories();
    loadCreators();
    loadKeywords();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-SA');
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString('ar-SA');
  };

  const formatRating = (rating: number) => {
    return rating.toFixed(1);
  };

  const pieData = stats?.categoryStats.map((stat, index) => ({
    name: stat.category,
    value: stat.count,
    color: COLORS[index % COLORS.length]
  })) || [];

  const monthlyData = stats?.monthlyStats
    .slice(0, 6)
    .reverse()
    .map(stat => ({
      month: stat.month,
      videos: stat.videos,
      downloads: stat.downloads
    })) || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <IconPlay />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                نظام تحليل بيانات الفيديوهات المتقدم
              </h1>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowStats(!showStats)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <IconBarChart3 className="h-4 w-4 ml-2" />
                {showStats ? 'إخفاء الإحصائيات' : 'عرض الإحصائيات'}
              </button>
              <button
                onClick={() => uploadCSV()}
                disabled={uploadLoading}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploadLoading ? (
                  <IconLoader2 className="h-4 w-4 ml-2" />
                ) : (
                  <IconUpload />
                )}
                {uploadLoading ? 'جاري الرفع...' : 'رفع CSV'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Messages */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-4">
            <div className="flex">
              <IconAlertCircle />
              <p className="text-red-800 dark:text-red-200">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md p-4">
            <div className="flex">
              <IconCheckCircle />
              <p className="text-green-800 dark:text-green-200">{success}</p>
            </div>
          </div>
        )}

        {/* Advanced Search Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <IconSearch className="h-5 w-5 ml-2" />
              البحث المتقدم
            </h2>
            <button
              onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              {showAdvancedSearch ? 'إخفاء' : 'عرض'} خيارات البحث
            </button>
          </div>

          {/* Basic Search */}
          <div className="flex space-x-4 mb-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="ابحث في العناوين، المبدعين، أو الكلمات المفتاحية..."
                value={filters.searchTerm}
                onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <button
              onClick={handleSearch}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <IconSearch className="h-4 w-4 ml-2" />
              بحث
            </button>
            <button
              onClick={clearFilters}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              مسح
            </button>
          </div>

          {/* Advanced Filters */}
          {showAdvancedSearch && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  الفئة
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="">جميع الفئات</option>
                  {categories.map(cat => (
                    <option key={cat.category} value={cat.category}>
                      {cat.category} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  المبدع
                </label>
                <select
                  value={filters.creator}
                  onChange={(e) => setFilters({...filters, creator: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="">جميع المبدعين</option>
                  {creators.map(creator => (
                    <option key={creator.creator_name} value={creator.creator_name}>
                      {creator.creator_name} ({creator.video_count} فيديو)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  الحد الأدنى للتحميلات
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters.minDownloads}
                  onChange={(e) => setFilters({...filters, minDownloads: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  الحد الأقصى للتحميلات
                </label>
                <input
                  type="number"
                  placeholder="100000"
                  value={filters.maxDownloads}
                  onChange={(e) => setFilters({...filters, maxDownloads: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>
          )}
        </div>

        {/* Stats Overview */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center">
                <IconDatabase />
                <div className="mr-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">إجمالي الفيديوهات</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {formatNumber(stats.totalVideos)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center">
                <IconBarChart3 />
                <div className="mr-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">إجمالي التحميلات</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {formatNumber(stats.totalDownloads)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center">
                <IconPlay />
                <div className="mr-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">إجمالي المشاهدات</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {formatNumber(stats.totalViews)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center">
                <IconPlay />
                <div className="mr-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">متوسط التقييم</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {formatRating(stats.averageRating)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Charts */}
        {showStats && stats && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                توزيع الفيديوهات حسب الفئة
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                أفضل المبدعين
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.topCreators}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="creator_name" 
                    tick={{ fontSize: 12 }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="total_downloads" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {monthlyData.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  الإحصائيات الشهرية
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="videos" fill="#8884d8" name="الفيديوهات" />
                    <Line yAxisId="right" type="monotone" dataKey="downloads" stroke="#82ca9d" strokeWidth={2} name="التحميلات" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Keywords Analysis */}
            {keywords.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  تحليل الكلمات المفتاحية
                </h3>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {keywords.slice(0, 15).map((keyword) => (
                    <div key={keyword.keyword} className="flex justify-between items-center">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{keyword.keyword}</span>
                      <div className="flex items-center">
                        <div className="w-20 bg-gray-200 rounded-full h-2 ml-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(keyword.count / Math.max(...keywords.map(k => k.count))) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500 w-8">{keyword.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Videos Table */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              قائمة الفيديوهات ({stats?.totalVideos || 0} فيديو)
            </h2>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <IconLoader2 className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-gray-600 dark:text-gray-400">جاري التحميل...</span>
            </div>
          ) : videos.length === 0 ? (
            <div className="text-center py-12">
              <IconDatabase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                لا توجد فيديوهات. قم برفع ملف CSV للبدء.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        العنوان
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        المبدع
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        التحميلات
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        المشاهدات
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        التقييم
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        الفئة
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        التاريخ
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {videos.map((video) => (
                      <tr key={video.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {video.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white max-w-xs">
                          <div className="truncate" title={video.title}>
                            {video.title}
                          </div>
                          {video.keywords && (
                            <div className="text-xs text-gray-500 mt-1">
                              <div className="flex flex-wrap gap-1">
                                {video.keywords.split(',').slice(0, 3).map((keyword) => (
                                  <span key={keyword} className="px-1 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">
                                    {keyword.trim()}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {video.creator_name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {formatNumber(video.downloads)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {formatNumber(video.view_count || 0)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          <div className="flex items-center">
                            <span className="mr-1">{formatRating(video.rating || 0)}</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < Math.floor(video.rating || 0) ? 'text-yellow-400' : 'text-gray-300'
                                  }`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {video.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {formatDate(video.creation_date)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => {
                        if (currentPage > 1) {
                          const newPage = currentPage - 1;
                          setCurrentPage(newPage);
                          if (filters.searchTerm || filters.category || filters.creator) {
                            loadAdvancedSearch(newPage);
                          } else {
                            loadVideos(newPage);
                          }
                        }
                      }}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      السابق
                    </button>
                    <button
                      onClick={() => {
                        if (currentPage < totalPages) {
                          const newPage = currentPage + 1;
                          setCurrentPage(newPage);
                          if (filters.searchTerm || filters.category || filters.creator) {
                            loadAdvancedSearch(newPage);
                          } else {
                            loadVideos(newPage);
                          }
                        }
                      }}
                      disabled={currentPage === totalPages}
                      className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      التالي
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        الصفحة <span className="font-medium">{currentPage}</span> من <span className="font-medium">{totalPages}</span>
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                          onClick={() => {
                            if (currentPage > 1) {
                              const newPage = currentPage - 1;
                              setCurrentPage(newPage);
                              if (filters.searchTerm || filters.category || filters.creator) {
                                loadAdvancedSearch(newPage);
                              } else {
                                loadVideos(newPage);
                              }
                            }
                          }}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50"
                        >
                          السابق
                        </button>
                        <button
                          onClick={() => {
                            if (currentPage < totalPages) {
                              const newPage = currentPage + 1;
                              setCurrentPage(newPage);
                              if (filters.searchTerm || filters.category || filters.creator) {
                                loadAdvancedSearch(newPage);
                              } else {
                                loadVideos(newPage);
                              }
                            }
                          }}
                          disabled={currentPage === totalPages}
                          className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50"
                        >
                          التالي
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
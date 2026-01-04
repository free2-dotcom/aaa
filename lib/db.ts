import sqlite3 from 'sqlite3';

// Definir la interfaz para los datos de video
export interface Video {
  id?: number;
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

// Configuración de la base de datos
const DB_PATH = process.env.DB_PATH || './videos.db';

// Crear una promesa para la conexión de la base de datos
export const getDbConnection = (): Promise<sqlite3.Database> => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve(db);
      }
    });
  });
};

// Inicializar la base de datos y crear la tabla
export const initializeDatabase = async () => {
  const db = await getDbConnection();
  
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      creator_id INTEGER NOT NULL,
      creator_name TEXT NOT NULL,
      downloads INTEGER DEFAULT 0,
      category TEXT NOT NULL,
      creation_date TEXT NOT NULL,
      thumbnail_url TEXT,
      keywords TEXT,
      view_count INTEGER DEFAULT 0,
      rating REAL DEFAULT 0,
      duration TEXT,
      language TEXT DEFAULT 'ar'
    )
  `;

  await new Promise<void>((resolve, reject) => {
    db.run(createTableQuery, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
  
  // Crear índices para تحسين الأداء
  const indexQueries = [
    'CREATE INDEX IF NOT EXISTS idx_category ON videos(category)',
    'CREATE INDEX IF NOT EXISTS idx_creator ON videos(creator_name)',
    'CREATE INDEX IF NOT EXISTS idx_downloads ON videos(downloads)',
    'CREATE INDEX IF NOT EXISTS idx_creation_date ON videos(creation_date)',
    'CREATE INDEX IF NOT EXISTS idx_title ON videos(title)'
  ];

  for (const query of indexQueries) {
    await new Promise<void>((resolve, reject) => {
      db.run(query, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
  
  return db;
};

// Función para analizar palabras clave
export const analyzeKeywords = async (keywordsText?: string) => {
  if (!keywordsText) return [];
  
  return keywordsText
    .split(',')
    .map(keyword => keyword.trim().toLowerCase())
    .filter(keyword => keyword.length > 0);
};

// Función para buscar videos con filtros avanzados
export const searchVideos = async (
  searchTerm?: string,
  category?: string,
  creator?: string,
  minDownloads?: number,
  maxDownloads?: number,
  page: number = 1,
  limit: number = 10
) => {
  const db = await getDbConnection();
  const offset = (page - 1) * limit;
  
  const whereConditions: string[] = ['1=1'];
  const params: (string | number)[] = [];
  
  if (searchTerm) {
    whereConditions.push('(title LIKE ? OR keywords LIKE ? OR creator_name LIKE ?)');
    params.push(`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`);
  }
  
  if (category) {
    whereConditions.push('category = ?');
    params.push(category);
  }
  
  if (creator) {
    whereConditions.push('creator_name LIKE ?');
    params.push(`%${creator}%`);
  }
  
  if (minDownloads !== undefined) {
    whereConditions.push('downloads >= ?');
    params.push(minDownloads);
  }
  
  if (maxDownloads !== undefined) {
    whereConditions.push('downloads <= ?');
    params.push(maxDownloads);
  }
  
  const whereClause = whereConditions.join(' AND ');
  
  const selectQuery = `
    SELECT id, title, creator_id, creator_name, downloads, category, creation_date, thumbnail_url, keywords, view_count, rating, duration, language
    FROM videos
    WHERE ${whereClause}
    ORDER BY downloads DESC, creation_date DESC
    LIMIT ? OFFSET ?
  `;
  
  const countQuery = `
    SELECT COUNT(*) as total FROM videos
    WHERE ${whereClause}
  `;
  
  const videos = await new Promise<Video[]>((resolve, reject) => {
    db.all(selectQuery, [...params, limit, offset], (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Video[]);
    });
  });
  
  const countResult = await new Promise<{ total: number }>((resolve, reject) => {
    db.get(countQuery, params, (err, row) => {
      if (err) reject(err);
      else resolve(row as { total: number });
    });
  });
  
  const total = countResult.total;
  const totalPages = Math.ceil(total / limit);
  
  return {
    videos,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems: total,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    },
    filters: {
      searchTerm: searchTerm || '',
      category: category || '',
      creator: creator || '',
      minDownloads: minDownloads || 0,
      maxDownloads: maxDownloads || 0
    }
  };
};

// Función para obtener categorías disponibles
export const getCategories = async () => {
  const db = await getDbConnection();
  
  const query = `
    SELECT DISTINCT category, COUNT(*) as count
    FROM videos
    GROUP BY category
    ORDER BY count DESC
  `;
  
  return new Promise<{ category: string; count: number }[]>((resolve, reject) => {
    db.all(query, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as { category: string; count: number }[]);
    });
  });
};

// Función para obtener creadores disponibles
export const getCreators = async () => {
  const db = await getDbConnection();
  
  const query = `
    SELECT DISTINCT creator_name, COUNT(*) as video_count, SUM(downloads) as total_downloads
    FROM videos
    GROUP BY creator_name
    ORDER BY total_downloads DESC
  `;
  
  return new Promise<{ creator_name: string; video_count: number; total_downloads: number }[]>((resolve, reject) => {
    db.all(query, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as { creator_name: string; video_count: number; total_downloads: number }[]);
    });
  });
};

// Función para análisis de palabras clave
export const getKeywordAnalysis = async () => {
  const db = await getDbConnection();
  
  const query = `
    SELECT keywords FROM videos WHERE keywords IS NOT NULL
  `;
  
  const results = await new Promise<{ keywords: string }[]>((resolve, reject) => {
    db.all(query, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as { keywords: string }[]);
    });
  });
  
  const keywordCount: { [key: string]: number } = {};
  
  results.forEach(row => {
    if (row.keywords) {
      const keywords = row.keywords.split(',').map(k => k.trim().toLowerCase());
      keywords.forEach(keyword => {
        if (keyword.length > 0) {
          keywordCount[keyword] = (keywordCount[keyword] || 0) + 1;
        }
      });
    }
  });
  
  return Object.entries(keywordCount)
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20); // Top 20 keywords
};

// Insertar videos en la base de datos
export const insertVideos = async (videos: Video[]) => {
  const db = await getDbConnection();
  
  // Limpiar datos existentes
  await new Promise<void>((resolve, reject) => {
    db.run('DELETE FROM videos', (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
  
  // Insertar nuevos datos
  const insertQuery = `
    INSERT INTO videos (title, creator_id, creator_name, downloads, category, creation_date, thumbnail_url, keywords, view_count, rating, duration, language)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  for (const video of videos) {
    await new Promise<void>((resolve, reject) => {
      db.run(
        insertQuery,
        [
          video.title,
          video.creator_id,
          video.creator_name,
          video.downloads,
          video.category,
          video.creation_date,
          video.thumbnail_url || null,
          video.keywords || null,
          video.view_count || Math.floor(video.downloads * 0.1), // Estimación
          video.rating || (4 + Math.random()), // Rating entre 4-5
          video.duration || '10:30', // Duración por defecto
          video.language || 'ar'
        ],
        (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        }
      );
    });
  }
  
  return videos.length;
};

// Obtener todos los videos con paginación
export const getVideos = async (page: number = 1, limit: number = 10) => {
  const db = await getDbConnection();
  const offset = (page - 1) * limit;
  
  const selectQuery = `
    SELECT id, title, creator_id, creator_name, downloads, category, creation_date, thumbnail_url, keywords, view_count, rating, duration, language
    FROM videos
    ORDER BY downloads DESC, creation_date DESC
    LIMIT ? OFFSET ?
  `;
  
  const countQuery = 'SELECT COUNT(*) as total FROM videos';
  
  const videos = await new Promise<Video[]>((resolve, reject) => {
    db.all(selectQuery, [limit, offset], (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Video[]);
    });
  });
  
  const countResult = await new Promise<{ total: number }>((resolve, reject) => {
    db.get(countQuery, (err, row) => {
      if (err) reject(err);
      else resolve(row as { total: number });
    });
  });
  
  const total = countResult.total;
  const totalPages = Math.ceil(total / limit);
  
  return {
    videos,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems: total,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};

// Obtener estadísticas generales
export const getStats = async () => {
  const db = await getDbConnection();
  
  const totalVideosQuery = 'SELECT COUNT(*) as total FROM videos';
  const totalDownloadsQuery = 'SELECT SUM(downloads) as total FROM videos';
  const totalViewsQuery = 'SELECT SUM(view_count) as total FROM videos';
  const avgRatingQuery = 'SELECT AVG(rating) as average FROM videos';
  const categoryStatsQuery = 'SELECT category, COUNT(*) as count FROM videos GROUP BY category ORDER BY count DESC';
  const creatorStatsQuery = 'SELECT creator_name, COUNT(*) as video_count, SUM(downloads) as total_downloads FROM videos GROUP BY creator_name ORDER BY total_downloads DESC LIMIT 5';
  const monthlyStatsQuery = `
    SELECT strftime('%Y-%m', creation_date) as month, COUNT(*) as videos, SUM(downloads) as downloads
    FROM videos 
    GROUP BY strftime('%Y-%m', creation_date)
    ORDER BY month DESC
    LIMIT 12
  `;
  
  const [
    totalVideosResult,
    totalDownloadsResult,
    totalViewsResult,
    avgRatingResult,
    categoryStats,
    creatorStats,
    monthlyStats
  ] = await Promise.all([
    new Promise<{ total: number }>((resolve, reject) => {
      db.get(totalVideosQuery, (err, row) => {
        if (err) reject(err);
        else resolve(row as { total: number });
      });
    }),
    new Promise<{ total: number }>((resolve, reject) => {
      db.get(totalDownloadsQuery, (err, row) => {
        if (err) reject(err);
        else resolve(row as { total: number });
      });
    }),
    new Promise<{ total: number }>((resolve, reject) => {
      db.get(totalViewsQuery, (err, row) => {
        if (err) reject(err);
        else resolve(row as { total: number });
      });
    }),
    new Promise<{ average: number }>((resolve, reject) => {
      db.get(avgRatingQuery, (err, row) => {
        if (err) reject(err);
        else resolve(row as { average: number });
      });
    }),
    new Promise<{ category: string; count: number }[]>((resolve, reject) => {
      db.all(categoryStatsQuery, (err, rows) => {
        if (err) reject(err);
        else resolve(rows as { category: string; count: number }[]);
      });
    }),
    new Promise<{ creator_name: string; video_count: number; total_downloads: number }[]>((resolve, reject) => {
      db.all(creatorStatsQuery, (err, rows) => {
        if (err) reject(err);
        else resolve(rows as { creator_name: string; video_count: number; total_downloads: number }[]);
      });
    }),
    new Promise<{ month: string; videos: number; downloads: number }[]>((resolve, reject) => {
      db.all(monthlyStatsQuery, (err, rows) => {
        if (err) reject(err);
        else resolve(rows as { month: string; videos: number; downloads: number }[]);
      });
    })
  ]);
  
  return {
    totalVideos: totalVideosResult.total,
    totalDownloads: totalDownloadsResult.total || 0,
    totalViews: totalViewsResult.total || 0,
    averageRating: avgRatingResult.average || 0,
    categoryStats,
    topCreators: creatorStats,
    monthlyStats,
    analysisDate: new Date().toISOString()
  };
};

// Cerrar la conexión a la base de datos
export const closeDatabase = async () => {
  const db = await getDbConnection();
  await new Promise<void>((resolve, reject) => {
    db.close((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};
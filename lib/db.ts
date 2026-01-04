import sqlite3 from 'sqlite3';
import { promisify } from 'util';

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
      keywords TEXT
    )
  `;

  await promisify(db.run.bind(db))(createTableQuery);
  
  return db;
};

// Insertar videos en la base de datos
export const insertVideos = async (videos: Video[]) => {
  const db = await getDbConnection();
  
  // Limpiar datos existentes
  await promisify(db.run.bind(db))('DELETE FROM videos');
  
  // Insertar nuevos datos
  const insertQuery = `
    INSERT INTO videos (title, creator_id, creator_name, downloads, category, creation_date, thumbnail_url, keywords)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  for (const video of videos) {
    await new Promise<void>((resolve, reject) => {
      db.run(
        insertQuery,
        [video.title, video.creator_id, video.creator_name, video.downloads, video.category, video.creation_date, video.thumbnail_url || null, video.keywords || null],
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
    SELECT id, title, creator_id, creator_name, downloads, category, creation_date, thumbnail_url, keywords
    FROM videos
    ORDER BY id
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
  const categoryStatsQuery = 'SELECT category, COUNT(*) as count FROM videos GROUP BY category ORDER BY count DESC';
  const creatorStatsQuery = 'SELECT creator_name, COUNT(*) as video_count, SUM(downloads) as total_downloads FROM videos GROUP BY creator_name ORDER BY total_downloads DESC LIMIT 5';
  
  const [totalVideosResult, totalDownloadsResult, categoryStats, creatorStats] = await Promise.all([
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
    })
  ]);
  
  return {
    totalVideos: totalVideosResult.total,
    totalDownloads: totalDownloadsResult.total || 0,
    categoryStats,
    topCreators: creatorStats
  };
};

// Cerrar la conexión a la base de datos
export const closeDatabase = async () => {
  const db = await getDbConnection();
  await promisify(db.close.bind(db))();
};
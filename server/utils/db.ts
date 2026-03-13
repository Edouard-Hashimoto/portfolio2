import Database from 'better-sqlite3';
import { join } from 'path';

let db: any = null;

export function useDb() {
  if (!db) {
    const dbPath = join(process.cwd(), 'portfolio.db');
    db = new Database(dbPath);
    
    // Initialize tables
    db.exec(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        image_url TEXT,
        link TEXT,
        technologies TEXT,
        status_type TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Migration for existing tables
    const tableInfo = db.prepare("PRAGMA table_info(projects)").all();
    const columns = tableInfo.map((c: any) => c.name);
    
    if (!columns.includes('technologies')) {
      db.exec("ALTER TABLE projects ADD COLUMN technologies TEXT;");
    }
    if (!columns.includes('status_type')) {
      db.exec("ALTER TABLE projects ADD COLUMN status_type TEXT;");
    }

    // Add some dummy data if empty
    const count = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
    if (count === 0) {
      const insert = db.prepare('INSERT INTO projects (title, description, image_url) VALUES (?, ?, ?)');
      insert.run('Projet MMi 1', 'Un premier projet de création web réalisé en première année.', 'https://placehold.co/600x400/000000/FFFFFF?text=Project+1');
      insert.run('Projet MMi 2', 'Optimisation et développement d\'une application web complexe.', 'https://placehold.co/600x400/000000/FFFFFF?text=Project+2');
      insert.run('Projet MMi 3', 'Spécialisation en développement web et nouvelles technologies.', 'https://placehold.co/600x400/000000/FFFFFF?text=Project+3');
    }
  }
  return db;
}

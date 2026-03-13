import { createClient } from '@libsql/client';
import { join } from 'path';

let client: any = null;

export function useDb() {
  if (!client) {
    const config = useRuntimeConfig();
    
    // Check if we have Turso config, otherwise use local SQLite
    const isTurso = config.tursoUrl && config.tursoToken;
    
    if (isTurso) {
      // Production / Turso Cloud
      client = createClient({
        url: config.tursoUrl,
        authToken: config.tursoToken,
      });
    } else {
      // Local Development
      const dbPath = join(process.cwd(), 'portfolio.db');
      client = createClient({
        url: `file:${dbPath}`,
      });
    }

    // Initialize tables (async in LibSQL)
    // Note: In Nitro server, we can't easily await top-level without blocking.
    // We'll execute this and it will run on the first connection.
    client.execute(`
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

    // Basic migration check
    client.execute("PRAGMA table_info(projects)").then((res: any) => {
      const columns = res.rows.map((r: any) => r.name);
      if (!columns.includes('technologies')) {
        client.execute("ALTER TABLE projects ADD COLUMN technologies TEXT;");
      }
      if (!columns.includes('status_type')) {
        client.execute("ALTER TABLE projects ADD COLUMN status_type TEXT;");
      }
    });
  }
  return client;
}

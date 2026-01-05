import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join } from 'path';

const dbPath = join(process.cwd(), 'noor.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database with schema
export function initDatabase() {
  const schema = readFileSync(join(process.cwd(), 'lib/db/schema.sql'), 'utf-8');
  db.exec(schema);
  console.log('Database initialized successfully');
}

// Helper function to run queries
export function query<T = any>(sql: string, params: any[] = []): T[] {
  const stmt = db.prepare(sql);
  return stmt.all(...params) as T[];
}

// Helper function to run a single query
export function queryOne<T = any>(sql: string, params: any[] = []): T | undefined {
  const stmt = db.prepare(sql);
  return stmt.get(...params) as T | undefined;
}

// Helper function to insert/update/delete
export function execute(sql: string, params: any[] = []): Database.RunResult {
  const stmt = db.prepare(sql);
  return stmt.run(...params);
}

// Transaction helper
export function transaction<T>(fn: () => T): T {
  const trx = db.transaction(fn);
  return trx();
}

export default db;

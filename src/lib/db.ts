import "server-only";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * Site database (SQLite, built into Node 24 — no extra dependency).
 * Product records stay in src/data; the database stores editable site settings such as the
 * admin-curated featured products. Path can be overridden with KEDONIX_DB_PATH.
 */
const DB_PATH = process.env.KEDONIX_DB_PATH || join(process.cwd(), "data", "kedonix.db");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS featured_products (
  stage         TEXT    NOT NULL CHECK (stage IN ('draft', 'published')),
  collection_id TEXT    NOT NULL,
  slug          TEXT    NOT NULL,
  position      INTEGER NOT NULL CHECK (position >= 0),
  PRIMARY KEY (stage, collection_id, slug)
);
-- Hard limit, enforced by the database as well as the app: at most 10 featured products per collection
CREATE TRIGGER IF NOT EXISTS featured_products_max_10
BEFORE INSERT ON featured_products
WHEN (SELECT COUNT(*) FROM featured_products WHERE stage = NEW.stage AND collection_id = NEW.collection_id) >= 10
BEGIN
  SELECT RAISE(ABORT, 'A collection can feature at most 10 products');
END;
CREATE TABLE IF NOT EXISTS featured_meta (
  stage      TEXT PRIMARY KEY CHECK (stage IN ('draft', 'published')),
  updated_at TEXT NOT NULL
);
`;

const globalForDb = globalThis as unknown as { kedonixDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (!globalForDb.kedonixDb) {
    mkdirSync(dirname(DB_PATH), { recursive: true });
    const conn = new DatabaseSync(DB_PATH);
    // busy_timeout first, so parallel build workers wait for the lock instead of failing on journal_mode
    conn.exec("PRAGMA busy_timeout = 3000; PRAGMA journal_mode = WAL;");
    conn.exec(SCHEMA);
    globalForDb.kedonixDb = conn;
  }
  return globalForDb.kedonixDb;
}

/** Runs fn inside a transaction (rolled back if it throws). */
export function transaction<T>(fn: (conn: DatabaseSync) => T): T {
  const conn = db();
  conn.exec("BEGIN IMMEDIATE");
  try {
    const result = fn(conn);
    conn.exec("COMMIT");
    return result;
  } catch (e) {
    conn.exec("ROLLBACK");
    throw e;
  }
}

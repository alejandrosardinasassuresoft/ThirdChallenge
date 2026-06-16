const Database = require('better-sqlite3');
const path = require('path');

let db;

function getDb(memory = false) {
  if (db) return db;

  const dbPath = memory ? ':memory:' : path.join(__dirname, '..', 'data.db');
  db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  initSchema(db);
  return db;
}

function initSchema(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      age TEXT NOT NULL,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      english_level INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'In review',
      pdf_reference TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);
}

function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = { getDb, closeDb };

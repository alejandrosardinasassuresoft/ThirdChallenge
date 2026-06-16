const { getDb } = require('../db');

function create(data) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO candidates (id, name, email, phone, age, country, city, english_level, status, pdf_reference, createdAt, updatedAt)
    VALUES (@id, @name, @email, @phone, @age, @country, @city, @english_level, @status, @pdf_reference, @createdAt, @updatedAt)
  `);
  stmt.run(data);
  return findById(data.id);
}

function findAll() {
  const db = getDb();
  return db.prepare('SELECT * FROM candidates ORDER BY createdAt DESC').all();
}

function findById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM candidates WHERE id = ?').get(id);
}

function updateStatus(id, status) {
  const db = getDb();
  const updatedAt = new Date().toISOString();
  const result = db.prepare('UPDATE candidates SET status = ?, updatedAt = ? WHERE id = ?').run(status, updatedAt, id);
  if (result.changes === 0) return null;
  return findById(id);
}

function updatePdfReference(id, pdfReference) {
  const db = getDb();
  const updatedAt = new Date().toISOString();
  const result = db.prepare('UPDATE candidates SET pdf_reference = ?, updatedAt = ? WHERE id = ?').run(pdfReference, updatedAt, id);
  if (result.changes === 0) return null;
  return findById(id);
}

module.exports = { create, findAll, findById, updateStatus, updatePdfReference };

const path = require('path');
const repository = require('../repositories/candidateRepository');

const UPLOADS_DIR = path.join(__dirname, '..', '..', 'uploads');

function upload(candidateId, file) {
  const candidate = repository.findById(candidateId);
  if (!candidate) {
    return { notFound: true };
  }

  const pdfReference = file.filename;
  const updated = repository.updatePdfReference(candidateId, pdfReference);
  return updated;
}

function getCvPath(candidateId) {
  const candidate = repository.findById(candidateId);
  if (!candidate) {
    return { notFound: true };
  }
  if (!candidate.pdf_reference) {
    return { noCv: true };
  }
  return { filePath: path.join(UPLOADS_DIR, candidate.pdf_reference) };
}

module.exports = { upload, getCvPath };

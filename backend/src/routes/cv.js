const { Router } = require('express');
const path = require('path');
const upload = require('../middleware/upload');
const cvService = require('../services/cvService');

const router = Router();

router.post('/:id/cv', (req, res, next) => {
  upload.single('cv')(req, res, (err) => {
    if (err) {
      const message = err.message || 'Only PDF files are allowed';
      return res.status(400).json({ error: message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'CV file is required' });
    }
    const result = cvService.upload(req.params.id, req.file);
    if (result.notFound) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(result);
  });
});

router.get('/:id/cv', (req, res) => {
  const result = cvService.getCvPath(req.params.id);
  if (result.notFound) {
    return res.status(404).json({ error: 'Candidate not found' });
  }
  if (result.noCv) {
    return res.status(404).json({ error: 'No CV uploaded for this candidate' });
  }
  res.sendFile(result.filePath);
});

module.exports = router;

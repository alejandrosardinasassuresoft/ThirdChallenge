const { Router } = require('express');
const service = require('../services/candidateService');

const router = Router();

router.post('/', (req, res) => {
  const result = service.create(req.body);
  if (result.errors) {
    return res.status(400).json({ errors: result.errors });
  }
  res.status(201).json(result);
});

router.get('/', (req, res) => {
  const candidates = service.list();
  res.json(candidates);
});

router.get('/:id', (req, res) => {
  const candidate = service.getById(req.params.id);
  if (!candidate) {
    return res.status(404).json({ error: 'Candidate not found' });
  }
  res.json(candidate);
});

module.exports = router;

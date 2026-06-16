const { Router } = require('express');
const service = require('../services/candidateService');

const router = Router();

router.patch('/:id/status', (req, res) => {
  const result = service.updateStatus(req.params.id, req.body.status);
  if (result.errors) {
    return res.status(400).json({ errors: result.errors });
  }
  if (result.notFound) {
    return res.status(404).json({ error: 'Candidate not found' });
  }
  res.json(result);
});

module.exports = router;

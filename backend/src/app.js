const express = require('express');
const cors = require('cors');
const candidatesRouter = require('./routes/candidates');
const statusRouter = require('./routes/status');
const cvRouter = require('./routes/cv');

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.disable('x-powered-by');

app.use((req, res, next) => {
  res.removeHeader('X-Frame-Options');
  next();
});

app.use('/api/candidates', candidatesRouter);
app.use('/api/candidates', statusRouter);
app.use('/api/candidates', cvRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;

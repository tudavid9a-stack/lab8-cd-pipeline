const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'DevOps Lab 8 — CD Pipeline',
    version: '2.0.0',
    env: process.env.NODE_ENV || 'development',
    redisHost: process.env.REDIS_HOST || 'not-configured',
    timestamp: new Date().toISOString(),
    host: os.hostname(),
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
  });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`App running on :${PORT}`));
}

module.exports = app;

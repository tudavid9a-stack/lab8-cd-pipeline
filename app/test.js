const assert = require('assert');
const http = require('http');
const app = require('./server');

const server = app.listen(0, () => {
  const { port } = server.address();

  const request = (path) =>
    new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${port}${path}`, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
      }).on('error', reject);
    });

  Promise.all([request('/'), request('/health')])
    .then(([rootRes, healthRes]) => {
      assert.strictEqual(rootRes.status, 200);
      assert.strictEqual(rootRes.body.version, '2.0.0');
      assert.strictEqual(healthRes.status, 200);
      assert.strictEqual(healthRes.body.status, 'OK');
      console.log('All Lab 8 Express endpoint tests passed!');
      server.close(() => process.exit(0));
    })
    .catch((err) => {
      console.error(err);
      server.close(() => process.exit(1));
    });
});

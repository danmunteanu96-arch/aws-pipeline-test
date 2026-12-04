const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const index = readFileSync(join(__dirname, 'index.html'));
const port = Number(process.env.PORT || 5000);

http.createServer((req, res) => {
  const path = req.url.split('?')[0];

  if (path !== '/' && path !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }

  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': index.length,
  });
  res.end(req.method === 'HEAD' ? undefined : index);
}).listen(port, '0.0.0.0');

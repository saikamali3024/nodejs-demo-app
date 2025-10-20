'use strict';

const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Hello from nodejs-demo-app');
});

server.listen(port, () => {
  // Log a concise startup message for local and CI visibility
  console.log(`Server listening on http://localhost:${port}`);
});



'use strict';

const http = require('http');

function exit(code) {
  // Ensure we flush stdio before exiting
  setTimeout(() => process.exit(code), 0);
}

const request = http.get('http://localhost:3000', (res) => {
  const ok = res.statusCode === 200;
  if (ok) {
    console.log('Smoke test passed: HTTP 200 received');
    exit(0);
  } else {
    console.error(`Smoke test failed: expected 200, got ${res.statusCode}`);
    exit(1);
  }
});

request.on('error', (err) => {
  console.error('Smoke test error:', err.message);
  exit(1);
});

// Fail fast if server doesn't respond within 5 seconds
request.setTimeout(5000, () => {
  console.error('Smoke test timeout: server did not respond in time');
  request.destroy();
  exit(1);
});



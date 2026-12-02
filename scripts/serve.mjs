#!/usr/bin/env node
// Minimal static server to preview the `next build` export (./out) locally.
// Usage: node scripts/serve.mjs [port]   (default 3000, or $PORT)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const port = Number(process.argv[2] || process.env.PORT || 3000);

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error(`No build found in ${root}. Run "npm run build" first.`);
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// Map a URL path to a file inside ./out, trying the Next export conventions: exact, /index.html, .html
function resolveFile(urlPath) {
  const target = path.join(root, path.normalize(decodeURIComponent(urlPath)));
  if (!target.startsWith(root)) return null; // block path traversal
  for (const candidate of [target, path.join(target, 'index.html'), `${target}.html`]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const urlPath = new URL(req.url, 'http://localhost').pathname;
  const file = resolveFile(urlPath);
  const status = file ? 200 : 404;
  const body = file || path.join(root, '404.html');

  // The only extensionless files in the export are Next's generated PNGs (opengraph-image, apple-icon)
  const ext = path.extname(body);
  res.writeHead(status, { 'content-type': ext ? types[ext] || 'application/octet-stream' : 'image/png' });
  fs.createReadStream(body).pipe(res);
  console.log(status, req.method, urlPath);
});

server.on('error', (err) => {
  console.error(`Server error: ${err.message}`);
  process.exit(1);
});

server.listen(port, () => console.log(`Serving ${root} at http://localhost:${port}`));

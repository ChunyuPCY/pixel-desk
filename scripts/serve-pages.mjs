#!/usr/bin/env node
/**
 * Local preview that emulates GitHub Pages project-site hosting:
 *   http://localhost:4173/pixel-desk/  ->  dist/public/
 *
 * Usage: node scripts/serve-pages.mjs [port]
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const PORT = Number(process.argv[2] || process.env.PORT || 4173);
const BASE = '/pixel-desk';
const ROOT = resolve(process.cwd(), 'dist', 'public');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.wasm': 'application/wasm',
};

function findFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  let filePath = join(ROOT, clean);
  if (!filePath.startsWith(ROOT)) return null;
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    const index = join(filePath, 'index.html');
    if (existsSync(index)) return index;
    filePath = filePath.endsWith('/') ? `${filePath}index.html` : `${filePath}/index.html`;
    return existsSync(filePath) ? filePath : null;
  }
  if (existsSync(filePath)) return filePath;
  // GitHub Pages-style: try directory index for extensionless routes
  if (!extname(filePath)) {
    const index = join(filePath, 'index.html');
    if (existsSync(index)) return index;
  }
  return null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  if (url.pathname === '/' || url.pathname === BASE) {
    res.writeHead(302, { location: `${BASE}/` });
    res.end();
    return;
  }
  if (!url.pathname.startsWith(`${BASE}/`)) {
    res.writeHead(404, { 'content-type': types['.html'] });
    res.end('<!doctype html><meta charset="utf-8"><h1>Not under /pixel-desk/</h1>');
    return;
  }
  const rel = url.pathname.slice(BASE.length);
  const file = findFile(rel);
  if (!file) {
    const notFound = join(ROOT, '404.html');
    res.writeHead(404, { 'content-type': types['.html'] });
    if (existsSync(notFound)) createReadStream(notFound).pipe(res);
    else res.end('404');
    return;
  }
  const ext = extname(file).toLowerCase();
  const headers = { 'content-type': types[ext] || 'application/octet-stream' };
  if (file.includes(`${join(ROOT, 'assets')}`)) {
    headers['cache-control'] = 'public, max-age=31536000, immutable';
  }
  res.writeHead(200, headers);
  createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(`pixel-desk static preview: http://localhost:${PORT}${BASE}/`);
});

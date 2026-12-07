// Minimal static server for dist/ under the site's base path (/New-Portfolio/),
// used by Lighthouse CI and the résumé PDF script. Text is gzipped, as on GitHub Pages.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const BASE = '/New-Portfolio/';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

/** @param {number} port @returns {Promise<import('node:http').Server>} */
export function serveDist(port) {
  const server = createServer(async (req, res) => {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    let file = path.join(DIST, decodeURIComponent(pathname.slice(BASE.length - 1)));
    if (!file.startsWith(DIST) || !pathname.startsWith(BASE)) return res.writeHead(404).end();
    if (pathname.endsWith('/')) file = path.join(file, 'index.html');
    try {
      const body = await readFile(file);
      const type = TYPES[path.extname(file)] ?? 'application/octet-stream';
      const compress = /text|javascript|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
      res
        .writeHead(200, { 'Content-Type': type, ...(compress && { 'Content-Encoding': 'gzip' }) })
        .end(compress ? gzipSync(body) : body);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

// CLI: node scripts/serve-dist.mjs [port] (used by Lighthouse CI)
if (fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const port = Number(process.argv[2] ?? 4322);
  await serveDist(port);
  console.log(`Serving dist/ at http://localhost:${port}${BASE}`);
}

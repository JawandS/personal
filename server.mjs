import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { extname } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';

// Serve only the public directory. Inline the critical CSS to avoid another round trip.
const dir = new URL('./site/', import.meta.url);
const read = file => readFileSync(new URL(file, dir));
const html = read('index.html').toString().replace(
  '<link rel="stylesheet" href="/style.css">',
  () => '<style>' + read('style.css') + '</style>'
);
const content = { br: brotliCompressSync(html), gzip: gzipSync(html), identity: Buffer.from(html) };
const types = { '.woff2': 'font/woff2', '.avif': 'image/avif', '.txt': 'text/plain; charset=utf-8' };
const assets = new Map();
for (const file of readdirSync(dir)) {
  const type = types[extname(file)];
  if (type) assets.set('/' + file, { type, data: read(file) });
}

const redirects = new Map([
  ['/about', '/#about'], ['/research', '/#about'], ['/experience', '/#work'],
  ['/projects', '/#side'], ['/contact', '/#contact'], ['/index.html', '/']
]);
export function serve(req, res) {
  const path = req.url.split('?')[0].replace(/\/$/, '') || '/';
  res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data:; font-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  if (redirects.has(path)) return res.writeHead(301, { Location: redirects.get(path) }).end();
  if (path === '/') {
    const accept = req.headers['accept-encoding'] || '';
    const encoding = ['br', 'gzip'].find(name => accept.split(',').some(item => item.trim() === name));
    if (encoding) res.setHeader('Content-Encoding', encoding);
    return res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding'
    }).end(content[encoding || 'identity']);
  }
  const asset = assets.get(path);
  if (!asset) return res.writeHead(404).end('Not found');
  res.writeHead(200, {
    'Content-Type': asset.type,
    'Cache-Control': path.includes('-v1.') ? 'public, max-age=31536000, immutable' : 'no-cache'
  }).end(asset.data);
}

if (process.argv[1] === fileURLToPath(import.meta.url) && !process.argv.includes('--check')) {
  createServer(serve).listen(Number(process.env.PORT || 3000), '0.0.0.0');
}


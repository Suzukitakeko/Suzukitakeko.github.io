// Run with "node dev.mjs". Development server is only accessible on this computer.
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { extname } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 4321);
const types = {
  '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.avif': 'image/avif', '.pdf': 'application/pdf'
};
function build() {
  execFileSync(process.execPath, ['build.mjs'], { cwd: root, stdio: 'inherit' });
}
build();
const clients = new Set();
const script = '<script>new EventSource("/__reload").onmessage = () => location.reload()</script>';

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    let path = decodeURIComponent(url.pathname);
    if (path === '/__reload') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
      res.write(': local preview\n\n');
      clients.add(res);
      res.on('close', () => clients.delete(res));
      return;
    }
    if (path === '/') path = '/index.html';
    const ext = extname(path).toLowerCase();
    if ((!['/index.html', '/style.css', '/main.js'].includes(path)
        && !path.startsWith('/assets/')) || path.includes('..') || !Object.hasOwn(types, ext)) {
      res.writeHead(404).end();
      return;
    }
    const data = await readFile(root + path.slice(1));
    res.writeHead(200, { 'Content-Type': types[ext], 'Cache-Control': 'no-store' });
    res.end(ext === '.html' ? data.toString().replace('</body>', script + '</body>') : data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`Local preview  http://127.0.0.1:${port}/`));

let timer;
watch(root, { recursive: true }, (_, path) => {
  if (!/^(profile\.mjs|icons\.mjs|build\.mjs|style\.css|main\.js|assets\/.+)$/.test(path)) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    try {
      build();
      for (const client of clients) client.write('data: reload\n\n');
    } catch {
      console.error('Cannot rebuild. Fix the error above and save the file again.');
    }
  }, 120);
});

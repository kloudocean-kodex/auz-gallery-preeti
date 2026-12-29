import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const port = Number(process.env.PORT || 4321);

function parseHeaders(text) {
  const rules = [];
  let current = null;
  for (const raw of text.split('\n')) {
    if (!raw.trim()) continue;
    if (!raw.startsWith(' ') && !raw.startsWith('\t')) {
      current = { path: raw.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const idx = raw.indexOf(':');
      current.headers.push([raw.slice(0, idx).trim(), raw.slice(idx + 1).trim()]);
    }
  }
  return rules;
}

function parseRedirects(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, code] = line.split(/\s+/);
      return { from, to, code: Number(code || 301) };
    });
}

const headerRules = parseHeaders(await readFile(path.join(dist, '_headers'), 'utf8'));
const redirects = parseRedirects(await readFile(path.join(dist, '_redirects'), 'utf8'));

function matchHeaders(urlPath) {
  const headers = {};
  for (const rule of headerRules) {
    const pattern = rule.path.replace('/*', '');
    if (rule.path.endsWith('/*') ? urlPath.startsWith(pattern) : urlPath === rule.path) {
      for (const [key, value] of rule.headers) headers[key] = value;
    }
  }
  return headers;
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json',
};

createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  const redirect = redirects.find((item) => item.from === url.pathname);
  if (redirect) {
    res.writeHead(redirect.code, { Location: redirect.to, ...matchHeaders(url.pathname) });
    res.end();
    return;
  }

  let filePath = path.join(dist, decodeURIComponent(url.pathname));
  try {
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = path.join(filePath, 'index.html');
  } catch {
    if (!path.extname(filePath)) {
      try {
        await stat(`${filePath}.html`);
        filePath = `${filePath}.html`;
      } catch {
        filePath = path.join(dist, '404.html');
        const body = await readFile(filePath);
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...matchHeaders('/404.html') });
        res.end(body);
        return;
      }
    } else {
      filePath = path.join(dist, '404.html');
      const body = await readFile(filePath);
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...matchHeaders('/404.html') });
      res.end(body);
      return;
    }
  }

  try {
    const body = await readFile(filePath);
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', ...matchHeaders(url.pathname) });
    res.end(body);
  } catch {
    const body = await readFile(path.join(dist, '404.html'));
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...matchHeaders('/404.html') });
    res.end(body);
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Pages-compatible server at http://127.0.0.1:${port}`);
});

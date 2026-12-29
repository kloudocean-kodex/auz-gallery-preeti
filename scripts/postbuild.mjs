import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');

function isProduction() {
  const branch = process.env.CF_PAGES_BRANCH;
  if (branch && branch !== 'main') return false;
  return process.env.PUBLIC_SITE_ENV === 'production';
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

function hashesFromHtml(html) {
  const hashes = new Set();
  const re = /<(script|style)([^>]*)>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = re.exec(html))) {
    const attrs = match[2] || '';
    if (/\ssrc=/.test(attrs)) continue;
    const content = match[3] || '';
    if (!content.trim()) continue;
    const digest = createHash('sha256').update(content, 'utf8').digest('base64');
    hashes.add(`'sha256-${digest}'`);
  }
  return hashes;
}

const production = isProduction();
const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const scriptHashes = new Set();
const styleHashes = new Set();

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  for (const hash of hashesFromHtml(html)) {
    if (html.includes(`<style`) && hash) {
      // classify by scanning again below
    }
    scriptHashes.add(hash);
  }
  const styleRe = /<style([^>]*)>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRe.exec(html))) {
    const content = match[2] || '';
    if (!content.trim()) continue;
    styleHashes.add(`'sha256-${createHash('sha256').update(content, 'utf8').digest('base64')}'`);
  }
  const scriptRe = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  while ((match = scriptRe.exec(html))) {
    if (/\ssrc=/.test(match[1] || '')) continue;
    const content = match[2] || '';
    if (!content.trim()) continue;
    scriptHashes.add(`'sha256-${createHash('sha256').update(content, 'utf8').digest('base64')}'`);
  }
}

const csp = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  `script-src 'self' ${[...scriptHashes].join(' ')}`.trim(),
  `style-src 'self' ${[...styleHashes].join(' ')}`.trim(),
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
].join('; ');

const headerLines = [
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: DENY',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  `  Content-Security-Policy: ${csp}`,
];
if (!production) headerLines.push('  X-Robots-Tag: noindex, nofollow');
headerLines.push('', '/_astro/*', '  Cache-Control: public, max-age=31536000, immutable', '');
await writeFile(path.join(dist, '_headers'), headerLines.join('\n'));

const robots = production
  ? 'User-agent: *\nAllow: /\nSitemap: https://auzgallery.com.au/sitemap-index.xml\n'
  : 'User-agent: *\nAllow: /\n';
await writeFile(path.join(dist, 'robots.txt'), robots);

const llms = `# Auz Gallery

Auz Gallery is an Epping-based property photography and marketing studio serving Melbourne real estate agents and property professionals.

- Location: Epping, VIC 3076 — Serving Greater Melbourne
- Phone: 0476 366 537
- Email: auzgallery@gmail.com
- Legal entity: AUZ Gallery Pty Ltd, ABN 90 703 631 396

## Services
- Property photography: https://auzgallery.com.au/photography/
- Floor plans: https://auzgallery.com.au/floor-plans/
- Drone photography and video: https://auzgallery.com.au/drone/
- Virtual staging: $45 per image — https://auzgallery.com.au/virtual-staging/
- Digital declutter: https://auzgallery.com.au/digital-declutter/
- Matterport 3D virtual tours: From $275 inc. — https://auzgallery.com.au/virtual-tour/

## Pages
- https://auzgallery.com.au/
- https://auzgallery.com.au/portfolio/
- https://auzgallery.com.au/about/
- https://auzgallery.com.au/contact/
`;
await writeFile(path.join(dist, 'llms.txt'), llms);

if (!production) {
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    if (!html.includes('noindex, nofollow')) {
      throw new Error(`Preview HTML missing noindex: ${file}`);
    }
  }
}

const og = path.join(dist, 'og-default.jpg');
const ogStat = await stat(og);
if (ogStat.size > 150 * 1024) {
  throw new Error(`og-default.jpg is ${ogStat.size} bytes`);
}

console.log(`Postbuild complete. Production indexing: ${production}`);

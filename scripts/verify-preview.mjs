import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlFiles = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}

await walk(dist);
const headers = await readFile(path.join(dist, '_headers'), 'utf8');
if (!headers.includes('X-Robots-Tag: noindex, nofollow')) {
  throw new Error('Preview _headers missing X-Robots-Tag');
}
const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
if (robots.includes('Sitemap:')) throw new Error('Preview robots.txt should not advertise a sitemap');

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('noindex, nofollow')) throw new Error(`Missing noindex in ${file}`);
}

const banned = [
  'games-room',
  'empty-living-room',
  'kitchen-living',
  'outdoor-space',
  'aerial-modern-house',
  'twilight-exterior-01',
  'craigieburn-fp-01',
  'underdevelopmentsite',
  'auzgallery.online',
];
const all = await readdir(dist, { recursive: true });
for (const name of all) {
  for (const item of banned) {
    if (String(name).includes(item)) throw new Error(`Excluded asset present: ${name}`);
  }
}

console.log(`Preview verification passed for ${htmlFiles.length} HTML files.`);

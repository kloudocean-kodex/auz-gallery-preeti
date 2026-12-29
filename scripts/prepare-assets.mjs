import { mkdir, copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const srcDeclutter = path.join(root, 'src/assets/digital-declutter');
const croppedDir = path.join(root, 'src/assets/digital-declutter-cropped');
const publicDir = path.join(root, 'public');

await mkdir(croppedDir, { recursive: true });
await mkdir(publicDir, { recursive: true });

const files = (await readdir(srcDeclutter)).filter((name) => name.endsWith('.webp'));
for (const file of files) {
  const input = path.join(srcDeclutter, file);
  const output = path.join(croppedDir, file);
  await sharp(input)
    .extract({ left: 0, top: 56, width: 640, height: 371 })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
}

const hero = path.join(root, 'src/assets/recent-portfolio/melbourne-cbd-04.webp');
await sharp(hero)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(path.join(publicDir, 'og-default.jpg'));

const logoSquare = path.join(root, 'src/assets/brand/auzgallery-logo-on-white.webp');
await sharp(logoSquare).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
await sharp(logoSquare).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32.png'));
await sharp(logoSquare).resize(32, 32).png().toFile(path.join(publicDir, 'favicon.ico'));

await copyFile(
  path.join(root, 'src/assets/brand/auzgallery-logo.svg'),
  path.join(publicDir, 'favicon.svg'),
);

console.log('Prepared cropped declutter images, social image and favicons.');

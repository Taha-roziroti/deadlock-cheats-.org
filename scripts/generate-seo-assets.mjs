import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const ogDir = path.join(root, 'public', 'og');
const placeholderSvg = path.join(root, 'public', 'images', 'placeholder.svg');
const heroWebp = path.join(root, 'public', 'images', 'hero', 'fragpunk-hero.webp');
const heroSource = fs.existsSync(placeholderSvg)
  ? placeholderSvg
  : fs.existsSync(heroWebp)
    ? heroWebp
    : null;

const outputs = [
  'default.jpg',
  'home.jpg',
  'pricing.jpg',
  'cloud-dma.jpg',
  'cloud-dma-setup.jpg',
  'requirements.jpg',
  'faq.jpg',
];

if (!heroSource) {
  console.error(
    'generate-seo-assets: need public/images/placeholder.svg or public/images/hero/fragpunk-hero.webp',
  );
  process.exit(1);
}

fs.mkdirSync(ogDir, { recursive: true });

for (const file of outputs) {
  const out = path.join(ogDir, file);
  await sharp(heroSource)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(out);
  console.log(`Wrote ${path.relative(root, out)}`);
}

console.log('SEO OG assets complete.');

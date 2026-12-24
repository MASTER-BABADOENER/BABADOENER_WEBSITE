import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCE_LOGO =
  'C:/Users/mahsu/.gemini/antigravity/brain/ba658339-3755-406f-b0ce-c0795c29ef32/.user_uploaded/media_1798077451879_91c8b07f.jpg';
const OUT_DIR = path.resolve('public/images');
const ICONS_DIR = path.resolve('public/icons');
const DISHES_DIR = path.resolve('public/images/dishes');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function run() {
  await ensureDir(OUT_DIR);
  await ensureDir(ICONS_DIR);
  await ensureDir(DISHES_DIR);

  // Inspect source
  const meta = await sharp(SOURCE_LOGO).metadata();
  console.log(`Source logo: ${meta.width}x${meta.height} (${meta.format})`);

  // Copy raw logo into public/images/source-logo.jpg backup? Better keep crisp web versions only.
  // Trim outer white border slightly to make logo fill neatly
  const trimmed = await sharp(SOURCE_LOGO)
    .trim({ threshold: 10 })
    .toBuffer();
  const trimMeta = await sharp(trimmed).metadata();
  console.log(`Trimmed logo: ${trimMeta.width}x${trimMeta.height}`);

  // 1. Web header logo (WebP + PNG fallback)
  await sharp(trimmed)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, 'logo-baba-doener.webp'));

  await sharp(trimmed)
    .resize({ width: 640, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo-baba-doener.png'));

  // 2. Square padded icons (white background with subtle padding so logo isn't clipped)
  const makeSquareIcon = async (size, paddingRatio, outPath, bg = '#FFFFFF') => {
    const innerWidth = Math.round(size * (1 - paddingRatio * 2));
    const innerHeight = Math.round(size * (1 - paddingRatio * 2));
    const resizedLogo = await sharp(trimmed)
      .resize({ width: innerWidth, height: innerHeight, fit: 'inside' })
      .toBuffer();

    await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: bg,
      },
    })
      .composite([{ input: resizedLogo, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toFile(outPath);
  };

  await makeSquareIcon(32, 0.04, path.resolve('public/favicon-32x32.png'));
  await makeSquareIcon(16, 0.04, path.resolve('public/favicon-16x16.png'));
  await makeSquareIcon(180, 0.08, path.join(ICONS_DIR, 'apple-touch-icon.png'));
  await makeSquareIcon(192, 0.08, path.join(ICONS_DIR, 'icon-192.png'));
  await makeSquareIcon(512, 0.08, path.join(ICONS_DIR, 'icon-512.png'));
  // Maskable icons require safe zone (center 80% / ~10-14% padding)
  await makeSquareIcon(192, 0.14, path.join(ICONS_DIR, 'icon-maskable-192.png'), '#FFFFFF');
  await makeSquareIcon(512, 0.14, path.join(ICONS_DIR, 'icon-maskable-512.png'), '#FFFFFF');

  // 3. Also extract the flaming spit center emblem for crisp small favicon.ico/svg wrapper?
  // Create a clean SVG favicon referencing nothing external (embedded PNG data URI for universal crispness)
  const favBuf = await fs.readFile(path.resolve('public/favicon-32x32.png'));
  const favBase64 = favBuf.toString('base64');
  const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#FFFFFF"/><image href="data:image/png;base64,${favBase64}" width="32" height="32"/></svg>\n`;
  await fs.writeFile(path.resolve('public/favicon.svg'), svgFavicon, 'utf8');

  // 4. OpenGraph Share Image (1200x630)
  const ogLogo = await sharp(trimmed)
    .resize({ width: 780, height: 280, fit: 'inside' })
    .toBuffer();

  const ogSvgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#FFFFFF"/>
      <rect x="0" y="0" width="1200" height="14" fill="#D91B1B"/>
      <rect x="0" y="616" width="1200" height="14" fill="#F59E0B"/>
      <text x="600" y="425" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="800" fill="#141413">Hunger mitgebracht?</text>
      <text x="600" y="478" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="600" fill="#57534E">100 % Kalbfleisch · 24 Std. gereifter Teig · Hausgemachte Soßen</text>
      <rect x="240" y="516" width="720" height="58" rx="29" fill="#D91B1B"/>
      <text x="600" y="553" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF">Nienburg (Weser) · Lieferservice: 0177 845 23 42</text>
    </svg>
  `);

  await sharp(ogSvgOverlay)
    .composite([{ input: ogLogo, top: 82, left: 210 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'og-share.png'));

  // Place a short README inside public/images/dishes
  await fs.writeFile(
    path.join(DISHES_DIR, 'README.txt'),
    'Lege hier spaeter echte Fotos der Gerichte ab (z.B. doener-tasche-kalb.webp) und trage sie in src/data/menu.ts im Feld "image" ein.\n',
    'utf8'
  );

  console.log('All brand assets generated successfully.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

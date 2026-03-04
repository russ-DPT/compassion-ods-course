import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const outDir = join(process.cwd(), 'public', 'images');
mkdirSync(outDir, { recursive: true });

const logos = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PI%20Long%20Dark%20Transparent.png-iYkPdveC5ua53K0Vi3wBW8cHxxEBPB.jpeg',
    output: 'pi-logo-long-dark-transparent.png',
    mode: 'dark'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PI%20Logo%20Long%20Transparent.png-mxaExTvJZm0PQmg0mCng97zizEI1RM.jpeg',
    output: 'pi-logo-long-transparent.png',
    mode: 'light'
  }
];

async function makeTransparent(buffer, outputPath, mode) {
  const image = sharp(buffer);
  const { width, height } = await image.metadata();
  console.log(`  Dimensions: ${width}x${height}`);

  const { data, info } = await image
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);
  let replaced = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    if (mode === 'dark') {
      // Remove dark/gray background and checkerboard
      const brightness = (r + g + b) / 3;
      const isGray = Math.abs(r - g) < 20 && Math.abs(g - b) < 20 && Math.abs(r - b) < 20;

      if (isGray && brightness < 100) {
        pixels[i + 3] = 0;
        replaced++;
      } else if (isGray && brightness < 130) {
        pixels[i + 3] = Math.max(0, Math.floor((brightness - 80) * 5));
        replaced++;
      }
    } else {
      // Remove light/white background and checkerboard
      const brightness = (r + g + b) / 3;
      const isGray = Math.abs(r - g) < 20 && Math.abs(g - b) < 20 && Math.abs(r - b) < 20;

      if (isGray && brightness > 170) {
        pixels[i + 3] = 0;
        replaced++;
      } else if (isGray && brightness > 140) {
        pixels[i + 3] = Math.max(0, 255 - Math.floor((brightness - 140) * 8.5));
        replaced++;
      }
    }
  }

  console.log(`  Made ${replaced} pixels transparent`);

  await sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
    .png()
    .toFile(outputPath);

  console.log(`  Saved: ${outputPath}`);
}

for (const logo of logos) {
  console.log(`Downloading: ${logo.url}`);
  const res = await fetch(logo.url);
  const buffer = Buffer.from(await res.arrayBuffer());
  console.log(`  Downloaded: ${buffer.length} bytes`);

  const outputPath = join(outDir, logo.output);
  await makeTransparent(buffer, outputPath, logo.mode);
}

console.log('Done! Check output/ folder.');

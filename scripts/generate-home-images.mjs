import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const output = path.join(root, "public", "images", "home");
await mkdir(output, { recursive: true });

async function convert(sourceRelative, outputName, maxWidth, maxBytes) {
  const source = path.join(root, sourceRelative);
  const destination = path.join(output, outputName);
  const metadata = await sharp(source).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Could not read dimensions for ${sourceRelative}`);
  const width = Math.min(metadata.width, maxWidth);
  let quality = 82;
  let result;
  while (quality >= 40) {
    result = await sharp(source).resize(width, undefined, { withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(destination);
    if (result.size < maxBytes) break;
    quality -= 5;
  }
  if (!result || result.size >= maxBytes) throw new Error(`${outputName} could not be reduced below ${maxBytes} bytes`);
  console.log(`${sourceRelative} -> public/images/home/${outputName} (${result.width}x${result.height}, ${result.size} bytes, quality ${quality})`);
}

await convert("src/assets/hero-lobby.jpg", "hero-lobby.webp", 1920, 250 * 1024);
await convert("src/assets/hero-lobby.jpg", "hero-lobby-960.webp", 960, 250 * 1024);
await convert("src/assets/material-detail.jpg", "material-detail.webp", 1200, 180 * 1024);

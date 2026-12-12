import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "docs", "source", "factory-photos");
const outputDir = path.join(root, "public", "images", "factory");
const byteLimit = 250 * 1024;
const photos = [
  { id: "a", input: "DSC_0452.JPG.jpeg" },
  { id: "b", input: "DSC_0459.JPG.jpeg" },
  { id: "c", input: "DSC_0514.JPG.jpeg", crop: true },
  { id: "d", input: "WhatsApp Image 2026-12-11 at 04.54.49.jpeg" },
];

await mkdir(outputDir, { recursive: true });

async function encode(inputPath, outputPath, targetWidth, crop) {
  const source = sharp(inputPath);
  const metadata = await source.metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Could not read dimensions for ${path.basename(inputPath)}`);
  const extract = crop ? {
    left: Math.floor(metadata.width * 0.04),
    top: Math.floor(metadata.height * 0.20),
    width: Math.floor(metadata.width * 0.62) - Math.floor(metadata.width * 0.04),
    height: Math.floor(metadata.height * 0.80) - Math.floor(metadata.height * 0.20),
  } : null;
  const availableWidth = extract?.width ?? metadata.width;
  const width = Math.min(targetWidth, availableWidth);
  let encoded;
  let quality = 80;
  for (; quality >= 35; quality -= 5) {
    let image = sharp(inputPath);
    if (extract) image = image.extract(extract);
    encoded = await image.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
    if (encoded.byteLength < byteLimit) break;
  }
  if (!encoded || encoded.byteLength >= byteLimit) throw new Error(`${path.basename(outputPath)} could not be compressed below 250 KB`);
  const dimensions = await sharp(encoded).metadata();
  const size = encoded.byteLength;
  await writeFile(outputPath, encoded);
  const written = await stat(outputPath);
  if (written.size !== size) throw new Error(`Unexpected output size for ${path.basename(outputPath)}`);
  return { path: outputPath, width: dimensions.width, height: dimensions.height, size, quality };
}

for (const photo of photos) {
  const inputPath = path.join(sourceDir, photo.input);
  const variants = [
    [`factory-${photo.id}.webp`, 1920],
    [`factory-${photo.id}-960.webp`, 960],
    [`factory-${photo.id}-thumb.webp`, 400],
  ];
  for (const [filename, width] of variants) {
    const result = await encode(inputPath, path.join(outputDir, filename), width, photo.crop);
    console.log(`${filename}\t${result.width}x${result.height}\t${(result.size / 1024).toFixed(1)} KB\tquality ${result.quality}`);
  }
}

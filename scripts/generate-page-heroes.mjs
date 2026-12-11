import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const spaces = path.join(root, "public/images/spaces");
const output = path.join(root, "public/images/heroes/pages");
const pages = [
  "company",
  "projects",
  "faq",
  "blog",
  "contact-us",
  "tiles-calculator",
  "distributors",
  "collections",
];

async function imageFiles(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const fullPath = path.join(folder, entry.name);
    return entry.isDirectory() ? imageFiles(fullPath) : [fullPath];
  }));
  return nested.flat();
}

const landscapeImages = [];
for (const file of await imageFiles(spaces)) {
  if (!/\.(avif|jpe?g|png|webp)$/i.test(file)) continue;
  const metadata = await sharp(file).metadata();
  if (metadata.width >= metadata.height * 1.5) {
    landscapeImages.push({ file, width: metadata.width, height: metadata.height });
  }
}

if (landscapeImages.length < pages.length) {
  throw new Error(`Need ${pages.length} distinct landscape images; found ${landscapeImages.length}.`);
}

console.log("Qualifying landscape images (width at least 1.5x height):");
for (const image of landscapeImages) {
  console.log(`${path.relative(root, image.file)} (${image.width}x${image.height})`);
}

for (let i = landscapeImages.length - 1; i > 0; i -= 1) {
  const j = Math.floor(Math.random() * (i + 1));
  [landscapeImages[i], landscapeImages[j]] = [landscapeImages[j], landscapeImages[i]];
}

await mkdir(output, { recursive: true });
const maxBytes = 250 * 1024;
for (const [index, page] of pages.entries()) {
  const source = landscapeImages[index];
  const fullPath = path.join(output, `${page}.webp`);
  const mobilePath = path.join(output, `${page}-960.webp`);
  let quality = 80;
  let fullInfo;

  while (quality >= 45) {
    fullInfo = await sharp(source.file)
      .resize(1920, 800, { fit: "cover", position: "attention" })
      .webp({ quality, effort: 5 })
      .toFile(fullPath);
    if (fullInfo.size < maxBytes) break;
    quality -= 5;
  }
  if (!fullInfo || fullInfo.size >= maxBytes) {
    throw new Error(`Could not reduce ${page}.webp below 250 KiB.`);
  }

  const mobileInfo = await sharp(source.file)
    .resize(960, 400, { fit: "cover", position: "attention" })
    .webp({ quality: 78, effort: 5 })
    .toFile(mobilePath);

  console.log(`${page}: ${path.relative(root, source.file)} -> ${fullInfo.size} bytes at quality ${quality}; ${mobileInfo.size} byte mobile version`);
}

import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const spaces = path.join(root, "public/images/spaces");
const outputRoot = path.join(root, "public/images/showrooms");
const assignments = [
  ["sagamu", 8],
  ["abuja", 6],
];
const excluded = new Set(["kitchen/kitchen-002.webp"]);

async function filesUnder(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const fullPath = path.join(folder, entry.name);
    return entry.isDirectory() ? filesUnder(fullPath) : [fullPath];
  }));
  return nested.flat();
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const landscape = [];
for (const file of await filesUnder(spaces)) {
  if (!/\.(avif|jpe?g|png|webp)$/i.test(file)) continue;
  const metadata = await sharp(file).metadata();
  if (metadata.width >= metadata.height * 1.5) {
    const relative = path.relative(spaces, file).replaceAll("\\", "/");
    if (!excluded.has(relative)) landscape.push({ file, relative });
  }
}

const preferred = shuffle(landscape.filter(({ relative }) => relative.startsWith("showroom/")));
const rest = shuffle(landscape.filter(({ relative }) => !relative.startsWith("showroom/")));
const selected = [...preferred, ...rest].slice(0, assignments.reduce((sum, [, count]) => sum + count, 0));
if (selected.length !== 14) {
  throw new Error(`Expected 14 distinct landscape sources, found ${selected.length}.`);
}

let cursor = 0;
for (const [slug, count] of assignments) {
  const folder = path.join(outputRoot, slug);
  await mkdir(folder, { recursive: true });

  for (let ordinal = 1; ordinal <= count; ordinal += 1) {
    const source = selected[cursor++];
    const number = String(ordinal).padStart(2, "0");
    const basename = `${slug}-${number}`;
    const fullPath = path.join(folder, `${basename}.webp`);
    const thumbPath = path.join(folder, `${basename}-thumb.webp`);
    let quality = 80;
    let result;

    while (quality >= 40) {
      result = await sharp(source.file)
        .resize(1600, 900, { fit: "cover", position: "attention" })
        .webp({ quality, effort: 5 })
        .toFile(fullPath);
      if (result.size < 250 * 1024) break;
      quality -= 5;
    }
    if (!result || result.size >= 250 * 1024) {
      throw new Error(`${slug}.${number} could not be compressed below 250 KiB.`);
    }

    await sharp(source.file)
      .resize(400, 225, { fit: "cover", position: "attention" })
      .webp({ quality: 76, effort: 5 })
      .toFile(thumbPath);

    console.log(`showrooms.${slug}.gallery.${number}: ${source.relative} -> ${path.relative(root, fullPath)} (${result.size} bytes)`);
  }
}

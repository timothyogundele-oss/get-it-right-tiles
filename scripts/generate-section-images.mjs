import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const assets = path.join(root, "public/images");
const slots = [
  ["home.audience.homeowner", "interior/interior-050.webp", "home/audience/homeowner.webp"],
  ["home.audience.specifier", "wall/wall-001.webp", "home/audience/specifier.webp"],
  ["home.audience.trade", "interior/interior-051.webp", "home/audience/trade.webp"],
  ["home.projects.hospitality", "interior/interior-012.webp", "home/projects/hospitality.webp"],
  ["home.projects.commercial", "interior/interior-021.webp", "home/projects/commercial.webp"],
  ["home.projects.residential", "interior/interior-025.webp", "home/projects/residential.webp"],
  ["home.heritage", "interior/interior-052.webp", "home/heritage.webp"],
  ["home.catalogue-band", "interior/interior-030.webp", "home/catalogue-band.webp"],
  ["projects.intro", "interior/interior-031.webp", "projects/intro.webp"],
  ["projects.hospitality", "interior/interior-026.webp", "projects/hospitality.webp"],
  ["projects.commercial", "interior/interior-027.webp", "projects/commercial.webp"],
  ["projects.residential", "interior/interior-028.webp", "projects/residential.webp"],
  ["company.applications", "interior/interior-029.webp", "company/applications.webp"],
  ["blog.technical", "bathroom/bathroom-001.webp", "blog/technical.webp"],
  ["blog.projects", "interior/interior-053.webp", "blog/projects.webp"],
  ["blog.trade", "kitchen/kitchen-003.webp", "blog/trade.webp"],
  ["blog.guides", "bathroom/bathroom-002.webp", "blog/guides.webp"],
];

const outputRoot = path.join(assets, "sections");
await mkdir(outputRoot, { recursive: true });

for (const [slot, sourceRelative, outputRelative] of slots) {
  const source = path.join(assets, "spaces", sourceRelative);
  const destination = path.join(outputRoot, outputRelative);
  await mkdir(path.dirname(destination), { recursive: true });

  let quality = 78;
  let result;
  while (quality >= 40) {
    result = await sharp(source)
      .resize(800, 600, { fit: "cover", position: "attention" })
      .webp({ quality, effort: 5 })
      .toFile(destination);
    if (result.size < 120 * 1024) break;
    quality -= 5;
  }

  if (!result || result.size >= 120 * 1024) {
    throw new Error(`${slot} could not be compressed below 120 KiB.`);
  }
  console.log(`${slot}: ${sourceRelative} -> ${outputRelative} (${result.size} bytes)`);
}

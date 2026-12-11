import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const brochureDir = path.join(root, "public", "brochures");
const outputFile = path.join(root, "src", "data", "brochure-sizes.ts");
const entries = await readdir(brochureDir, { withFileTypes: true });
const available = new Map(entries.filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")).map((entry) => [entry.name.slice(0, -4), entry.name]));
const slugs = ["concrete-stone", "decor-series", "la-pared", "marble", "metal-sugar-effect", "multi-pattern", "rustic-punch", "uni", "wood"];
const sizes = {};
const missing = [];

for (const slug of slugs) {
  const fileName = available.get(slug);
  if (!fileName) { missing.push(slug); continue; }
  const info = await stat(path.join(brochureDir, fileName));
  sizes[slug] = Math.round((info.size / (1024 * 1024)) * 10) / 10;
}

const rows = Object.entries(sizes).map(([slug, size]) => `  ${JSON.stringify(slug)}: ${size},`).join("\n");
await writeFile(outputFile, `export const brochureSizesMb: Record<string, number> = {\n${rows}\n};\n`);
console.log(`Wrote brochure sizes for ${Object.keys(sizes).length} PDFs to src/data/brochure-sizes.ts.`);
if (missing.length) console.log(`Missing PDFs (omitted): ${missing.map((slug) => `${slug}.pdf`).join(", ")}`);

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const markPath = path.join(root, "public", "images", "brand", "cdk-mark.png");
const logoPath = path.join(root, "public", "images", "brand", "cdk-logo.webp");
const sourcePath = existsSync(markPath) ? markPath : logoPath;
if (!existsSync(sourcePath)) throw new Error("No favicon artwork found at cdk-mark.png or cdk-logo.webp.");

const outputDir = path.join(root, "public");
await mkdir(outputDir, { recursive: true });
const sourceInfo = await sharp(sourcePath).metadata();
if (!sourceInfo.width || !sourceInfo.height) throw new Error(`Could not read artwork dimensions from ${sourcePath}`);
console.log(`Using ${path.relative(root, sourcePath)} (${sourceInfo.width}x${sourceInfo.height}).`);

async function makeIcon(size) {
  const artwork = await sharp(sourcePath)
    .resize(Math.round(size * 0.76), Math.round(size * 0.76), { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true });
  const canvas = await sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: artwork.data, left: Math.floor((size - artwork.info.width) / 2), top: Math.floor((size - artwork.info.height) / 2) }])
    .png()
    .toBuffer();
  return canvas;
}

const icon32 = await makeIcon(32);
const icon48 = await makeIcon(48);
const icon192 = await makeIcon(192);
const appleIcon = await makeIcon(180);
await Promise.all([
  writeFile(path.join(outputDir, "favicon-32.png"), icon32),
  writeFile(path.join(outputDir, "favicon-192.png"), icon192),
  writeFile(path.join(outputDir, "apple-touch-icon.png"), appleIcon),
  writeFile(path.join(outputDir, "favicon.png"), icon32),
]);

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(2, 4);
const entries = [];
let offset = 6 + 16 * 2;
for (const [size, png] of [[32, icon32], [48, icon48]]) {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size === 256 ? 0 : size, 0);
  entry.writeUInt8(size === 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(offset, 12);
  entries.push(entry, png);
  offset += png.length;
}
await writeFile(path.join(outputDir, "favicon.ico"), Buffer.concat([header, ...entries]));

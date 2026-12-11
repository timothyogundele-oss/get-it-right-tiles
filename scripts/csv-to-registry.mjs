import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CONTACT } from "../src/data/collections.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = path.join(root, "docs", "CMS_REGISTRY.csv");
const outDir = path.join(root, "src", "content", "registry");
const source = await readFile(csvPath, "utf8");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(cell); cell = ""; }
    else if (char === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += char;
  }
  if (cell.length || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
  const [headers, ...data] = rows;
  return data.filter((r) => r.length && r.some(Boolean)).map((r) => Object.fromEntries(headers.map((h, i) => [h.replace(/^\uFEFF/, ""), r[i] ?? ""])));
}

const groups = ["home", "company", "projects", "faq", "blog", "contact", "calculator", "showrooms", "collections", "global", "forms"];
const pageToModule = (page) => ({ "contact-us": "contact", "tiles-calculator": "calculator", distributors: "showrooms", shared: "global", areas: "projects" }[page] ?? (page.startsWith("collections") ? "collections" : page));
const parseDefault = (raw) => {
  if (!raw) return "";
  try { return JSON.parse(raw); } catch { return raw; }
};
function normalizeTokens(value, key) {
  if (typeof value === "string") {
    return value.replace(/\{\{([^}]+)\}\}/g, (token, name) => {
      if (["collection", "contact_email", "year"].includes(name)) return token;
      if (name === "tagline") return "porcelain tiles";
      if (name === "number") return "1";
      if (name === "collection_brochure") return "/brochures/{{collection}}.pdf";
      throw new Error(`Unsupported placeholder {{${name}}} in ${key}`);
    });
  }
  if (Array.isArray(value)) return value.map((item) => normalizeTokens(item, key));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, normalizeTokens(v, key)]));
  return value;
}
const labelFromKey = (key) => key.split(".").at(-1).replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const inferredMaxLength = (value) => {
  if (typeof value === "string") return Math.max(1, value.length);
  if (Array.isArray(value)) return Math.max(1, ...value.map((item) => typeof item === "string" ? item.length : JSON.stringify(item).length));
  if (value && typeof value === "object") return Math.max(1, ...Object.values(value).filter((v) => typeof v === "string").map((v) => v.length));
  return 1;
};
const entryMap = new Map();

function put(entry) {
  entryMap.set(entry.key, entry);
}

for (const row of parseCsv(source)) {
  const originalKey = row.key;
  let key = originalKey.replace(/^distributors\./, "showrooms.");
  key = key.replace(/^global\.nav\.distributors\./, "global.nav.showrooms.");
  key = key.replace(/^global\.nav\.items\.distributors$/, "global.nav.items.showrooms");
  const page = row.page === "distributors" ? "showrooms" : row.page === "contact-us" ? "contact" : row.page === "tiles-calculator" ? "calculator" : row.page === "shared" ? "global" : row.page === "areas" ? "projects" : row.page.startsWith("collections") ? "collections" : row.page;
  const isRepeater = row.store === "table";
  let parsed = normalizeTokens(parseDefault(row.default), key);
  if (["text", "longtext"].includes(row.type) && Array.isArray(parsed) && parsed.length === 1) parsed = parsed[0];
  if (["text", "longtext"].includes(row.type) && typeof parsed === "number") parsed = String(parsed);
  if (row.type === "image" && parsed && typeof parsed === "object" && parsed.src && parsed.src.startsWith("/")) {
    try { await readFile(path.join(root, "public", parsed.src.replace(/^\/+/, ""))); }
    catch { parsed = { ...parsed, src: null, isPlaceholder: false }; }
  }
  if (row.type === "image" && parsed && typeof parsed === "object" && parsed.src === null && parsed.isPlaceholder === undefined) parsed = { ...parsed, isPlaceholder: true };
  const type = row.type === "list-item" ? "list" : row.type;
  put({
    key,
    label: labelFromKey(key),
    type,
    page,
    group: originalKey.startsWith("forms.") ? "forms" : pageToModule(row.page),
    defaultValue: parsed,
    maxLength: Number(row.max_length) || inferredMaxLength(parsed),
    store: row.store,
    phase: Number(row.phase) || 0,
    ...(isRepeater ? { repeater: true } : {}),
    sourceFile: row.source_file,
  });
}

// Align showroom defaults with the current route and move the legacy keys to the new namespace.
const showroomDefaults = {
  "global.nav.items.showrooms": "Our Showrooms",
  "showrooms.meta.title": "Our Showrooms - CDK Integrated Industries",
  "showrooms.meta.description": "Visit CDK showrooms in Sagamu, Ogun State and Abuja (address coming soon).",
  "showrooms.meta.og_title": "Our Showrooms - CDK Integrated Industries",
  "showrooms.meta.og_description": "Visit CDK showrooms in Sagamu, Ogun State and Abuja (address coming soon).",
  "showrooms.hero.eyebrow": "Where to buy",
  "showrooms.hero.title": "Our Showrooms.",
  "showrooms.hero.intro": "Visit a CDK showroom to see the range, handle samples and speak to our team.",
  "showrooms.locator.title": "Our Showrooms",
  "showrooms.trade.title": "Trade & distributor enquiries",
  "showrooms.locator.sagamu.name": "CDK Head Office & Showroom",
  "showrooms.locator.sagamu.address": "Sagamu, Ogun State",
  "showrooms.locator.abuja.name": "CDK Abuja Showroom",
  "showrooms.locator.abuja.address": "1350 Aminu Kano Cres, by Kusti Close Wuse, Abuja 904101, Federal Capital Territory",
};
for (const [key, defaultValue] of Object.entries(showroomDefaults)) {
  const previous = entryMap.get(key);
  if (previous) put({ ...previous, defaultValue: previous.type === "list" ? [defaultValue] : defaultValue });
}

for (const [key, label, defaultValue] of [
  ["global.ribbon.tab_label", "Catalogue ribbon tab label", "Get LookBook"],
  ["global.ribbon.title", "Catalogue ribbon title", "Collection catalogues"],
  ["global.ribbon.subtitle", "Catalogue ribbon subtitle", "View or download a brochure"],
  ["global.ribbon.view", "Catalogue ribbon view link", "View"],
  ["global.ribbon.download", "Catalogue ribbon download link", "Download"],
]) {
  const previous = entryMap.get(key);
  if (previous) put({ ...previous, label, type: "text", defaultValue, maxLength: 80 });
  else put({ key, label, type: "text", page: "global", group: "global", defaultValue, maxLength: 80, store: "registry", phase: 3, sourceFile: "src/components/site/CatalogueRibbon.tsx" });
}

const mapEmbedDefault = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.addressLines.join(", "))}&output=embed`;
for (const [key, label, defaultValue, maxLength] of [
  ["contact.map.title", "Map title", "Find us", 80],
  ["contact.map.directions", "Directions link", "Get directions", 80],
  ["contact.map.open", "Open map link", "Open in Google Maps", 80],
  ["contact.map.embed_url", "Map embed URL", mapEmbedDefault, 500],
]) {
  const previous = entryMap.get(key);
  const value = { key, label, type: "text", page: "contact", group: "contact", defaultValue, maxLength, store: "registry", phase: 3, sourceFile: "src/components/site/ContactMap.tsx" };
  put(previous ? { ...previous, ...value } : value);
}

// Compendium navigation and page hero copy are maintained here so registry generation preserves them.
const compendiumExtras = [
  ["global.nav.items.compendium", "Compendium navigation label", "Compendium", "global", "src/components/site/Nav.tsx"],
  ["compendium.index.hero.eyebrow", "Compendium overview eyebrow", "Compendium", "compendium", "src/routes/compendium.index.tsx"],
  ["compendium.index.hero.title", "Compendium overview title", "A guide to choosing and living with porcelain.", "compendium", "src/routes/compendium.index.tsx"],
  ["compendium.index.hero.intro", "Compendium overview introduction", "Explore technical performance, packaging details and practical guidance for working with CDK porcelain tiles.", "compendium", "src/routes/compendium.index.tsx"],
  ["compendium.technical-performance.hero.eyebrow", "Technical Performance eyebrow", "Compendium / Technical", "compendium", "src/routes/compendium.technical-performance.tsx"],
  ["compendium.technical-performance.hero.title", "Technical Performance title", "Technical Performance", "compendium", "src/routes/compendium.technical-performance.tsx"],
  ["compendium.technical-performance.hero.intro", "Technical Performance introduction", "Compare the published scratch, chemical, slip and gloss data alongside standards notes.", "compendium", "src/routes/compendium.technical-performance.tsx"],
  ["compendium.packaging.hero.eyebrow", "Packaging & Logistics eyebrow", "Compendium / Logistics", "compendium", "src/routes/compendium.packaging.tsx"],
  ["compendium.packaging.hero.title", "Packaging & Logistics title", "Packaging & Logistics", "compendium", "src/routes/compendium.packaging.tsx"],
  ["compendium.packaging.hero.intro", "Packaging & Logistics introduction", "Review carton configurations and pallet quantities by tile size and thickness.", "compendium", "src/routes/compendium.packaging.tsx"],
  ["compendium.installation.hero.eyebrow", "Installation Guide eyebrow", "Compendium / Installation", "compendium", "src/routes/compendium.installation.tsx"],
  ["compendium.installation.hero.title", "Installation Guide title", "Installation Guide", "compendium", "src/routes/compendium.installation.tsx"],
  ["compendium.installation.hero.intro", "Installation Guide introduction", "Prepare the substrate, plan joints and follow the catalogue laying sequence.", "compendium", "src/routes/compendium.installation.tsx"],
  ["compendium.care.hero.eyebrow", "Care & Maintenance eyebrow", "Compendium / Care", "compendium", "src/routes/compendium.care.tsx"],
  ["compendium.care.hero.title", "Care & Maintenance title", "Care & Maintenance", "compendium", "src/routes/compendium.care.tsx"],
  ["compendium.care.hero.intro", "Care & Maintenance introduction", "Maintenance of porcelain tiles on dry surfaces is relatively easy. CDK tiles are highly scratch and stain resistant.", "compendium", "src/routes/compendium.care.tsx"],
  ["compendium.colour-and-samples.hero.eyebrow", "Colour & Samples eyebrow", "Compendium / Colour", "compendium", "src/routes/compendium.colour-and-samples.tsx"],
  ["compendium.colour-and-samples.hero.title", "Colour & Samples title", "Colour & Samples", "compendium", "src/routes/compendium.colour-and-samples.tsx"],
  ["compendium.colour-and-samples.hero.intro", "Colour & Samples introduction", "Understand image and batch variation, then view physical samples before choosing.", "compendium", "src/routes/compendium.colour-and-samples.tsx"],
];
for (const [key, label, defaultValue, page, sourceFile] of compendiumExtras) {
  const value = { key, label, type: "text", page, group: "global", defaultValue, maxLength: 180, store: "registry", phase: 3, sourceFile };
  const previous = entryMap.get(key);
  put(previous ? { ...previous, ...value } : value);
}

// Footer labels and the showroom link are maintained here for registry regeneration.
const footerExtras = [
  ["global.footer.company_label", "Company footer heading", "Company", "text", 80],
  ["global.footer.explore_label", "Explore footer heading", "Explore", "text", 80],
  ["global.footer.compendium_link", "Compendium footer link", { label: "Compendium", href: "/compendium" }, "link", 120],
  ["global.footer.showrooms_line", "Showrooms footer line", "Showrooms: Sagamu / Abuja", "text", 100],
];
for (const [key, label, defaultValue, type, maxLength] of footerExtras) {
  const value = { key, label, type, page: "global", group: "global", defaultValue, maxLength, store: "registry", phase: 3, sourceFile: "src/components/site/Footer.tsx" };
  const previous = entryMap.get(key);
  put(previous ? { ...previous, ...value } : value);
}

const showroomsFooterLink = entryMap.get("global.footer.links.distributors");
if (showroomsFooterLink) put({ ...showroomsFooterLink, label: "Our Showrooms", defaultValue: { label: "Our Showrooms", href: "/showrooms" } });

const decorHero = entryMap.get("collections.decor-series.hero");
if (decorHero) put({ ...decorHero, defaultValue: null, defaultRef: { kind: "collectionHero", slug: "decor-series" } });
const calculatorSizes = entryMap.get("calculator.sizes");
if (calculatorSizes) put({ ...calculatorSizes, maxLength: 200, defaultValue: [
  { id: "300x300", label: "300 × 300", w: 300, h: 300, pcsPerBox: null },
  { id: "300x600", label: "300 × 600", w: 300, h: 600, pcsPerBox: null },
  { id: "400x800", label: "400 × 800", w: 400, h: 800, pcsPerBox: null },
  { id: "600x600", label: "600 × 600", w: 600, h: 600, pcsPerBox: 4 },
  { id: "600x1200", label: "600 × 1200", w: 600, h: 1200, pcsPerBox: 2 },
] });

const heroKeys = {
  "company.hero.image": "company",
  "projects.hero.image": "projects",
  "faq.hero.image": "faq",
  "blog.hero.image": "blog",
  "contact.hero.image": "contact-us",
  "calculator.hero.image": "tiles-calculator",
  "showrooms.hero.image": "showrooms",
  "collections.index.hero.image": "collections",
};
for (const [key, page] of Object.entries(heroKeys)) {
  const existing = entryMap.get(key) ?? { key, label: "Image", type: "image", page: page === "contact-us" ? "contact" : page === "tiles-calculator" ? "calculator" : page, group: page === "contact-us" ? "contact" : page === "tiles-calculator" ? "calculator" : page, maxLength: 500, store: "registry", phase: 3 };
  const pageKey = page === "contact-us" ? "contact-us" : page === "tiles-calculator" ? "tiles-calculator" : page;
  put({ ...existing, type: "image", defaultRef: { kind: "hero", key: pageKey }, defaultValue: null, page: existing.page, group: pageToModule(existing.page) });
}

for (const [key, assetKey] of [["home.hero.image", "hero"], ["home.positioning.image", "positioning"]]) {
  const existing = entryMap.get(key);
  if (existing) put({ ...existing, type: "image", defaultValue: null, defaultRef: { kind: "home", key: assetKey } });
}

const assetsText = await readFile(path.join(root, "src", "lib", "assets.ts"), "utf8");
const slotKeyPattern = /^\s*"([^"]+)": \{ src:/gm;
const assetSlotKeys = [...assetsText.matchAll(slotKeyPattern)].map((m) => m[1]);
for (const key of assetSlotKeys) {
  if (!key.includes(".")) continue;
  const page = key.split(".")[0];
  const module = pageToModule(page);
  if (!groups.includes(module)) continue;
  if (!entryMap.has(key)) put({ key, label: labelFromKey(key), type: "image", page, group: module, defaultValue: null, maxLength: 500, store: "registry", phase: 3, sourceFile: "src/lib/assets.ts", defaultRef: { kind: "slot", key } });
  else if (entryMap.get(key).type === "image") put({ ...entryMap.get(key), defaultRef: { kind: "slot", key } });
}

for (const showroom of ["sagamu", "abuja"]) {
  for (let ordinal = 1; ordinal <= (showroom === "sagamu" ? 8 : 6); ordinal += 1) {
    const number = String(ordinal).padStart(2, "0");
    const key = `showrooms.${showroom}.gallery.${number}`;
    put({ key, label: `${showroom === "sagamu" ? "Sagamu" : "Abuja"} gallery image ${ordinal}`, type: "image", page: "showrooms", group: "showrooms", defaultValue: null, defaultRef: { kind: "showroom", showroom, number }, maxLength: 500, store: "registry", phase: 3, sourceFile: "src/data/showrooms.ts" });
  }
}

const entries = [...entryMap.values()].filter((entry) => groups.includes(entry.group));
const tableEntries = entries.filter((entry) => entry.repeater).map(({ repeater, ...entry }) => entry);
const registryEntries = entries.filter((entry) => !entry.repeater);
const byGroup = new Map(groups.map((group) => [group, []]));
for (const entry of registryEntries) byGroup.get(entry.group).push(entry);

function literal(value) { return JSON.stringify(value, null, 2); }
function defaultExpression(entry) {
  if (entry.defaultRef?.kind === "hero") {
    const key = JSON.stringify(entry.defaultRef.key);
    return `{ src: pageHeroAssets[${key}].hero.image.src, alt: pageHeroAssets[${key}].hero.image.alt, isPlaceholder: pageHeroAssets[${key}].hero.image.isPlaceholder }`;
  }
  if (entry.defaultRef?.kind === "slot") {
    const key = JSON.stringify(entry.defaultRef.key);
    return `{ src: imageSlotAssets[${key}].src, alt: imageSlotAssets[${key}].alt || imageSlotAssets[${key}].label, isPlaceholder: imageSlotAssets[${key}].isPlaceholder }`;
  }
  if (entry.defaultRef?.kind === "home") {
    const key = JSON.stringify(entry.defaultRef.key);
    return `{ src: homeImageAssets[${key}].src, alt: homeImageAssets[${key}].alt }`;
  }
  if (entry.defaultRef?.kind === "collectionHero") {
    return `{ src: collectionAssetPaths(${JSON.stringify(entry.defaultRef.slug)}).hero, alt: "Decor Series porcelain collection hero image" }`;
  }
  if (entry.defaultRef?.kind === "showroom") {
    const index = Number(entry.defaultRef.number) - 1;
    return `(() => { const image = showrooms.find((item) => item.slug === ${JSON.stringify(entry.defaultRef.showroom)})!.images[${index}]; return { src: image.src, alt: image.alt, isPlaceholder: image.isPlaceholder }; })()`;
  }
  return literal(entry.defaultValue);
}
function emitModule(group, items) {
  const imports = new Set(items.flatMap((e) => e.defaultRef?.kind === "hero" ? ["pageHeroAssets"] : e.defaultRef?.kind === "slot" ? ["imageSlotAssets"] : e.defaultRef?.kind === "showroom" ? ["showrooms"] : e.defaultRef?.kind === "home" ? ["homeImageAssets"] : e.defaultRef?.kind === "collectionHero" ? ["collectionAssetPaths"] : []));
  const lines = [];
  lines.push('import type { RegistryEntry } from "./types";');
  if (imports.has("pageHeroAssets") || imports.has("imageSlotAssets")) {
    const names = [...imports].filter((x) => x !== "showrooms");
    lines.push(`import { ${names.join(", ")} } from "../../lib/assets";`);
  }
  if (imports.has("homeImageAssets")) lines.push('import { homeImageAssets } from "../../lib/assets";');
  if (imports.has("collectionAssetPaths")) lines.push('import { collectionAssetPaths } from "../../lib/assets";');
  if (imports.has("showrooms")) lines.push('import { showrooms } from "../../data/showrooms";');
  lines.push("");
  lines.push(`export const ${group}Registry: RegistryEntry[] = [`);
  for (const entry of items) {
    const props = { key: entry.key, label: entry.label, type: entry.type, page: entry.page, group: entry.group, defaultValue: entry.defaultValue, maxLength: entry.maxLength };
    props.defaultValue = undefined;
    const propText = Object.entries(props).filter(([, value]) => value !== undefined).map(([name, value]) => `    ${name}: ${literal(value)},`).join("\n");
    lines.push("  {");
    lines.push(propText);
    lines.push(`    defaultValue: ${defaultExpression(entry)} as RegistryEntry["defaultValue"],`);
    lines.push("  },");
  }
  lines.push("];", "");
  return lines.join("\n");
}

await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, "types.ts"), `export type ContentType = "text" | "longtext" | "link" | "image" | "list";\nexport type LinkValue = { label: string; href: string };\nexport type ImageValue = { src: string | null; alt: string; isPlaceholder?: boolean };\nexport type RegistryValue = string | LinkValue | ImageValue | RegistryValue[];\nexport type RegistryEntry = { key: string; label: string; type: ContentType; page: string; group: string; defaultValue: RegistryValue; maxLength: number };\n`);
for (const group of groups) await writeFile(path.join(outDir, `${group}.ts`), emitModule(group, byGroup.get(group)));
await writeFile(path.join(outDir, "repeaters.ts"), `import type { RegistryEntry } from "./types";\n\nexport const repeaterDefaults: RegistryEntry[] = ${literal(tableEntries)} as RegistryEntry[];\n`);
const index = [
  'import type { RegistryEntry } from "./types";',
  ...groups.map((group) => `import { ${group}Registry } from "./${group}";`),
  'import { repeaterDefaults } from "./repeaters";',
  "",
  `export { repeaterDefaults };`,
  `export const registry: RegistryEntry[] = [${groups.map((group) => `${group}Registry`).join(", ")}].flat();`,
  `export const registryByKey = new Map(registry.map((entry) => [entry.key, entry]));`,
  `export function getDefault(key: string) { return registryByKey.get(key)?.defaultValue; }`,
  "",
].join("\n");
await writeFile(path.join(outDir, "index.ts"), index);
console.log(`Generated ${registryEntries.length} registry entries and ${tableEntries.length} repeater defaults across ${groups.length} modules.`);

import { access, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { registry, repeaterDefaults } from "../src/content/registry/index.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const seen = new Set();
const allowedTokens = new Set(["collection", "contact_email", "year"]);
const tokenKeyRules = {
  collection: (key) => key.startsWith("collections.") || key === "forms.datasheet.eyebrow",
  contact_email: (key) => ["contact.form.success_body", "forms.datasheet.success_body", "collections.detail.products.contact", "faq.contact.email", "blog.cta.email"].includes(key),
  year: (key) => key === "global.footer.copyright",
};

async function checkEntry(entry, context) {
  if (seen.has(entry.key)) errors.push(`${context}: duplicate key ${entry.key}`);
  seen.add(entry.key);
  if (!Number.isInteger(entry.maxLength) || entry.maxLength < 1) errors.push(`${entry.key}: maxLength must be a positive integer`);
  if (!["text", "longtext", "link", "image", "list"].includes(entry.type)) errors.push(`${entry.key}: unsupported type ${entry.type}`);
  const value = entry.defaultValue;
  let length = 0;
  if (entry.type === "text" || entry.type === "longtext") {
    if (typeof value !== "string") errors.push(`${entry.key}: expected a string default`);
    else {
      length = value.length;
      if (entry.key === "contact.map.embed_url" && !isAllowedMapUrl(value)) errors.push(`${entry.key}: URL host/path is not allowed`);
    }
  } else if (entry.type === "link") {
    if (!value || typeof value !== "object" || Array.isArray(value) || typeof value.label !== "string" || typeof value.href !== "string") errors.push(`${entry.key}: link default must be {label, href}`);
    else {
      length = Math.max(value.label.length, value.href.length);
      if (!(value.href.startsWith("/") || value.href.startsWith("#") || /^(https:\/\/|mailto:|tel:)/i.test(value.href))) errors.push(`${entry.key}: unsupported link href scheme`);
    }
  } else if (entry.type === "image") {
    if (!value || typeof value !== "object" || Array.isArray(value) || !(typeof value.src === "string" || value.src === null) || typeof value.alt !== "string" || !value.alt.trim()) errors.push(`${entry.key}: image default must include src and non-empty alt`);
    else {
      length = value.alt.length;
      if (value.src === null && value.isPlaceholder !== true) errors.push(`${entry.key}: non-placeholder image is missing its public src`);
      if (value.src) {
        if (!value.src.startsWith("/")) errors.push(`${entry.key}: image src must be a public path`);
        else {
          const filePath = path.join(root, "public", value.src.replace(/^\/+/, ""));
          try { await access(filePath); const info = await stat(filePath); if (!info.isFile()) errors.push(`${entry.key}: image src is not a file (${value.src})`); }
          catch { errors.push(`${entry.key}: image src does not exist under public (${value.src})`); }
        }
      }
    }
  } else if (entry.type === "list") {
    if (!Array.isArray(value)) errors.push(`${entry.key}: list default must be an array`);
    else length = Math.max(0, ...value.map((item) => typeof item === "string" ? item.length : JSON.stringify(item).length));
  }
  if (length > entry.maxLength) errors.push(`${entry.key}: maxLength ${entry.maxLength} is below default length ${length}`);
  const serialized = JSON.stringify(value);
  for (const match of serialized.matchAll(/\{\{([^}]+)\}\}/g)) {
    const token = match[1];
    if (!allowedTokens.has(token)) errors.push(`${entry.key}: unsupported token {{${token}}}`);
    else if (!tokenKeyRules[token](entry.key)) errors.push(`${entry.key}: token {{${token}}} is not allowed for this key`);
  }
}

function isAllowedMapUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (
      (url.hostname === "www.google.com" && url.pathname.startsWith("/maps")) ||
      (url.hostname === "www.openstreetmap.org" && url.pathname === "/export/embed.html")
    );
  } catch { return false; }
}

for (const entry of registry) await checkEntry(entry, "registry");
for (const entry of repeaterDefaults) await checkEntry(entry, "repeater defaults");

const counts = new Map();
for (const entry of registry) counts.set(entry.page, (counts.get(entry.page) ?? 0) + 1);
const repeaterCounts = new Map();
for (const entry of repeaterDefaults) repeaterCounts.set(entry.page, (repeaterCounts.get(entry.page) ?? 0) + 1);
console.log(`Registry entries: ${registry.length}; repeater defaults: ${repeaterDefaults.length}`);
for (const page of [...new Set([...counts.keys(), ...repeaterCounts.keys()])].sort()) {
  const editable = counts.get(page) ?? 0;
  const repeaters = repeaterCounts.get(page) ?? 0;
  console.log(`${page}: ${editable} registry${repeaters ? ` + ${repeaters} repeater` : ""}`);
}
if (errors.length) {
  console.error(`Registry validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else console.log("Registry validation passed.");

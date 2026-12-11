import assert from "node:assert/strict";
import { calculate, formatM2, TILE_OPTIONS } from "../src/lib/tiles-calculator.ts";

const tile = (size, thickness) => TILE_OPTIONS.find((option) => option.key === `${size}-${thickness}`);
const line = (id, surface, mode, tileKey, fields = {}) => ({ id, surface, mode, tileKey, ...fields });
const checkGroup = (result, { tiles, cartons, suppliedM2 }) => {
  assert.equal(result.groups.length, 1);
  assert.equal(result.groups[0].tiles, tiles);
  assert.equal(result.groups[0].cartons, cartons);
  assert.ok(Math.abs(result.groups[0].suppliedM2 - suppliedM2) < 1e-9);
};

const a = tile("600x600", 10);
const b8 = tile("400x800", 8);
const b10 = tile("400x800", 10);
const d = tile("600x1200", 10);
const e = tile("300x600", 8);
const h = tile("300x1200", 10);
for (const option of [a, b8, b10, d, e, h]) assert.ok(option, "expected carton configuration from PACKAGING_ROWS");

checkGroup(calculate([line("a", "floor", "dimensions", a.key, { lengthM: "5", otherM: "4" })], { mode: "percent", percent: 10 }), { tiles: 62, cartons: 16, suppliedM2: 23.04 });
checkGroup(calculate([line("b", "floor", "dimensions", b8.key, { lengthM: "6", otherM: "5" })], { mode: "percent", percent: 10 }), { tiles: 104, cartons: 21, suppliedM2: 33.6 });
checkGroup(calculate([line("c", "floor", "dimensions", b10.key, { lengthM: "6", otherM: "5" })], { mode: "percent", percent: 10 }), { tiles: 104, cartons: 26, suppliedM2: 33.28 });
checkGroup(calculate([line("d", "floor", "area", d.key, { areaM2: "20" })], { mode: "tiles", extraTiles: 5 }), { tiles: 33, cartons: 17, suppliedM2: 24.48 });
checkGroup(calculate([line("e", "wall", "dimensions", e.key, { lengthM: "3", otherM: "2,5" })], { mode: "percent", percent: 5 }), { tiles: 44, cartons: 6, suppliedM2: 8.64 });

const pooled = calculate([
  line("f1", "floor", "dimensions", a.key, { lengthM: "4", otherM: "3" }),
  line("f2", "floor", "dimensions", a.key, { lengthM: "5", otherM: "1,7" }),
], { mode: "percent", percent: 0 });
assert.equal(pooled.totalNetM2, 20.5);
assert.equal(pooled.groups[0].tiles, 57);
assert.equal(pooled.groups[0].cartons, 15);

checkGroup(calculate([line("g", "floor", "area", a.key, { areaM2: "14.4" })], { mode: "percent", percent: 0 }), { tiles: 40, cartons: 10, suppliedM2: 14.4 });
checkGroup(calculate([line("h", "floor", "area", h.key, { areaM2: "18" })], { mode: "percent", percent: 0 }), { tiles: 50, cartons: 10, suppliedM2: 18 });

const invalid = calculate([
  line("zero", "floor", "dimensions", a.key, { lengthM: "0", otherM: "2" }),
  line("negative", "floor", "dimensions", a.key, { lengthM: "-1", otherM: "2" }),
  line("blank", "floor", "dimensions", a.key, { lengthM: "", otherM: "2" }),
], { mode: "percent", percent: 10 });
assert.equal(invalid.totalNetM2, 0);
assert.equal(invalid.totalCartons, 0);
assert.equal(invalid.lineResults.zero.errors.lengthM, "out_of_range");
assert.equal(invalid.lineResults.negative.errors.lengthM, "out_of_range");
assert.equal(invalid.lineResults.blank.errors.lengthM, "required");

const sameSizeOptions = TILE_OPTIONS.filter((option) => option.size === "400x800");
assert.equal(sameSizeOptions.length, 2);
assert.notEqual(sameSizeOptions[0].key, sameSizeOptions[1].key);
const sameArea = line("compare", "floor", "dimensions", b8.key, { lengthM: "6", otherM: "5" });
const eightMmCartons = calculate([sameArea], { mode: "percent", percent: 10 }).totalCartons;
const tenMmCartons = calculate([{ ...sameArea, tileKey: b10.key }], { mode: "percent", percent: 10 }).totalCartons;
assert.notEqual(eightMmCartons, tenMmCartons);
assert.equal(formatM2(1234.5).replace(/\u00a0/g, " "), "1,234.50");

console.log("Tile calculator tests passed.");

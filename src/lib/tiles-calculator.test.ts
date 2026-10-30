import { describe, expect, test } from "bun:test";
import { computeTiles, TILE_SIZES } from "./tiles-calculator";

const size60 = TILE_SIZES.find((t) => t.id === "600x600")!;
const size60120 = TILE_SIZES.find((t) => t.id === "600x1200")!;
const size3060 = TILE_SIZES.find((t) => t.id === "300x600")!;

describe("computeTiles", () => {
  test("600×600, 24.5 m², with 10% wastage → 26.95 m², 75 tiles, 19 cartons", () => {
    const r = computeTiles(24.5, size60, true);
    expect(r.m2Required).toBe(26.95);
    expect(r.tiles).toBe(75);
    expect(r.boxes).toBe(19);
  });

  test("600×600, 24.5 m², without wastage → 24.5 m², 69 tiles, 18 cartons", () => {
    // 24.5 / 0.36 = 68.06 → 69 tiles (68 covers only 24.48 m²), ceil(69/4) = 18 cartons
    const r = computeTiles(24.5, size60, false);
    expect(r.m2Required).toBe(24.5);
    expect(r.tiles).toBe(69);
    expect(r.boxes).toBe(18);
  });

  test("600×1200, 12 m², with wastage → 13.2 m², 19 tiles, 10 cartons", () => {
    // 600×1200 = 0.72 m²/tile; 13.2 / 0.72 = 18.33 → 19 tiles; ceil(19/2) = 10 cartons
    const r = computeTiles(12, size60120, true);
    expect(r.tiles).toBe(19);
    expect(r.boxes).toBe(10);
  });

  test("300×600 has unverified carton quantity → boxes is null", () => {
    // 300×600 = 0.18 m²/tile; 11 / 0.18 = 61.1 → 62 tiles
    const r = computeTiles(10, size3060, true);
    expect(r.tiles).toBe(62);
    expect(r.boxes).toBeNull();
  });
});

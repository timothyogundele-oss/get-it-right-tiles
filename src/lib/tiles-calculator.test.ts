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

  test("600×600, 24.5 m², without wastage → 24.5 m², 68 tiles, 17 cartons", () => {
    const r = computeTiles(24.5, size60, false);
    expect(r.m2Required).toBe(24.5);
    expect(r.tiles).toBe(68);
    expect(r.boxes).toBe(17);
  });

  test("600×1200, 12 m², with wastage → 2 tiles per m², 14 tiles, 7 cartons", () => {
    const r = computeTiles(12, size60120, true);
    expect(r.tiles).toBe(14);
    expect(r.boxes).toBe(7);
  });

  test("300×600 has unverified carton quantity → boxes is null", () => {
    const r = computeTiles(10, size3060, true);
    expect(r.tiles).toBe(19);
    expect(r.boxes).toBeNull();
  });
});

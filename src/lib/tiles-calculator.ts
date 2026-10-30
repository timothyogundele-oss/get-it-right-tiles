export type TileSize = {
  id: string;
  label: string;
  /** mm */
  w: number;
  /** mm */
  h: number;
  /** pieces per carton — null when unverified */
  pcsPerBox: number | null;
};

/** Sizes CDK manufactures, per cdkindustriesng.com/company. Pcs per carton:
 * 60×60 = 4 (CDK FAQ); 60×120 = 2 (0.72 m²/tile × 2 = 1.44 m²). Others unverified. */
export const TILE_SIZES: TileSize[] = [
  { id: "300x300", label: "300 × 300", w: 300, h: 300, pcsPerBox: null },
  { id: "300x600", label: "300 × 600", w: 300, h: 600, pcsPerBox: null },
  { id: "400x400", label: "400 × 400", w: 400, h: 400, pcsPerBox: null },
  { id: "600x600", label: "600 × 600", w: 600, h: 600, pcsPerBox: 4 },
  { id: "600x1200", label: "600 × 1200", w: 600, h: 1200, pcsPerBox: 2 },
];

export type TileResult = {
  /** m² to cover, wastage applied and rounded up to 2 dp */
  m2Required: number;
  /** whole tiles to order */
  tiles: number;
  /** whole cartons to order — null when carton quantity is unverified */
  boxes: number | null;
};

export function computeTiles(areaSqm: number, tile: TileSize, wastage: boolean): TileResult {
  const m2 = areaSqm * (wastage ? 1.1 : 1);
  const tileArea = (tile.w / 1000) * (tile.h / 1000);
  const tiles = Math.ceil(m2 / tileArea);
  const boxes = tile.pcsPerBox ? Math.ceil(tiles / tile.pcsPerBox) : null;
  // Round to 2dp before ceiling so float drift (24.5*1.1 = 26.95000…003) doesn't bump the value.
  const m2Required = Math.ceil(Number((m2 * 100).toFixed(6))) / 100;
  return {
    m2Required,
    tiles,
    boxes,
  };
}

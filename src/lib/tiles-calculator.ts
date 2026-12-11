import { PACKAGING_ROWS } from "@/data/compendium";

export type Surface = "floor" | "wall";
export type LineMode = "dimensions" | "area";
export type Wastage =
  | { mode: "percent"; percent: number | string }
  | { mode: "tiles"; extraTiles: number | string };

export type CalculatorLine = {
  id: string;
  surface: Surface;
  name?: string;
  mode: LineMode;
  lengthM?: number | string;
  otherM?: number | string;
  areaM2?: number | string;
  tileKey: string;
};

export type LineField = "name" | "lengthM" | "otherM" | "areaM2" | "tileKey";
export type FieldErrorCode = "required" | "invalid_number" | "out_of_range" | "too_long" | "unknown_tile";
export type LineErrors = Partial<Record<LineField, FieldErrorCode>>;

export type TileOption = {
  key: string;
  label: string;
  size: string;
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  pcsPerBox: number;
  m2PerBox: number;
  kgPerBox: number;
  boxesPerPallet: number;
};

export const TILE_OPTIONS: TileOption[] = PACKAGING_ROWS.map((row) => {
  const [widthMm, heightMm] = row.size.split("x").map(Number);
  return {
    key: `${row.size}-${row.thicknessMm}`,
    label: `${widthMm} × ${heightMm} mm · ${row.thicknessMm} mm`,
    size: row.size,
    widthMm,
    heightMm,
    thicknessMm: row.thicknessMm,
    pcsPerBox: row.pcsPerBox,
    m2PerBox: row.m2PerBox,
    kgPerBox: row.kgPerBox,
    boxesPerPallet: row.boxesPerPallet,
  };
});

export function parseDecimal(value: number | string | undefined): number | null {
  if (value === undefined || (typeof value === "string" && value.trim() === "")) return null;
  const parsed = typeof value === "number" ? value : Number(value.trim().replace(",", "."));
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateLine(line: CalculatorLine): { areaM2: number | null; errors: LineErrors } {
  const errors: LineErrors = {};
  if (line.name && line.name.length > 40) errors.name = "too_long";
  if (!TILE_OPTIONS.some((tile) => tile.key === line.tileKey)) errors.tileKey = "unknown_tile";

  if (line.mode === "dimensions") {
    const length = parseDecimal(line.lengthM);
    const other = parseDecimal(line.otherM);
    if (length === null) errors.lengthM = line.lengthM === "" || line.lengthM === undefined ? "required" : "invalid_number";
    else if (length < 0.1 || length > 500) errors.lengthM = "out_of_range";
    if (other === null) errors.otherM = line.otherM === "" || line.otherM === undefined ? "required" : "invalid_number";
    else if (other < 0.1 || other > 500) errors.otherM = "out_of_range";
    if (Object.keys(errors).length) return { areaM2: null, errors };
    return { areaM2: (length as number) * (other as number), errors };
  }

  const area = parseDecimal(line.areaM2);
  if (area === null) errors.areaM2 = line.areaM2 === "" || line.areaM2 === undefined ? "required" : "invalid_number";
  else if (area < 0.1 || area > 100000) errors.areaM2 = "out_of_range";
  return Object.keys(errors).length ? { areaM2: null, errors } : { areaM2: area, errors };
}

export type GroupResult = {
  tile: TileOption;
  lineIds: string[];
  netM2: number;
  tileAreaM2: number;
  baseTiles: number;
  tiles: number;
  wastageTiles: number;
  cartons: number;
  suppliedM2: number;
  spareTiles: number;
  weightKg: number;
  pallets: number;
  areaWithWastageM2: number;
};

export type CalculationResult = {
  lineResults: Record<string, { areaM2: number | null; errors: LineErrors }>;
  totalNetM2: number;
  totalCartons: number;
  groups: GroupResult[];
  wastageError: "out_of_range" | "invalid_number" | null;
};

export function calculate(lines: CalculatorLine[], wastage: Wastage): CalculationResult {
  const lineResults: CalculationResult["lineResults"] = {};
  const pooled = new Map<string, { netM2: number; lineIds: string[] }>();
  let totalNetM2 = 0;

  for (const line of lines) {
    const result = validateLine(line);
    lineResults[line.id] = result;
    if (result.areaM2 === null) continue;
    totalNetM2 += result.areaM2;
    const group = pooled.get(line.tileKey) ?? { netM2: 0, lineIds: [] };
    group.netM2 += result.areaM2;
    group.lineIds.push(line.id);
    pooled.set(line.tileKey, group);
  }

  let wastageError: CalculationResult["wastageError"] = null;
  let percent: number | null = null;
  let extraTiles: number | null = null;
  if (wastage.mode === "percent") {
    percent = parseDecimal(wastage.percent);
    if (percent === null) wastageError = "invalid_number";
    else if (percent < 0 || percent > 50) wastageError = "out_of_range";
  } else {
    extraTiles = parseDecimal(wastage.extraTiles);
    if (extraTiles === null || !Number.isInteger(extraTiles)) wastageError = "invalid_number";
    else if (extraTiles < 0 || extraTiles > 10000) wastageError = "out_of_range";
  }

  const groups: GroupResult[] = [];
  if (!wastageError) {
    for (const [tileKey, group] of pooled) {
      const tile = TILE_OPTIONS.find((option) => option.key === tileKey)!;
      const tileAreaM2 = (tile.widthMm * tile.heightMm) / 1e6;
      const baseTiles = Math.ceil(group.netM2 / tileAreaM2 - 1e-9);
      const tiles = wastage.mode === "percent"
        ? Math.ceil(group.netM2 * (1 + (percent as number) / 100) / tileAreaM2 - 1e-9)
        : baseTiles + (extraTiles as number);
      const cartons = Math.ceil(tiles / tile.pcsPerBox);
      groups.push({
        tile,
        lineIds: group.lineIds,
        netM2: group.netM2,
        tileAreaM2,
        baseTiles,
        tiles,
        wastageTiles: tiles - baseTiles,
        cartons,
        suppliedM2: cartons * tile.m2PerBox,
        spareTiles: cartons * tile.pcsPerBox - tiles,
        weightKg: cartons * tile.kgPerBox,
        pallets: Math.round((cartons / tile.boxesPerPallet) * 10) / 10,
        areaWithWastageM2: wastage.mode === "percent"
          ? group.netM2 * (1 + (percent as number) / 100)
          : tiles * tileAreaM2,
      });
    }
  }

  return {
    lineResults,
    totalNetM2,
    totalCartons: groups.reduce((total, group) => total + group.cartons, 0),
    groups,
    wastageError,
  };
}

export function formatM2(value: number): string {
  return new Intl.NumberFormat("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

import materialImg from "@/assets/material-detail.jpg";

export type Finish = {
  name: string;
  code: string;
  /** CSS color or gradient for the swatch */
  swatch: string;
};

export type SkuRow = {
  sku: string;
  format: string; // mm
  thickness: string;
  finish: string;
  pcsBox: number;
  m2Box: number;
};

export type Collection = {
  slug: string;
  name: string;
  effect: string;
  tagline: string;
  intro: string;
  cover: string;
  applications: string[];
  formats: string[];
  finishes: Finish[];
  skus: SkuRow[];
};

const cover = materialImg;

export const collections: Collection[] = [
  {
    slug: "pietra",
    name: "Pietra",
    effect: "Stone effect",
    tagline: "Quarried character. Engineered consistency.",
    intro:
      "Pietra reproduces the cool mineral depth of European limestone and basalt on a fully vitrified porcelain body. Specified for high-traffic public floors where the visual must hold across calendar years and across replacement runs.",
    cover,
    applications: ["Lobbies", "Retail", "Civic", "Wet areas"],
    formats: ["600×600", "1200×600", "1200×1200"],
    finishes: [
      { name: "Bianco", code: "PT-01", swatch: "oklch(0.92 0.010 80)" },
      { name: "Avorio", code: "PT-02", swatch: "oklch(0.86 0.020 75)" },
      { name: "Grigio", code: "PT-03", swatch: "oklch(0.66 0.008 70)" },
      { name: "Antracite", code: "PT-04", swatch: "oklch(0.32 0.008 60)" },
    ],
    skus: [
      { sku: "PT-01-6060-NAT", format: "600×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 4, m2Box: 1.44 },
      { sku: "PT-01-12060-NAT", format: "1200×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 2, m2Box: 1.44 },
      { sku: "PT-03-12060-LAP", format: "1200×600", thickness: "9.5 mm", finish: "Lappato", pcsBox: 2, m2Box: 1.44 },
      { sku: "PT-04-1212-NAT", format: "1200×1200", thickness: "10 mm", finish: "Natural", pcsBox: 1, m2Box: 1.44 },
    ],
  },
  {
    slug: "marmo",
    name: "Marmo",
    effect: "Marble effect",
    tagline: "Carrara, Calacatta, and Nero — without the lift-and-lay claim.",
    intro:
      "Marmo translates the canonical Italian marbles into through-vein digital porcelain. Engineered for hospitality and high-end residential where the look of natural stone is specified, but the maintenance and consistency of porcelain is required.",
    cover,
    applications: ["Hospitality", "Residential", "Vertical cladding"],
    formats: ["600×1200", "800×800", "1200×2400"],
    finishes: [
      { name: "Bianco Carrara", code: "MR-01", swatch: "oklch(0.94 0.008 80)" },
      { name: "Calacatta Oro", code: "MR-02", swatch: "oklch(0.93 0.020 85)" },
      { name: "Nero Marquina", code: "MR-03", swatch: "oklch(0.22 0.010 60)" },
      { name: "Statuario", code: "MR-04", swatch: "oklch(0.95 0.006 80)" },
    ],
    skus: [
      { sku: "MR-01-6012-POL", format: "600×1200", thickness: "9 mm", finish: "Polished", pcsBox: 2, m2Box: 1.44 },
      { sku: "MR-02-8080-NAT", format: "800×800", thickness: "9.5 mm", finish: "Natural", pcsBox: 2, m2Box: 1.28 },
      { sku: "MR-03-12024-POL", format: "1200×2400", thickness: "6 mm", finish: "Polished", pcsBox: 1, m2Box: 2.88 },
    ],
  },
  {
    slug: "travertino",
    name: "Travertino",
    effect: "Travertine effect",
    tagline: "Roman warmth, modern body.",
    intro:
      "Travertino captures the open-pore softness of cross-cut Roman travertine, sealed inside a 0.5%-absorption porcelain biscuit. Specified for spas, hotel bathrooms, and exterior cladding where natural travertine would weather or stain.",
    cover,
    applications: ["Spa & wellness", "Hotel bathrooms", "Façade"],
    formats: ["600×600", "1200×600"],
    finishes: [
      { name: "Classico", code: "TV-01", swatch: "oklch(0.84 0.030 80)" },
      { name: "Noce", code: "TV-02", swatch: "oklch(0.62 0.040 65)" },
      { name: "Silver", code: "TV-03", swatch: "oklch(0.72 0.008 75)" },
    ],
    skus: [
      { sku: "TV-01-6060-NAT", format: "600×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 4, m2Box: 1.44 },
      { sku: "TV-02-12060-NAT", format: "1200×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 2, m2Box: 1.44 },
    ],
  },
  {
    slug: "cemento",
    name: "Cemento",
    effect: "Concrete effect",
    tagline: "Industrial calm. Engineered finish.",
    intro:
      "Cemento delivers the muted, lightly mottled surface of trowelled architectural concrete, with the slip class, abrasion resistance, and consistency demanded by retail and commercial environments.",
    cover,
    applications: ["Retail", "Workplace", "Galleries"],
    formats: ["600×600", "1200×600", "800×800"],
    finishes: [
      { name: "Bone", code: "CM-01", swatch: "oklch(0.88 0.008 80)" },
      { name: "Pearl", code: "CM-02", swatch: "oklch(0.78 0.006 75)" },
      { name: "Ash", code: "CM-03", swatch: "oklch(0.58 0.006 70)" },
      { name: "Coal", code: "CM-04", swatch: "oklch(0.28 0.006 60)" },
    ],
    skus: [
      { sku: "CM-01-6060-NAT", format: "600×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 4, m2Box: 1.44 },
      { sku: "CM-03-12060-NAT", format: "1200×600", thickness: "9.5 mm", finish: "Natural", pcsBox: 2, m2Box: 1.44 },
      { sku: "CM-04-8080-NAT", format: "800×800", thickness: "9.5 mm", finish: "Natural", pcsBox: 2, m2Box: 1.28 },
    ],
  },
  {
    slug: "legno",
    name: "Legno",
    effect: "Wood effect",
    tagline: "Oak warmth. Porcelain discipline.",
    intro:
      "Legno is a long-plank wood-effect porcelain — the visual of oiled European oak, the slip and water performance of vitrified porcelain. Specified where parquet is wanted but the brief includes wet areas, underfloor heating, or commercial wear.",
    cover,
    applications: ["Residential", "Hospitality", "Underfloor heating"],
    formats: ["200×1200", "150×900"],
    finishes: [
      { name: "Rovere Natural", code: "LG-01", swatch: "oklch(0.74 0.040 75)" },
      { name: "Rovere Smoked", code: "LG-02", swatch: "oklch(0.46 0.030 60)" },
      { name: "Larice", code: "LG-03", swatch: "oklch(0.82 0.020 80)" },
    ],
    skus: [
      { sku: "LG-01-20120-NAT", format: "200×1200", thickness: "9 mm", finish: "Natural", pcsBox: 6, m2Box: 1.44 },
      { sku: "LG-02-15090-NAT", format: "150×900", thickness: "9 mm", finish: "Natural", pcsBox: 10, m2Box: 1.35 },
    ],
  },
  {
    slug: "maxima",
    name: "Maxima",
    effect: "Large-format slab",
    tagline: "1600×3200. One piece. One joint.",
    intro:
      "Maxima is CDK's large-format programme: 1600×3200, 6 mm. Engineered for monolithic vertical cladding, vanity tops, lift cores, and continuous floors where a 2 mm joint is the only visual interruption permitted.",
    cover,
    applications: ["Vertical cladding", "Vanities & tops", "Lift cores"],
    formats: ["1600×3200"],
    finishes: [
      { name: "Bianco Statuario", code: "MX-01", swatch: "oklch(0.95 0.006 80)" },
      { name: "Pietra Grey", code: "MX-02", swatch: "oklch(0.40 0.008 65)" },
      { name: "Calacatta Gold", code: "MX-03", swatch: "oklch(0.92 0.020 85)" },
    ],
    skus: [
      { sku: "MX-01-1632-POL", format: "1600×3200", thickness: "6 mm", finish: "Polished", pcsBox: 1, m2Box: 5.12 },
      { sku: "MX-02-1632-NAT", format: "1600×3200", thickness: "6 mm", finish: "Natural", pcsBox: 1, m2Box: 5.12 },
      { sku: "MX-03-1632-POL", format: "1600×3200", thickness: "6 mm", finish: "Polished", pcsBox: 1, m2Box: 5.12 },
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

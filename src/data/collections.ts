import concreteStoneCover from "@/assets/covers/concrete-stone.jpeg.asset.json";
import uniCover from "@/assets/covers/uni.jpeg.asset.json";
import marbleCover from "@/assets/covers/marble.jpeg.asset.json";
import rusticPunchCover from "@/assets/covers/rustic-punch.jpeg.asset.json";
import laParedCover from "@/assets/covers/la-pared.jpeg.asset.json";
import woodCover from "@/assets/covers/wood.jpeg.asset.json";
import decorSeriesCover from "@/assets/covers/decor-series.jpeg.asset.json";
import metalSugarCover from "@/assets/covers/metal-sugar-effect.jpeg.asset.json";
import multiPatternCover from "@/assets/covers/multi-pattern.jpeg.asset.json";

/**
 * Verified source material: cdkindustriesng.com (collections, company, FAQ pages)
 * and the official CDK look-book covers supplied by the client.
 * Copy is taken from the original site; anything still unverified is flagged in `note`.
 */

export type Finish = {
  name: string;
  code: string;
  /** CSS color or gradient for the indicative swatch */
  swatch: string;
};

export type Product = {
  name: string;
  /** size in mm, as listed by CDK */
  size: string;
  finish: string;
};

export type Collection = {
  slug: string;
  name: string;
  effect: string;
  /** filter group */
  group: "Stone & Concrete" | "Marble" | "Uni" | "Wood" | "Wall & Décor" | "Special";
  tagline: string;
  intro: string;
  /** CDN cover (look-book) or null when the image still needs to be supplied */
  cover: string | null;
  applications: string[];
  formats: string[];
  finishes: Finish[];
  products: Product[];
  /** Copy from the original collection page (verified) */
  sourceUrl?: string;
  /** Set when product data still needs confirmation against the current look book */
  note?: string;
};

export const CATALOGUE_PDF = "https://cdkindustriesng.com/wp-content/uploads/2025/12/CDK-TILES-CATALOGUE.pdf";
export const TECH_SPEC_PDF = "https://cdkindustriesng.com/wp-content/uploads/2023/11/CDK-Technical-Specification.pdf";

export const CONTACT = {
  phones: ["+234 906 206 9918", "+234 906 268 4840"],
  email: "sales@cdkindustries.com",
  addressLines: [
    "Sagamu Interchange (After Federal Road Safety Corps Station)",
    "Lagos–Ibadan Expressway",
    "P.O. Box 833, Sagamu, Ogun State, Nigeria",
  ],
  site: "https://cdkindustriesng.com/",
};

const F_MATT: Finish = { name: "Matt", code: "M", swatch: "oklch(0.78 0.012 70)" };
const F_POLISH: Finish = { name: "Polish", code: "P", swatch: "oklch(0.92 0.008 80)" };
const F_GLOSSY: Finish = { name: "Glossy", code: "GL", swatch: "oklch(0.95 0.006 80)" };
const F_SATIN: Finish = { name: "Satin", code: "S", swatch: "oklch(0.88 0.010 75)" };
const F_RUSTIC: Finish = { name: "Rustic", code: "R", swatch: "oklch(0.60 0.030 65)" };

export const collections: Collection[] = [
  {
    slug: "concrete-stone",
    name: "Concrete & Stone",
    effect: "Concrete & Stone",
    group: "Stone & Concrete",
    tagline: "Earth toned. Urban inspired.",
    intro:
      "From sleek urban floors to earthy, grounded interiors, this collection offers sophisticated surfaces with the strength of porcelain. Perfect for interiors, commercial spaces, and minimalist homes, it’s where form meets function with effortless style.",
    cover: concreteStoneCover.url,
    applications: ["Interiors", "Commercial spaces", "Minimalist homes"],
    formats: ["600×600", "600×1200"],
    finishes: [F_MATT, F_POLISH],
    products: [
      { name: "Tonirello", size: "600×600", finish: "Matt" },
      { name: "Vivaster", size: "600×600", finish: "Matt" },
      { name: "Arcadio (Doncem)", size: "600×600", finish: "Matt" },
      { name: "Axor (Nort CRM)", size: "600×600", finish: "Matt" },
      { name: "Mica Sand", size: "600×1200", finish: "Matt" },
      { name: "Mica Sand", size: "600×600", finish: "Matt" },
      { name: "Roca LGY", size: "600×600", finish: "Polish" },
      { name: "Seaweed (Nero Strut)", size: "600×600", finish: "Matt" },
      { name: "Palladiana", size: "600×600", finish: "Matt" },
      { name: "Gregio Cora", size: "600×600", finish: "Matt" },
      { name: "Menandro", size: "600×1200", finish: "Matt" },
      { name: "Fien", size: "600×1200", finish: "Matt" },
    ],
    sourceUrl: "https://cdkindustriesng.com/porcelain-tiles/",
  },
  {
    slug: "uni",
    name: "Uni",
    effect: "Uni",
    group: "Uni",
    tagline: "Elegant surfaces for modern living.",
    intro:
      "With a clean palette and versatile finish, Uni collection offers a canvas for architects and designers to craft calm, cohesive spaces that speak with quiet confidence. From understated luxury to bold monochromes, Uni collection brings harmony, clarity, and timeless style to every surface.",
    cover: uniCover.url,
    applications: ["Offices", "Residential floors", "Retail"],
    formats: ["600×600"],
    finishes: [F_SATIN, F_POLISH, F_MATT],
    products: [
      { name: "Uni Beige", size: "600×600", finish: "Satin | Polish" },
      { name: "Uni Light Grey", size: "600×600", finish: "Satin | Polish" },
      { name: "Uni Dark Grey", size: "600×600", finish: "Satin | Polish" },
      { name: "Uni Ivory", size: "600×600", finish: "Satin | Polish" },
      { name: "Uni RGY", size: "600×600", finish: "Satin | Polish" },
      { name: "Uni White", size: "600×600", finish: "Satin | Polish" },
      { name: "Brilliant White", size: "600×600", finish: "Matt" },
      { name: "Space Grey", size: "600×600", finish: "Matt" },
      { name: "Oyster White Plain", size: "600×600", finish: "Matt" },
      { name: "Finestra Grigio", size: "600×600", finish: "Matt" },
      { name: "Grigio Luce", size: "600×600", finish: "Matt" },
    ],
    sourceUrl: "https://cdkindustriesng.com/uni/",
  },
  {
    slug: "marble",
    name: "Marble",
    effect: "Marble",
    group: "Marble",
    tagline: "Crafted for beauty. Built to endure.",
    intro:
      "Expertly crafted porcelain tiles that mirror the depth, veining, and prestige of natural marble. Designed for those who demand both beauty and performance. Each tile offers refined aesthetics with superior durability, transforming interiors into enduring works of art.",
    cover: marbleCover.url,
    applications: ["Hospitality", "Residential", "Feature floors"],
    formats: ["600×600", "600×1200"],
    finishes: [F_MATT, F_POLISH],
    products: [
      { name: "Light Mist Taupe", size: "600×600", finish: "Matt" },
      { name: "Light Grey (full body)", size: "600×600", finish: "Polish" },
      { name: "Dark Grey", size: "600×600", finish: "Polish" },
      { name: "Space Grey", size: "600×600", finish: "Matt" },
      { name: "Oyster White Plain", size: "600×600", finish: "Matt" },
      { name: "Grigio Luce", size: "600×600", finish: "Matt" },
      { name: "Brilliant White", size: "600×600", finish: "Matt" },
      { name: "Figaro", size: "600×600", finish: "Matt" },
      { name: "Fausto", size: "600×600", finish: "Matt" },
      { name: "Bordoni", size: "600×600", finish: "Matt" },
      { name: "Black Pearl", size: "600×600", finish: "Matt" },
      { name: "Alesa Stone", size: "600×600", finish: "Matt" },
      { name: "Alabaster", size: "600×600", finish: "Matt" },
      { name: "Amarello", size: "600×600", finish: "Matt" },
      { name: "Onyx Azure", size: "600×600", finish: "Matt" },
    ],
    sourceUrl: "https://cdkindustriesng.com/marble/",
  },
  {
    slug: "rustic-punch",
    name: "Rustic Punch",
    effect: "Rustic Punch",
    group: "Wall & Décor",
    tagline: "Bold surfaces. Lasting impressions.",
    intro:
      "Turn your space into a masterpiece with accent wall tiles in an array of geometric shapes and patterns. Each tile is a tactile experience, capturing the warmth of natural stone with the resilience and beauty of premium porcelain. Perfect for expressive spaces, bold interiors, and architectural depth.",
    cover: rusticPunchCover.url,
    applications: ["Accent walls", "Feature panels", "Bold interiors"],
    formats: ["300×600"],
    finishes: [F_RUSTIC, F_MATT],
    products: [{ name: "Celtic Decor 1", size: "300×600", finish: "Rustic" }],
    sourceUrl: "https://cdkindustriesng.com/rustic-punch/",
    note: "Full pattern index to be confirmed against the current look book.",
  },
  {
    slug: "la-pared",
    name: "La Pared",
    effect: "La Pared",
    group: "Wall & Décor",
    tagline: "Because ordinary is never enough.",
    intro:
      "From subtle, polished finishes to bold, sculptural patterns, La Pared is a curated expression of modern sophistication crafted for accent walls, feature panels, and interior spaces where design meets distinction. Designer-inspired 3D textures and finishes; ideal for living rooms, bathrooms and commercial interiors; durable, lightweight and easy to maintain; precision-crafted for seamless wall applications.",
    cover: laParedCover.url,
    applications: ["Accent walls", "Feature panels", "Living rooms & bathrooms", "Commercial interiors"],
    formats: ["300×600", "600×1200"],
    finishes: [F_GLOSSY, F_MATT],
    products: [
      { name: "Basel Decor", size: "300×600", finish: "Glossy" },
      { name: "Basel BR", size: "300×600", finish: "Glossy" },
      { name: "Basel LYT", size: "300×600", finish: "Glossy" },
      { name: "Celtic Decor", size: "600×1200", finish: "Matt" },
      { name: "Celtic Uno Decor", size: "300×600", finish: "Matt" },
      { name: "Celtic Due Decor", size: "300×600", finish: "Matt" },
      { name: "Celtic Tre Decor", size: "300×600", finish: "Matt" },
      { name: "Celtic Quattro Decor", size: "300×600", finish: "Matt" },
      { name: "Sanomi Decor", size: "300×600", finish: "Matt" },
      { name: "Diamond Decor", size: "300×600", finish: "Matt" },
    ],
    sourceUrl: "https://cdkindustriesng.com/la-pared/",
  },
  {
    slug: "wood",
    name: "Wood",
    effect: "Wood",
    group: "Wood",
    tagline: "Warm, cozy, and fully vitrified.",
    intro:
      "Feel at home on warm and cozy wood-look porcelain tiles from our Wood Collection. These floor tiles, ranging from light to dark wood effect, are suitable for bathrooms and living rooms — the visual of timber with the water performance of fully vitrified porcelain.",
    cover: woodCover.url,
    applications: ["Bathrooms", "Living rooms", "Residential floors"],
    formats: ["300×1200"],
    finishes: [F_MATT],
    products: [
      { name: "Pinewood LBR", size: "300×1200", finish: "Matt" },
      { name: "Amaiah", size: "300×1200", finish: "Matt" },
      { name: "Amaiah BRZ", size: "300×1200", finish: "Matt" },
      { name: "Everette", size: "300×1200", finish: "Matt" },
      { name: "Everette BRZ", size: "300×1200", finish: "Matt" },
      { name: "Nellie", size: "300×1200", finish: "Matt" },
      { name: "Nellie BRZ", size: "300×1200", finish: "Matt" },
    ],
    sourceUrl: "https://cdkindustriesng.com/collections/",
  },
  {
    slug: "decor-series",
    name: "Decor Series",
    effect: "Décor Series",
    group: "Wall & Décor",
    tagline: "Patterns with personality.",
    intro:
      "The Décor Series gathers CDK’s patterned wall tiles — florals, geometrics, and textured reliefs from across the range — into one indexed look book. Pair a décor with its plain-field companion tile to build accent walls with a single specification.",
    cover: decorSeriesCover.url,
    applications: ["Accent walls", "Feature panels", "Bathrooms"],
    formats: ["300×600"],
    finishes: [F_GLOSSY, F_MATT],
    products: [
      { name: "Ador Decor", size: "300×600", finish: "Glossy" },
      { name: "Altea Decor", size: "300×600", finish: "Glossy" },
      { name: "Diamond Classic Decor", size: "300×600", finish: "Matt" },
      { name: "Morif Decor", size: "300×600", finish: "Matt" },
      { name: "La Flor Alter Decor", size: "300×600", finish: "Matt" },
      { name: "Neuva Decor", size: "300×600", finish: "Matt" },
      { name: "Rubeus BR Decor", size: "300×600", finish: "Matt" },
      { name: "Sanomi Decor", size: "300×600", finish: "Matt" },
      { name: "Stripped Linen Decor", size: "300×600", finish: "Matt" },
      { name: "Colosal Decor", size: "300×600", finish: "Matt" },
    ],
    note: "Sizes and finish per décor to be confirmed against the current look book.",
  },
  {
    slug: "metal-sugar-effect",
    name: "Metal Sugar Effect",
    effect: "Metal Sugar Effect",
    group: "Special",
    tagline: "A shimmer that holds its edge.",
    intro:
      "The Metal Sugar Effect Collection brings a granular, light-catching surface to feature walls — a metallic sheen fired into a fully vitrified porcelain body, so the effect stays crisp where paint, wallpaper, or foil would fail.",
    cover: metalSugarCover.url,
    applications: ["Feature walls", "Reception desks", "Retail"],
    formats: ["300×600"],
    finishes: [F_GLOSSY],
    products: [],
    note: "Product list to be confirmed against the current look book.",
  },
  {
    slug: "multi-pattern",
    name: "Multi Pattern",
    effect: "Multi Pattern",
    group: "Special",
    tagline: "One floor. Many voices.",
    intro:
      "Multi Pattern tiles are made for unique designs — mixed pattern bodies that read as a single composed surface once laid. Explore our Multi-Pattern tiles for interiors that refuse the ordinary.",
    cover: multiPatternCover.url,
    applications: ["Feature floors", "Hospitality", "Boutique retail"],
    formats: ["600×600"],
    finishes: [F_MATT],
    products: [],
    note: "Product list to be confirmed against the current look book.",
  },
  {
    slug: "chrystal",
    name: "Chrystal",
    effect: "Chrystal",
    group: "Special",
    tagline: "The luxury polish in the range.",
    intro:
      "The Chrystal collection is CDK’s crystal-polish finish — a deep-gloss surface treatment over marble-look porcelain that reads like polished stone under showroom light. Exuding luxury, easy to maintain.",
    cover: null,
    applications: ["Feature floors", "Lobbies", "Residential"],
    formats: ["600×1200"],
    finishes: [{ name: "Chrystal Polish", code: "CP", swatch: "oklch(0.96 0.004 85)" }],
    products: [{ name: "Menandro", size: "600×1200", finish: "Chrystal Polish" }],
    note: "Cover image and full product list pending confirmation.",
  },
  {
    slug: "calacatta-marble",
    name: "Calacatta Marble",
    effect: "Calacatta Marble",
    group: "Marble",
    tagline: "The canonical white, in porcelain.",
    intro:
      "The Calacatta Marble collection exudes luxury: bold golden-grey veining over a bright white body, reproduced in fully vitrified porcelain without the maintenance claim of quarried stone.",
    cover: null,
    applications: ["Hospitality", "Bathrooms", "Feature walls"],
    formats: ["600×1200"],
    finishes: [F_POLISH],
    products: [{ name: "Onyx Azure", size: "600×1200", finish: "Polish" }],
    note: "Cover image and full product list pending confirmation.",
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

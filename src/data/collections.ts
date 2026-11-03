import concreteStoneCover from "@/assets/covers/concrete-stone.jpeg.asset.json";
import uniCover from "@/assets/covers/uni.jpeg.asset.json";
import marbleCover from "@/assets/covers/marble.jpeg.asset.json";
import rusticPunchCover from "@/assets/covers/rustic-punch.jpeg.asset.json";
import laParedCover from "@/assets/covers/la-pared.jpeg.asset.json";
import woodCover from "@/assets/covers/wood.jpeg.asset.json";
import decorSeriesCover from "@/assets/covers/decor-series.jpeg.asset.json";
import metalSugarCover from "@/assets/covers/metal-sugar-effect.jpeg.asset.json";
import multiPatternCover from "@/assets/covers/multi-pattern.jpeg.asset.json";
import { brochureProducts } from "./collection-products";
import { galleryImages, brochurePdfs } from "./gallery";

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
  /** Five gallery images taken from the official look book */
  gallery?: string[];
  /** Official look-book PDF (CDN asset) */
  pdfUrl?: string;
  /** Grounded one-line summary of the brochure facts */
  brochureSummary?: string;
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
const F_HONED: Finish = { name: "Honed Matte", code: "HM", swatch: "oklch(0.84 0.008 75)" };
const F_ULTRA: Finish = { name: "Ultra Polish", code: "UP", swatch: "oklch(0.94 0.005 80)" };
const F_HDD: Finish = { name: "HDD Polish", code: "HDD", swatch: "oklch(0.90 0.006 80)" };
const F_GLM: Finish = { name: "Gluecid Matte", code: "GM", swatch: "oklch(0.80 0.014 70)" };
const F_GLE: Finish = { name: "Gluecid Effect", code: "GE", swatch: "oklch(0.72 0.030 60)" };
const F_WG: Finish = { name: "Wall Glossy", code: "WG", swatch: "oklch(0.95 0.006 80)" };
const F_WMS: Finish = { name: "Wall Metal Sugar", code: "WMS", swatch: "oklch(0.55 0.030 260)" };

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
    gallery: galleryImages["concrete-stone"],
    pdfUrl: brochurePdfs["concrete-stone"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 35 products in the look book; 8–10 mm body; finishes Matte, Honed Matte, Satin, Ultra Polish and Matte Rustic; sizes 300×600 to 600×1200.",
    applications: ["Interiors", "Commercial spaces", "Minimalist homes"],
    formats: ["600×600", "600×1200", "400×800", "300×600"],
    finishes: [F_MATT, F_HONED, F_SATIN, F_ULTRA, F_RUSTIC],
    products: brochureProducts["concrete-stone"],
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
    gallery: galleryImages["uni"],
    pdfUrl: brochurePdfs["uni"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 21 products in the look book; finishes Matte, Ultra Polish and Satin; sizes 400×800, 600×600 and 600×1200.",
    applications: ["Offices", "Residential floors", "Retail"],
    formats: ["600×600", "600×1200", "400×800"],
    finishes: [F_MATT, F_ULTRA, F_SATIN],
    products: brochureProducts["uni"],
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
    gallery: galleryImages["marble"],
    pdfUrl: brochurePdfs["marble"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 87 products in the look book; 8–10 mm body; finishes Matte, Honed Matte, Satin, Ultra Polish, HDD Polish and Matte Rustic; sizes 300×600 to 600×1200.",
    applications: ["Hospitality", "Residential", "Feature floors"],
    formats: ["600×600", "600×1200", "400×800", "300×600"],
    finishes: [F_MATT, F_HONED, F_SATIN, F_ULTRA, F_HDD, F_RUSTIC],
    products: brochureProducts["marble"],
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
    gallery: galleryImages["rustic-punch"],
    pdfUrl: brochurePdfs["rustic-punch"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 28 wall decors in the look book; 8 mm; Wall Glossy finish; 300×600 mm.",
    applications: ["Accent walls", "Feature panels", "Bold interiors"],
    formats: ["300×600"],
    finishes: [F_WG],
    products: brochureProducts["rustic-punch"],
    sourceUrl: "https://cdkindustriesng.com/rustic-punch/",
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
    gallery: galleryImages["la-pared"],
    pdfUrl: brochurePdfs["la-pared"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 38 wall decors in the look book; 8 mm; Wall Glossy finish; 300×600 mm with 400×800 mm options.",
    applications: ["Accent walls", "Feature panels", "Living rooms & bathrooms", "Commercial interiors"],
    formats: ["300×600", "400×800"],
    finishes: [F_WG],
    products: brochureProducts["la-pared"],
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
    gallery: galleryImages["wood"],
    pdfUrl: brochurePdfs["wood"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 17 wood-look products in the look book; finishes Matte, Honed Matte, Ultra Polish and Matte Rustic; 150×1200 and 300×1200 planks.",
    applications: ["Bathrooms", "Living rooms", "Residential floors"],
    formats: ["300×1200", "150×1200"],
    finishes: [F_MATT, F_HONED, F_ULTRA, F_RUSTIC],
    products: brochureProducts["wood"],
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
    gallery: galleryImages["decor-series"],
    pdfUrl: brochurePdfs["decor-series"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 9 patterned products including 4-piece laying sets (set dimension 1800×2400 mm); finishes Gluecid Matte, Gluecid Effect, Matte, Ultra Polish and Satin.",
    applications: ["Accent walls", "Feature panels", "Bathrooms"],
    formats: ["600×600", "600×1200"],
    finishes: [F_GLM, F_GLE, F_MATT, F_ULTRA, F_SATIN],
    products: brochureProducts["decor-series"],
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
    gallery: galleryImages["metal-sugar-effect"],
    pdfUrl: brochurePdfs["metal-sugar-effect"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 6 metallic wall products in the look book; 10 mm; Wall Metal Sugar finish; 600×1200 mm.",
    applications: ["Feature walls", "Reception desks", "Retail"],
    formats: ["600×1200"],
    finishes: [F_WMS],
    products: brochureProducts["metal-sugar-effect"],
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
    gallery: galleryImages["multi-pattern"],
    pdfUrl: brochurePdfs["multi-pattern"],
    brochureSummary:
      "Glazed porcelain, fully vitrified. 7 patterned products laid as 4-piece sets; 10 mm; finishes Matte, Honed Matte and Ultra Polish; 600×1200 mm.",
    applications: ["Feature floors", "Hospitality", "Boutique retail"],
    formats: ["600×1200"],
    finishes: [F_MATT, F_HONED, F_ULTRA],
    products: brochureProducts["multi-pattern"],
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

export const PACKAGING_ROWS = [
  { size: "300x600", thicknessMm: 8, pcsPerBox: 8, m2PerBox: 1.44, kgPerPiece: 3.3, kgPerBox: 26.0, boxesPerPallet: 48, m2PerPallet: 69.12, kgPerPallet: 1248 },
  { size: "400x800", thicknessMm: 8, pcsPerBox: 5, m2PerBox: 1.6, kgPerPiece: 5.9, kgPerBox: 29.5, boxesPerPallet: 48, m2PerPallet: 76.8, kgPerPallet: 1416 },
  { size: "400x800", thicknessMm: 10, pcsPerBox: 4, m2PerBox: 1.28, kgPerPiece: 7.3, kgPerBox: 29.0, boxesPerPallet: 48, m2PerPallet: 61.44, kgPerPallet: 1392 },
  { size: "600x600", thicknessMm: 10, pcsPerBox: 4, m2PerBox: 1.44, kgPerPiece: 8.0, kgPerBox: 32.0, boxesPerPallet: 32, m2PerPallet: 46.08, kgPerPallet: 1024 },
  { size: "300x1200", thicknessMm: 10, pcsPerBox: 5, m2PerBox: 1.8, kgPerPiece: 7.4, kgPerBox: 37.0, boxesPerPallet: 56, m2PerPallet: 100.8, kgPerPallet: 2072 },
  { size: "600x1200", thicknessMm: 10, pcsPerBox: 2, m2PerBox: 1.44, kgPerPiece: 19.0, kgPerBox: 38.0, boxesPerPallet: 48, m2PerPallet: 69.12, kgPerPallet: 1824 },
] as const;

export const SCRATCH = {
  testMethod: "EN 101",
  isoSpec: "Manufacturer to state classification",
  rows: [
    { finish: "Matte", value: 8.5 },
    { finish: "Honed", value: 8.0 },
    { finish: "Satin", value: 5.5 },
    { finish: "HD-Digital", value: 5.0 },
    { finish: "Polish, Glossy, Crystal Polish", value: 5.0 },
  ],
} as const;

export const CHEMICAL = {
  rows: [
    { test: "Resistance to household chemicals & swimming pool salts", method: "BS EN ISO 10545-13", iso: "Min. Class GB", cdk: "Class GA" },
    { test: "Resistance to low concentration acids & alkalis", method: "BS EN ISO 10545-13", iso: "No visible defect", cdk: "No visible defect" },
    { test: "Resistance to high concentration acids & alkalis", method: "BS EN ISO 10545-13", iso: "No visible defect", cdk: "No visible defect" },
    { test: "Resistance to staining", method: "BS EN ISO 10545-14", iso: "Manufacturer to state classification", cdk: "Class 4" },
  ],
} as const;

export const SLIP_GLOSS = {
  slipMethod: "DIN 51130",
  glossMethod: "Gloss meter at 60 degrees",
  rows: [
    { finish: "Matte", slip: "R9", gloss: "5-7", glossValue: 6 },
    { finish: "Honed Matte", slip: "R8", gloss: "5-7", glossValue: 6 },
    { finish: "Satin", slip: "R6", gloss: "20-25", glossValue: 22.5 },
    { finish: "HD Digital", slip: "N/A", gloss: "90-95", glossValue: 92.5 },
    { finish: "Glossy", slip: "N/A", gloss: "95-98", glossValue: 96.5 },
    { finish: "Polish", slip: "N/A", gloss: "98-100", glossValue: 99 },
    { finish: "Crystal Polish", slip: "N/A", gloss: "100-105", glossValue: 102.5 },
  ],
} as const;

export const STANDARD_NOTES = [
  "The tiles tested comply with the specific requirements of Standard ISO 13006:2018.",
  "Shade variation across the batches is inherent to the manufacturing process and the pre-laying colour comparison is recommended.",
  "ISO 13006:2018: Reference may be made to this International Standard for information regarding requirements which are non-compulsory, but which are listed as 'test method available'.",
  "Determination of linear thermal expansion. Most ceramic tiles have low levels of linear thermal expansion. This test is intended for tiles that are installed in conditions of high thermal variations.",
  "Certain decorative effects may tend to craze. They shall be identified by the manufacturer, in which case the crazing test given in ISO 10545-11 is not applicable.",
] as const;

export const CARE = {
  intro: "Maintenance of porcelain tiles on dry surfaces is relatively easy. CDK tiles are highly scratch and stain resistant.",
  everyday: [
    "By regularly sweeping the floor, you can help avoid scratches that small pebbles or sand can create.",
    "Make it a habit to always wipe the soles of your shoes on a mat before entering the house.",
  ],
  stains: [
    "Thoroughly wipe up any spills using plain water.",
    "While they are not likely to stain your porcelain tiles, spills may stain the grout between the tiles, and if they are left to sit for too long, they may also stain the actual tiles.",
  ],
  cleaning: [
    "Plain water is the ideal cleaner because it leaves no residue if you dry the surface of the tiles thoroughly after cleaning.",
    "If tiles are left wet after cleaning, there may be some unsightly mineral residue after the water dries, but this can easily be removed by spot cleaning.",
    "If stains resist cleaning with water alone, you can use a mild acidic solution, such as white vinegar. Use it highly diluted, rinse with plain water, then dry.",
    "As food stains are acidic in nature, try using a mild alkaline solution.",
    "Use common detergents sparingly, rinse with plain water and dry thoroughly.",
  ],
} as const;

export const LAYING = {
  beforeYouLay: [
    "All CDK products are subject to size and shade variations. Please check the size, batch number, caliber, tone, choice, colour and quality of the pieces before the installation, as no claims will be accepted once the tiles are installed.",
    "Place some tiles on the floor (2 or 3 sqm) and check the overall technical and aesthetic characteristics with care, and check that there is enough product to finish the work.",
  ],
  substrate: "The substrate must be a compact cement bed. A levelling system ensures flatness between tiles, avoiding movements during the mortar setting. This reduces the time for the ceramic laying, obtaining a perfect lippage-free finish. Avoid movements between the tiles due to the mortar setting.",
  adhesives: "We recommend laying the tiles using suitable adhesives for each kind of product and surface. As a general rule, tiles must be installed in the same position. The minimum joint is 2 mm for rectified tiles, although we suggest a higher joint for big size products. After grouting, remove any excess product as quickly as possible by repeatedly washing the area with a sponge and water.",
  groutJoints: [
    "The width of grout joints must be established by the installation supervisor, unless grout widths are regulated by national laying standards.",
    "The grout colour should be selected according to the colour of the tile. We recommend selecting a matching colour. Before using fine-grain coloured grout on lapped, polished or brushed products, always test it: if the pigment is very adhesive, it can be difficult to remove.",
  ],
  steps: [
    "First, set the tool to the scale according to the tile thickness.",
    "Introduce the crossheads and continue laying the adjacent tiles.",
    "Put the wedges in the crosshead manually.",
    "Tighten the wedges with the pliers to level the pieces.",
    "Allow for setting for the time recommended by the manufacturer of the adhesive cement.",
    "Remove the crossheads. Hit the crosshead with a rubber mallet or with your foot in the direction of the joint. Do not hit the wedges.",
  ],
  claims: [
    "Manufacturer's responsibility is only limited to replacement of defective material, if any, prior to fixing of tiles, and we will not entertain claims of any nature after the tiles are installed.",
    "Therefore, if any issue is found on the delivered product, the contractor for installation or the client should not install the tiles. The issue should be communicated to CDK for investigation and further action for resolution as required.",
    "The company will not accept any claim if this is due to the problems caused by not following these suggestions and instructions.",
  ],
} as const;

export const IMAGE_NOTICE = "The tile images shown on this website and in CDK catalogues are for illustrative purposes only. Due to differences in screen displays, lighting conditions, and printing processes, actual colours, patterns, and finishes may vary from what is depicted. We recommend viewing physical samples before making a final selection.";
export const IMAGE_NOTICE_WEB = IMAGE_NOTICE;
export const SOURCE_LINE = "Source: CDK product catalogue, pages 12-15.";
export const COMPENDIUM_LABEL = "Compendium";

export const COMPENDIUM_PAGE_COPY = {
  index: { eyebrow: COMPENDIUM_LABEL, title: "A guide to choosing and living with porcelain.", intro: "Explore technical performance, packaging details and practical guidance for working with CDK porcelain tiles." },
  technicalPerformance: { eyebrow: "Compendium / Technical", title: "Technical Performance", intro: "Compare the published scratch, chemical, slip and gloss data alongside standards notes." },
  packaging: { eyebrow: "Compendium / Logistics", title: "Packaging & Logistics", intro: "Review carton configurations and pallet quantities by tile size and thickness." },
  installation: { eyebrow: "Compendium / Installation", title: "Installation Guide", intro: "Prepare the substrate, plan joints and follow the catalogue laying sequence." },
  care: { eyebrow: "Compendium / Care", title: "Care & Maintenance", intro: CARE.intro, caption: "A bathroom setting with porcelain tile surfaces." },
  colourAndSamples: { eyebrow: "Compendium / Colour", title: "Colour & Samples", intro: "Understand image and batch variation, then view physical samples before choosing." },
} as const;

export const CARE_CLEANING_GUIDANCE = {
  do: [
    "Plain water, followed by thorough drying.",
    "Highly diluted white vinegar; rinse with plain water, then dry.",
    "A mild alkaline solution for food stains.",
    "Use detergents sparingly, rinse with plain water and dry thoroughly.",
  ],
  avoid: [
    "Leaving tiles wet after cleaning.",
    "Leaving spills to sit.",
    "Strong or undiluted solutions.",
    "Heavy detergent use.",
  ],
} as const;

export const COLOUR_GUIDANCE = {
  batchCheck: "Please check the batch number, tone and caliber before installation.",
  sampleCallout: "View physical samples before making a final selection.",
} as const;

export const COMPENDIUM_NAV = [
  { slug: "technical-performance", title: "Technical Performance", summary: "Compare the published scratch, chemical, slip and gloss data alongside standards notes.", sections: [{ id: "scratch-resistance", label: "Scratch Resistance" }, { id: "chemical-resistance", label: "Chemical Resistance" }, { id: "slip-resistance", label: "Slip Resistance & Gloss" }, { id: "standards-notes", label: "Standards & Notes" }] },
  { slug: "packaging", title: "Packaging & Logistics", summary: "Review carton configurations and pallet quantities by tile size and thickness.", sections: [{ id: "specifications", label: "Packaging Specifications" }, { id: "pallets", label: "Pallet Data" }] },
  { slug: "installation", title: "Installation Guide", summary: "Prepare the substrate, plan joints and follow the catalogue laying sequence.", sections: [{ id: "before-you-lay", label: "Before You Lay" }, { id: "substrate", label: "Substrate & Adhesives" }, { id: "grout-joints", label: "Grout Joints" }, { id: "laying-steps", label: "Laying Steps" }, { id: "claims", label: "Responsibility & Claims" }] },
  { slug: "care", title: "Care & Maintenance", summary: "Keep tile surfaces clean with routine sweeping, prompt spill care and suitable cleaners.", sections: [{ id: "everyday-care", label: "Everyday Care" }, { id: "stains", label: "Stains & Spills" }, { id: "cleaning", label: "Cleaning Solutions" }] },
  { slug: "colour-and-samples", title: "Colour & Samples", summary: "Understand image and batch variation, then view physical samples before choosing.", sections: [{ id: "image-representation", label: "Image Representation" }, { id: "shade-variation", label: "Shade Variation" }, { id: "samples", label: "Viewing Samples" }] },
] as const;

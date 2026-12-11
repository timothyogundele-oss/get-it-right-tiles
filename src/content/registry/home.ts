import type { RegistryEntry } from "./types";
import { homeImageAssets, imageSlotAssets } from "../../lib/assets";
import { homeImageAssets } from "../../lib/assets";

export const homeRegistry: RegistryEntry[] = [
  {
    key: "home.meta.title",
    label: "Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "CDK — Specification-grade porcelain, made in Nigeria" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.meta.description",
    label: "Description",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 300,
    defaultValue: "CDK Integrated Industries. Rectified porcelain tile manufactured to EN 14411 / ISO 13006 in Nigeria. Get it right — you can't afford to do it again." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.meta.og_title",
    label: "Og Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "CDK — Get it right. You can't afford to do it again." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.meta.og_description",
    label: "Og Description",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 300,
    defaultValue: "Specification-grade porcelain by CDK Integrated Industries, a Chagoury Group company." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "CDK INTEGRATED INDUSTRIES · TRUSTED NAME IN PORCELAIN TILES" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.title",
    label: "Title",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: "Get It Right. You Can’t Afford to Do It Again." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.body",
    label: "Body",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: "Specification-grade porcelain, manufactured in Nigeria to EN 14411 / ISO 13006. Built for the projects you will be judged on a decade from now." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.cta.projects",
    label: "Projects",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: {
  "label": "See Reference Projects",
  "href": "#projects"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.cta.datasheet",
    label: "Datasheet",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: {
  "label": "Request Datasheet",
  "href": "#audience"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.hero.image",
    label: "Image",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: homeImageAssets["hero"].src, alt: homeImageAssets["hero"].alt } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.1",
    label: "1",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "EN 14411 / ISO 13006"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.2",
    label: "2",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Water Absorption ≤ 0.5%"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.3",
    label: "3",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Rectified Edge"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.4",
    label: "4",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "PEI Class IV–V"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.5",
    label: "5",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "DCOF Compliant"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.6",
    label: "6",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Manufactured in Nigeria"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.marquee.items.7",
    label: "7",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Chagoury Group"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "01 — The Brief" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.title",
    label: "Title",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: "A floor specified today will be judged in 2040." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.body.1",
    label: "1",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 1000,
    defaultValue: "Tile is the single longest-lived material decision on a project. It outlasts the furniture, the fixtures, the paint, and most of the people who specified it. Choosing on price alone is a debt the building inherits — re-laid lobbies, crazed glaze in year three, slip claims in year five, replacement runs that no longer match." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.body.2",
    label: "2",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 800,
    defaultValue: "CDK is engineered against that outcome. Rectified porcelain, sub-half-percent absorption, manufactured to European specification on Nigerian soil. We are not the cheapest tile in the market. We are the one you do not have to replace." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.1.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 30,
    defaultValue: [
  "≤ 0.5%"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.1.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Water absorption"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.2.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 30,
    defaultValue: [
  14411
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.2.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "EN / ISO standard"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.3.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 30,
    defaultValue: [
  "V"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.3.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "PEI abrasion class"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.4.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 30,
    defaultValue: [
  1973
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.stats.4.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Chagoury Group, est."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.positioning.image",
    label: "Image",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: homeImageAssets["positioning"].src, alt: homeImageAssets["positioning"].alt } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "02 — Our Projects" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.title",
    label: "Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: "Spaces made to last." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.cta",
    label: "Cta",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: {
  "label": "Explore our projects",
  "href": "/projects"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.empty_caption",
    label: "Empty Caption",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: "Project photography to be added" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "03 — Specification" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.title",
    label: "Title",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: "For the people who write the schedule of finishes." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.body",
    label: "Body",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: "Every CDK SKU is tested and documented to the European norm. Architects and specifiers can request the full datasheet, technical drawings, and CAD/BIM blocks for any active collection." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.cta",
    label: "Cta",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: {
  "label": "Request Datasheet",
  "href": "#contact"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.1.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Standard"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.1.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "EN 14411 Annex G / ISO 13006 BIa"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.1.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Dry-pressed porcelain, group BIa"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.2.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Water absorption"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.2.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "≤ 0.5%"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.2.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Per ISO 10545-3"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.3.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Modulus of rupture"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.3.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "≥ 35 N/mm²"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.3.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Per ISO 10545-4"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.4.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Abrasion resistance"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.4.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "PEI Class IV–V"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.4.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Per ISO 10545-7, glazed tiles"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.5.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Slip resistance"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.5.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "R10 / R11 · DCOF ≥ 0.42"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.5.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Per DIN 51130 / ANSI A326.3"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.6.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Edge"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.6.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "Rectified"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.6.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "Calibrated for 2 mm joint"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.7.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Certification"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.7.value",
    label: "Value",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 120,
    defaultValue: [
  "SON · MAN · NEPC · CE marked"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.specification.rows.7.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 200,
    defaultValue: [
  "On request"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "04 — Choose your door" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.title",
    label: "Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 160,
    defaultValue: "Three audiences. Three honest paths." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.intro",
    label: "Intro",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 300,
    defaultValue: "One funnel does not serve a homeowner, a specifier, and a distributor. We stopped pretending it did." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.1.number",
    label: "Number",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 10,
    defaultValue: [
  "I"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.1.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Homeowner"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.1.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: [
  "Designing a home you intend to keep."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.1.body",
    label: "Body",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: [
  "Visit a CDK showroom, take samples home, and have your contractor specify against a real datasheet — not a market guess."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.1.cta",
    label: "Cta",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: {
  "label": "Find a showroom",
  "href": "#contact"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.2.number",
    label: "Number",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 10,
    defaultValue: [
  "II"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.2.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Architect & Specifier"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.2.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: [
  "Writing tile into the schedule of finishes."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.2.body",
    label: "Body",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: [
  "Download datasheets, CAD/BIM blocks, slip and absorption certificates. Order specifier samples direct from the factory."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.2.cta",
    label: "Cta",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: {
  "label": "Open the specifier portal",
  "href": "#contact"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.3.number",
    label: "Number",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 10,
    defaultValue: [
  "III"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.3.label",
    label: "Label",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 80,
    defaultValue: [
  "Distributor & Trade"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.3.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: [
  "Stocking a brand that doesn’t come back."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.3.body",
    label: "Body",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: [
  "Apply for CDK trade terms. Consistent supply, protected pricing, marketing assets and showroom support for activated dealers."
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.items.3.cta",
    label: "Cta",
    type: "link",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: {
  "label": "Apply for trade terms",
  "href": "#contact"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "home.collections.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "05 — Collections" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.collections.title",
    label: "Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 160,
    defaultValue: "The collections. One standard." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.collections.intro",
    label: "Intro",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 600,
    defaultValue: "Concrete & Stone. Uni. Marble. Rustic Punch. La Pared. Wood. Décor Series. Metal Sugar Effect. Multi Pattern — every one on the same fully vitrified, fully rectified body. Browse by look, then request samples in three clicks." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "06 — Heritage" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.title",
    label: "Title",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: "Backed by half a century of building Nigeria." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.body.1",
    label: "1",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: "CDK Integrated Industries is part of the Chagoury Group — the institutional builder behind Eko Atlantic, the Eko Hotel, and five decades of Nigeria’s most consequential infrastructure." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.body.2",
    label: "2",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 600,
    defaultValue: "That lineage is not décor. It is the reason a CDK warranty means something, the reason our supply runs hold across calendar years, and the reason we specify to the standards European mills specify to. Our address has not changed. Our standard has not slipped." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.facts.1",
    label: "1",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Chagoury Group"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.facts.2",
    label: "2",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Est. 1971 · Lagos"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage.facts.3",
    label: "3",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "CDK · 2008"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: "07 — Plan & specify" as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.title",
    label: "Title",
    type: "longtext",
    page: "home",
    group: "home",
    maxLength: 180,
    defaultValue: "Estimate your order, then hold the catalogue." as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.calculator.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Tile Calculator"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.calculator.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 160,
    defaultValue: [
  "Room area + 10% wastage → tiles and cartons"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.pdf.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Tiles Catalogue (PDF)"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.pdf.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 160,
    defaultValue: [
  "All collections · official CDK brochure"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.spec.title",
    label: "Title",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 100,
    defaultValue: [
  "Technical Specification (PDF)"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue.spec.note",
    label: "Note",
    type: "list",
    page: "home",
    group: "home",
    maxLength: 160,
    defaultValue: [
  "ISO 13006:2018 test data"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.homeowner",
    label: "Homeowner",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.audience.homeowner"].src, alt: imageSlotAssets["home.audience.homeowner"].alt || imageSlotAssets["home.audience.homeowner"].label, isPlaceholder: imageSlotAssets["home.audience.homeowner"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.specifier",
    label: "Specifier",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.audience.specifier"].src, alt: imageSlotAssets["home.audience.specifier"].alt || imageSlotAssets["home.audience.specifier"].label, isPlaceholder: imageSlotAssets["home.audience.specifier"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.audience.trade",
    label: "Trade",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.audience.trade"].src, alt: imageSlotAssets["home.audience.trade"].alt || imageSlotAssets["home.audience.trade"].label, isPlaceholder: imageSlotAssets["home.audience.trade"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.hospitality",
    label: "Hospitality",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.projects.hospitality"].src, alt: imageSlotAssets["home.projects.hospitality"].alt || imageSlotAssets["home.projects.hospitality"].label, isPlaceholder: imageSlotAssets["home.projects.hospitality"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.commercial",
    label: "Commercial",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.projects.commercial"].src, alt: imageSlotAssets["home.projects.commercial"].alt || imageSlotAssets["home.projects.commercial"].label, isPlaceholder: imageSlotAssets["home.projects.commercial"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.projects.residential",
    label: "Residential",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.projects.residential"].src, alt: imageSlotAssets["home.projects.residential"].alt || imageSlotAssets["home.projects.residential"].label, isPlaceholder: imageSlotAssets["home.projects.residential"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.heritage",
    label: "Heritage",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.heritage"].src, alt: imageSlotAssets["home.heritage"].alt || imageSlotAssets["home.heritage"].label, isPlaceholder: imageSlotAssets["home.heritage"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
  {
    key: "home.catalogue-band",
    label: "Catalogue Band",
    type: "image",
    page: "home",
    group: "home",
    maxLength: 500,
    defaultValue: { src: imageSlotAssets["home.catalogue-band"].src, alt: imageSlotAssets["home.catalogue-band"].alt || imageSlotAssets["home.catalogue-band"].label, isPlaceholder: imageSlotAssets["home.catalogue-band"].isPlaceholder } as RegistryEntry["defaultValue"],
  },
];

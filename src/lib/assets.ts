export const collectionSlugs = [
  "concrete-stone",
  "decor-series",
  "la-pared",
  "marble",
  "metal-sugar-effect",
  "multi-pattern",
  "rustic-punch",
  "uni",
  "wood",
] as const;

export type CollectionSlug = (typeof collectionSlugs)[number];

export const pageHeroAlt = "Interior with porcelain tile surfaces";

export const homeImageAssets = {
  hero: { src: "/images/home/hero-lobby.webp", mobileSrc: "/images/home/hero-lobby-960.webp", alt: "CDK porcelain installation, hospitality lobby, Lagos" },
  positioning: { src: "/images/home/material-detail.webp", alt: "Rectified porcelain edge detail, CDK" },
} as const;

export const footerLogoAsset = {
  src: "/images/brand/cdk-logo-white.webp",
  alt: "CDK Integrated Industries",
  width: 385,
  height: 183,
} as const;

export const pageHeroAssets = {
  company: { hero: { image: { src: "/images/heroes/pages/company.webp", mobileSrc: "/images/heroes/pages/company-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  projects: { hero: { image: { src: "/images/heroes/pages/projects.webp", mobileSrc: "/images/heroes/pages/projects-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  faq: { hero: { image: { src: "/images/heroes/pages/faq.webp", mobileSrc: "/images/heroes/pages/faq-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  blog: { hero: { image: { src: "/images/heroes/pages/blog.webp", mobileSrc: "/images/heroes/pages/blog-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  "contact-us": { hero: { image: { src: "/images/heroes/pages/contact-us.webp", mobileSrc: "/images/heroes/pages/contact-us-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  "tiles-calculator": { hero: { image: { src: "/images/heroes/pages/tiles-calculator.webp", mobileSrc: "/images/heroes/pages/tiles-calculator-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  showrooms: { hero: { image: { src: "/images/heroes/pages/distributors.webp", mobileSrc: "/images/heroes/pages/distributors-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
  collections: { hero: { image: { src: "/images/heroes/pages/collections.webp", mobileSrc: "/images/heroes/pages/collections-960.webp", alt: pageHeroAlt, isPlaceholder: true } } },
} as const;

export type PageHeroKey = keyof typeof pageHeroAssets;

export const imageSlotAssets = {
  "home.audience.homeowner": { src: "/images/sections/home/audience/homeowner.webp", alt: "Interior with porcelain tile surfaces", label: "Homeowner audience image", isPlaceholder: true },
  "home.audience.specifier": { src: "/images/sections/home/audience/specifier.webp", alt: "Interior with porcelain tile surfaces", label: "Specifier audience image", isPlaceholder: true },
  "home.audience.trade": { src: "/images/sections/home/audience/trade.webp", alt: "Interior with porcelain tile surfaces", label: "Trade audience image", isPlaceholder: true },
  "home.projects.hospitality": { src: "/images/sections/home/projects/hospitality.webp", alt: "Interior with porcelain tile surfaces", label: "Hospitality project image", isPlaceholder: true },
  "home.projects.commercial": { src: "/images/sections/home/projects/commercial.webp", alt: "Interior with porcelain tile surfaces", label: "Commercial project image", isPlaceholder: true },
  "home.projects.residential": { src: "/images/sections/home/projects/residential.webp", alt: "Interior with porcelain tile surfaces", label: "Residential project image", isPlaceholder: true },
  "home.heritage": { src: "/images/sections/home/heritage.webp", alt: "Interior with porcelain tile surfaces", label: "Heritage section image", isPlaceholder: true },
  "home.catalogue-band": { src: "/images/sections/home/catalogue-band.webp", alt: "Interior with porcelain tile surfaces", label: "Catalogue section image", isPlaceholder: true },
  "projects.intro": { src: "/images/sections/projects/intro.webp", alt: "Interior with porcelain tile surfaces", label: "Projects page image", isPlaceholder: true },
  "projects.hospitality": { src: "/images/sections/projects/hospitality.webp", alt: "Interior with porcelain tile surfaces", label: "Hospitality project image", isPlaceholder: true },
  "projects.commercial": { src: "/images/sections/projects/commercial.webp", alt: "Interior with porcelain tile surfaces", label: "Commercial project image", isPlaceholder: true },
  "projects.residential": { src: "/images/sections/projects/residential.webp", alt: "Interior with porcelain tile surfaces", label: "Residential project image", isPlaceholder: true },
  "company.applications": { src: "/images/sections/company/applications.webp", alt: "Interior with porcelain tile surfaces", label: "Applications section image", isPlaceholder: true },
  "company.facility.factory": { src: null, alt: "", label: "Insert factory photo", isPlaceholder: true },
  "company.facility.production-line": { src: null, alt: "", label: "Insert production line photo", isPlaceholder: true },
  "company.facility.showroom": { src: null, alt: "", label: "Insert showroom photo", isPlaceholder: true },
  "blog.technical": { src: "/images/sections/blog/technical.webp", alt: "Interior with porcelain tile surfaces", label: "Technical topic image", isPlaceholder: true },
  "blog.projects": { src: "/images/sections/blog/projects.webp", alt: "Interior with porcelain tile surfaces", label: "Projects topic image", isPlaceholder: true },
  "blog.trade": { src: "/images/sections/blog/trade.webp", alt: "Interior with porcelain tile surfaces", label: "Trade topic image", isPlaceholder: true },
  "blog.guides": { src: "/images/sections/blog/guides.webp", alt: "Interior with porcelain tile surfaces", label: "Guides topic image", isPlaceholder: true },
} as const;

export type ImageSlotKey = keyof typeof imageSlotAssets;

const galleryCounts: Record<CollectionSlug, number> = {
  "concrete-stone": 5,
  "decor-series": 5,
  "la-pared": 5,
  marble: 5,
  "metal-sugar-effect": 5,
  "multi-pattern": 5,
  "rustic-punch": 5,
  uni: 5,
  wood: 5,
};

export function collectionAssetPaths(slug: CollectionSlug) {
  const cover = `/images/covers/${slug}.webp`;

  return {
    cover,
    hero: slug === "decor-series" ? "/images/heroes/decor-series.jpg" : `/images/heroes/${slug}.webp`,
    brochure: `/brochures/${slug}.pdf`,
    gallery: Array.from({ length: galleryCounts[slug] }, (_, index) =>
      `/images/gallery/${slug}/${slug}-${String(index + 1).padStart(2, "0")}.webp`,
    ),
  };
}

export const compendiumImages = {
  overview: { src: "/images/home/material-detail.webp", alt: "Rectified porcelain edge detail, CDK", isPlaceholder: false },
  technical: { src: "/images/home/material-detail.webp", alt: "Rectified porcelain edge detail, CDK", isPlaceholder: false },
  packaging: { src: "/images/spaces/wall/wall-002.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  installation: { src: "/images/spaces/interior/interior-001.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  care: { src: "/images/spaces/bathroom/bathroom-001.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  colour: { src: "/images/covers/uni.webp", alt: "Uni collection cover", isPlaceholder: false },
  packagingDetail: { src: "/images/spaces/wall/wall-001.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  installationDetail: { src: "/images/spaces/interior/interior-002.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  careDetail: { src: "/images/spaces/bathroom/bathroom-002.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  careKitchen: { src: "/images/spaces/kitchen/kitchen-001.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  careInterior: { src: "/images/spaces/interior/interior-003.webp", alt: "Interior with porcelain tile surfaces", isPlaceholder: true },
  installationTile: { src: "/images/covers/concrete-stone.webp", alt: "Concrete & Stone collection cover", isPlaceholder: false },
  colourDetail: { src: "/images/covers/marble.webp", alt: "Marble collection cover", isPlaceholder: false },
} as const;

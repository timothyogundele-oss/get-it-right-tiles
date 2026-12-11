import type { RegistryEntry } from "./types";

export const globalRegistry: RegistryEntry[] = [
  {
    key: "global.nav.logo",
    label: "Logo",
    type: "image",
    page: "global",
    group: "global",
    maxLength: 500,
    defaultValue: {
  "src": "/images/brand/cdk-logo-white.webp",
  "alt": "CDK Integrated Industries logo"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.descriptor",
    label: "Descriptor",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: "Tiles & Surfaces — Nigeria" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.about",
    label: "About",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "About Us",
  "href": "/company"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.company",
    label: "Company",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Company",
    "href": "/company"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.projects",
    label: "Projects",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Our Projects",
    "href": "/projects"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.showrooms",
    label: "Showrooms",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  "Our Showrooms"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.faq",
    label: "Faq",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "FAQ",
    "href": "/faq"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.blog",
    label: "Blog",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Blog",
    "href": "/blog"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.collections",
    label: "Collections",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Collections",
    "href": "/collections"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.calculator",
    label: "Calculator",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Tile Calculator",
    "href": "/tiles-calculator"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.items.contact",
    label: "Contact",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  {
    "label": "Contact",
    "href": "/contact-us"
  }
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.logo",
    label: "Logo",
    type: "image",
    page: "global",
    group: "global",
    maxLength: 500,
    defaultValue: {
  "src": "/images/brand/cdk-logo-white.webp",
  "alt": "CDK Integrated Industries logo"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.eyebrow",
    label: "Eyebrow",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: "Specify CDK" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.title",
    label: "Title",
    type: "longtext",
    page: "global",
    group: "global",
    maxLength: 180,
    defaultValue: "Begin the specification." as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.body",
    label: "Body",
    type: "longtext",
    page: "global",
    group: "global",
    maxLength: 500,
    defaultValue: "Tell us the project, the audience, and the timeline. A CDK specialist responds with samples, datasheets, and the right distributor for your location." as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.quote",
    label: "Quote",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 150,
    defaultValue: {
  "label": "Request Quote",
  "href": "/contact-us"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.office_label",
    label: "Office Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: "Head Office" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.office_name",
    label: "Office Name",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 150,
    defaultValue: "CDK Integrated Industries Ltd." as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.direct_label",
    label: "Direct Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Direct" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.downloads_label",
    label: "Downloads Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Downloads" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.navigation_label",
    label: "Navigation Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Explore" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.not_found.code",
    label: "Code",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 10,
    defaultValue: "404" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.not_found.title",
    label: "Title",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: "Page not found" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.not_found.body",
    label: "Body",
    type: "longtext",
    page: "global",
    group: "global",
    maxLength: 300,
    defaultValue: "The page you're looking for doesn't exist or has been moved." as RegistryEntry["defaultValue"],
  },
  {
    key: "global.not_found.home",
    label: "Home",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Go home",
  "href": "/"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.error.title",
    label: "Title",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: "This page didn't load" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.error.retry",
    label: "Retry",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Try again" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.error.back",
    label: "Back",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Go back" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.site_label",
    label: "Site Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Site" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.featured_label",
    label: "Featured Label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Featured" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.home",
    label: "Home",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Home",
  "href": "/"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.collections",
    label: "Collections",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Collections",
  "href": "/collections"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.company",
    label: "Company",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Company",
  "href": "/company"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.projects",
    label: "Projects",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Our Projects",
  "href": "/projects"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.distributors",
    label: "Distributors",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Distributors",
  "href": "/distributors"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.calculator",
    label: "Calculator",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Tile Calculator",
  "href": "/tiles-calculator"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.faq",
    label: "Faq",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "FAQ",
  "href": "/faq"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.blog",
    label: "Blog",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Blog",
  "href": "/blog"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.links.contact",
    label: "Contact",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Contact Us",
  "href": "/contact-us"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.downloads.catalogue",
    label: "Catalogue",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 120,
    defaultValue: {
  "label": "Tiles Catalogue (PDF)",
  "href": "https://cdkindustriesng.com/wp-content/uploads/2025/12/CDK-TILES-CATALOGUE.pdf"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.downloads.technical",
    label: "Technical",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 120,
    defaultValue: {
  "label": "Technical Specification (PDF)",
  "href": "https://cdkindustriesng.com/wp-content/uploads/2023/11/CDK-Technical-Specification.pdf"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.copyright",
    label: "Copyright",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 180,
    defaultValue: "© {{year}} CDK Integrated Industries · A Chagoury Group Company" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.certifications.1",
    label: "1",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 60,
    defaultValue: [
  "SON"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.certifications.2",
    label: "2",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 60,
    defaultValue: [
  "MAN"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.certifications.3",
    label: "3",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 60,
    defaultValue: [
  "NEPC"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.footer.certifications.4",
    label: "4",
    type: "list",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: [
  "EN 14411 / ISO 13006"
] as RegistryEntry["defaultValue"],
  },
  {
    key: "global.error.message_fallback",
    label: "Message Fallback",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 160,
    defaultValue: "Something went wrong." as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.about_cdK",
    label: "About CdK",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "About CDK",
  "href": "/company"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.collections_heading",
    label: "Collections Heading",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "The Collections" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.collections_all",
    label: "Collections All",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "All collections",
  "href": "/collections"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.contact_us",
    label: "Contact Us",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Contact Us",
  "href": "/contact-us"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.calculator",
    label: "Calculator",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Tiles Calculator",
  "href": "/tiles-calculator"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.quote_mobile",
    label: "Quote Mobile",
    type: "link",
    page: "global",
    group: "global",
    maxLength: 100,
    defaultValue: {
  "label": "Request Quote",
  "href": "/contact-us"
} as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.menu_open",
    label: "Menu Open",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 50,
    defaultValue: "Open menu" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.nav.menu_close",
    label: "Menu Close",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 50,
    defaultValue: "Close menu" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.ribbon.tab_label",
    label: "Catalogue ribbon tab label",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Get LookBook" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.ribbon.title",
    label: "Catalogue ribbon title",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Collection catalogues" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.ribbon.subtitle",
    label: "Catalogue ribbon subtitle",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "View or download a brochure" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.ribbon.view",
    label: "Catalogue ribbon view link",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "View" as RegistryEntry["defaultValue"],
  },
  {
    key: "global.ribbon.download",
    label: "Catalogue ribbon download link",
    type: "text",
    page: "global",
    group: "global",
    maxLength: 80,
    defaultValue: "Download" as RegistryEntry["defaultValue"],
  },
];

import { CONTACT } from "@/data/collections";

export type ShowroomImage = {
  key: string;
  ordinal: number;
  src: string;
  thumb: string;
  alt: string;
  caption: string;
  enabled: boolean;
  isPlaceholder: true;
};

export type Showroom = {
  slug: "sagamu" | "abuja";
  name: string;
  addressLines: readonly string[];
  images: ShowroomImage[];
};

function showroomImages(slug: Showroom["slug"], count: number): ShowroomImage[] {
  return Array.from({ length: count }, (_, index) => {
    const ordinal = index + 1;
    const number = String(ordinal).padStart(2, "0");
    const base = `/images/showrooms/${slug}/${slug}-${number}`;
    return {
      key: `showrooms.${slug}.gallery.${number}`,
      ordinal,
      src: `${base}.webp`,
      thumb: `${base}-thumb.webp`,
      alt: "Showroom interior",
      caption: `${slug === "sagamu" ? "Sagamu" : "Abuja"} showroom ${number}`,
      enabled: true,
      isPlaceholder: true,
    };
  });
}

export const showrooms: Showroom[] = [
  {
    slug: "sagamu",
    name: "CDK Head Office & Showroom",
    addressLines: CONTACT.addressLines,
    images: showroomImages("sagamu", 8),
  },
  {
    slug: "abuja",
    name: "CDK Abuja Showroom",
    addressLines: ["Address to be announced"],
    images: showroomImages("abuja", 6),
  },
];

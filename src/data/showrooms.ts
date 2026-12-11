import { CONTACT } from "@/data/collections";

export type ShowroomImage = {
  key: string;
  ordinal: number;
  src: string;
  thumb: string;
  alt: string;
  caption: string;
  enabled: boolean;
  isPlaceholder: boolean;
  width?: number;
  height?: number;
  position?: string;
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
    addressLines: ["1350 Aminu Kano Cres, by Kusti Close Wuse, Abuja 904101, Federal Capital Territory"],
    images: [
      {
        ...showroomImages("abuja", 1)[0],
        alt: "Entrance of the CDK Abuja Showroom, with glass doors and planters",
        caption: "CDK Abuja Showroom - entrance",
        isPlaceholder: false,
        width: 1152,
        height: 864,
        position: "center top",
      },
      ...showroomImages("abuja", 6).slice(1),
    ],
  },
];

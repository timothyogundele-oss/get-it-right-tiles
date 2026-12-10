export type ContentType = "text" | "longtext" | "link" | "image" | "list";
export type LinkValue = { label: string; href: string };
export type ImageValue = { src: string | null; alt: string; isPlaceholder?: boolean };
export type RegistryValue = string | LinkValue | ImageValue | RegistryValue[];
export type RegistryEntry = { key: string; label: string; type: ContentType; page: string; group: string; defaultValue: RegistryValue; maxLength: number };

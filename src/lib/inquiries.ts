
const collectionSlugs = ["concrete-stone", "decor-series", "la-pared", "marble", "metal-sugar-effect", "multi-pattern", "rustic-punch", "uni", "wood"] as const;

export type InquiryType = "contact" | "datasheet";
export type Inquiry = {
  type: InquiryType;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  location: string | null;
  message: string;
  collection_slug: string | null;
  source_path: string | null;
};

export type InquiryField = keyof Inquiry;
export type InquiryFieldError = "required" | "too_long" | "invalid_email" | "invalid_type" | "unknown_collection" | "invalid_value";
export type InquiryErrors = Partial<Record<InquiryField, InquiryFieldError>>;
export type ValidationResult = { ok: true; value: Inquiry } | { ok: false; errors: InquiryErrors };

export function sanitise(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function validate(input: unknown): ValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: { name: "invalid_value" } };
  }
  const candidate = input as Record<string, unknown>;
  const errors: InquiryErrors = {};
  const type = sanitise(candidate.type);
  const name = sanitise(candidate.name);
  const email = sanitise(candidate.email);
  const message = sanitise(candidate.message);

  if (type !== "contact" && type !== "datasheet") errors.type = "invalid_type";
  if (!name) errors.name = "required";
  else if (name.length > 100) errors.name = "too_long";
  if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "invalid_email";
  if (!message) errors.message = "required";
  else if (message.length > 3000) errors.message = "too_long";

  const optional = (key: "phone" | "company" | "location" | "collection_slug" | "source_path", max: number) => {
    const raw = candidate[key];
    if (raw === null || raw === undefined) return null;
    if (typeof raw !== "string") {
      errors[key] = "invalid_value";
      return null;
    }
    const value = sanitise(raw);
    if (!value) return null;
    if (value.length > max) errors[key] = "too_long";
    if (key === "collection_slug" && !collectionSlugs.includes(value as (typeof collectionSlugs)[number])) errors.collection_slug = "unknown_collection";
    return value;
  };

  const phone = optional("phone", 40);
  const company = optional("company", 150);
  const location = optional("location", 150);
  const collection_slug = optional("collection_slug", 60);
  const source_path = optional("source_path", 200);

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    value: {
      type: type as InquiryType,
      name,
      email,
      phone,
      company,
      location,
      message,
      collection_slug,
      source_path,
    },
  };
}

export function countLinks(message: string): number {
  return [...message.matchAll(/\b(?:https?:\/\/|www\.|mailto:)[^\s<>"']+/gi)].length;
}

export type BotSubmissionInput = {
  honeypot?: string | { website?: string };
  startedAt: number;
  now: number;
  linkCount: number;
};

export function isBotSubmission({ honeypot, startedAt, now, linkCount }: BotSubmissionInput): boolean {
  const website = typeof honeypot === "string" ? honeypot : honeypot?.website;
  if (typeof website === "string" && website.trim() !== "") return true;
  const elapsed = now - startedAt;
  return !Number.isFinite(elapsed) || elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000 || linkCount > 3;
}

export async function hashIp(ip: string, salt: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function clientIp(headers: Headers): string {
  const cloudflareIp = headers.get("cf-connecting-ip")?.trim();
  if (cloudflareIp) return cloudflareIp;
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

export function buildNotificationEmail(inquiry: Inquiry): { subject: string; body: string } {
  const optional = (value: string | null) => value || "Not provided";
  return {
    subject: `New website enquiry - ${inquiry.type}`,
    body: [
      `Type: ${inquiry.type}`,
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${optional(inquiry.phone)}`,
      `Company: ${optional(inquiry.company)}`,
      `Location: ${optional(inquiry.location)}`,
      `Message: ${inquiry.message}`,
      `Collection slug: ${optional(inquiry.collection_slug)}`,
      `Source path: ${optional(inquiry.source_path)}`,
    ].join("\n"),
  };
}

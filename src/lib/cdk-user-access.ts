export const CDK_USER_ROLES = ["admin", "super_admin"] as const;

export type CdkUserRole = (typeof CDK_USER_ROLES)[number];

export type ManagedCdkUser = {
  id: string;
  email: string;
  role: CdkUserRole;
};

export function isCdkUserRole(value: unknown): value is CdkUserRole {
  return typeof value === "string" && CDK_USER_ROLES.includes(value as CdkUserRole);
}

export function normalizeCdkUserEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidCdkUserEmail(email: string): boolean {
  const normalizedEmail = normalizeCdkUserEmail(email);
  return normalizedEmail.length <= 255 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
}
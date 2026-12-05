import { CDK_PROJECT_ADMIN_EMAIL } from "@/lib/projects-admin";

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

export function canChangeCdkUserRole(input: {
  actorUserId: string;
  targetUserId: string;
  targetEmail: string;
  targetCurrentRole: CdkUserRole;
  requestedRole: CdkUserRole;
  superAdminCount: number;
}): boolean {
  if (input.actorUserId === input.targetUserId) return false;
  if (
    normalizeCdkUserEmail(input.targetEmail) === normalizeCdkUserEmail(CDK_PROJECT_ADMIN_EMAIL) &&
    input.requestedRole !== "super_admin"
  ) {
    return false;
  }
  if (
    input.targetCurrentRole === "super_admin" &&
    input.requestedRole !== "super_admin" &&
    input.superAdminCount <= 1
  ) {
    return false;
  }
  return true;
}
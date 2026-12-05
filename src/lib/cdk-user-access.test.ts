import { describe, expect, test } from "bun:test";
import {
  canChangeCdkUserRole,
  isCdkUserRole,
  isValidCdkUserEmail,
  normalizeCdkUserEmail,
} from "./cdk-user-access";

describe("CDK team role access", () => {
  test("allows Admin and Super Admin assignments only", () => {
    expect(isCdkUserRole("admin")).toBe(true);
    expect(isCdkUserRole("super_admin")).toBe(true);
    expect(isCdkUserRole("user")).toBe(false);
  });

  test("normalizes account emails before matching", () => {
    expect(normalizeCdkUserEmail("  TEAM@CDKINDUSTRIES.COM ")).toBe("team@cdkindustries.com");
  });

  test("accepts a valid email and rejects a malformed address", () => {
    expect(isValidCdkUserEmail("team@cdkindustries.com")).toBe(true);
    expect(isValidCdkUserEmail("team@cdkindustries")).toBe(false);
  });

  test("allows a Super Admin to promote another account to Super Admin", () => {
    expect(canChangeCdkUserRole({
      actorUserId: "super-admin-1",
      targetUserId: "team-member-1",
      targetEmail: "team@cdkindustries.com",
      targetCurrentRole: "admin",
      requestedRole: "super_admin",
      superAdminCount: 1,
    })).toBe(true);
  });

  test("keeps the designated account as Super Admin", () => {
    expect(canChangeCdkUserRole({
      actorUserId: "super-admin-2",
      targetUserId: "designated-admin",
      targetEmail: "Timothy.Ogundele@cdkindustries.com",
      targetCurrentRole: "super_admin",
      requestedRole: "admin",
      superAdminCount: 2,
    })).toBe(false);
  });

  test("prevents users from changing their own role", () => {
    expect(canChangeCdkUserRole({
      actorUserId: "super-admin-1",
      targetUserId: "super-admin-1",
      targetEmail: "admin@cdkindustries.com",
      targetCurrentRole: "super_admin",
      requestedRole: "admin",
      superAdminCount: 2,
    })).toBe(false);
  });

  test("preserves the last Super Admin while allowing another to be demoted", () => {
    const request = {
      actorUserId: "super-admin-1",
      targetUserId: "super-admin-2",
      targetEmail: "second-admin@cdkindustries.com",
      targetCurrentRole: "super_admin" as const,
      requestedRole: "admin" as const,
    };
    expect(canChangeCdkUserRole({ ...request, superAdminCount: 1 })).toBe(false);
    expect(canChangeCdkUserRole({ ...request, superAdminCount: 2 })).toBe(true);
  });
});
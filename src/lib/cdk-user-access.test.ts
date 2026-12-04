import { describe, expect, test } from "bun:test";
import { isCdkUserRole, isValidCdkUserEmail, normalizeCdkUserEmail } from "./cdk-user-access";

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
});
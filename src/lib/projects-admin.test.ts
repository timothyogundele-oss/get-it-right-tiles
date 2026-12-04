import { describe, expect, test } from "bun:test";
import { canCreateProjectSuperAdminAccount } from "./projects-admin";

describe("project admin account registration", () => {
  test("accepts the designated CDK Super Admin email, case-insensitively", () => {
    expect(canCreateProjectSuperAdminAccount("Timothy.Ogundele@cdkindustries.com")).toBe(true);
  });

  test("rejects a different email address", () => {
    expect(canCreateProjectSuperAdminAccount("someone@cdkindustries.com")).toBe(false);
  });
});
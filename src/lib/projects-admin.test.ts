import { describe, expect, test } from "bun:test";
import { canCreateProjectAdminAccount } from "./projects-admin";

describe("project admin account registration", () => {
  test("accepts the designated CDK administrator email, case-insensitively", () => {
    expect(canCreateProjectAdminAccount("Timothy.Ogundele@cdkindustries.com")).toBe(true);
  });

  test("rejects a different email address", () => {
    expect(canCreateProjectAdminAccount("someone@cdkindustries.com")).toBe(false);
  });
});
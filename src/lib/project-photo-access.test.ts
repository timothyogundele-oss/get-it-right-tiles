import { describe, expect, test } from "bun:test";
import { canSignProjectPhoto } from "./project-photo-access";

describe("published project photo access", () => {
  test("allows a photo link for a published project with an image", () => {
    expect(canSignProjectPhoto({ published: true, image_url: "projects/lobby.jpg" })).toBe(true);
  });

  test("does not allow a photo link for an unpublished project", () => {
    expect(canSignProjectPhoto({ published: false, image_url: "projects/draft.jpg" })).toBe(false);
  });

  test("does not allow a photo link when there is no image", () => {
    expect(canSignProjectPhoto({ published: true, image_url: null })).toBe(false);
  });
});
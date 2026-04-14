import { describe, expect, it } from "vitest";
import { createMaterialSymbolDataUri } from "../../src/adapters/stitch/material-symbols.js";

describe("createMaterialSymbolDataUri", () => {
  it("returns a svg data uri for a standard icon", () => {
    const uri = createMaterialSymbolDataUri("restaurant", "#AB2D00");

    expect(uri.startsWith("data:image/svg+xml;utf8,")).toBe(true);
    expect(uri.includes("%23AB2D00")).toBe(true);
  });

  it("supports icon overrides for missing symbols", () => {
    const uri = createMaterialSymbolDataUri("local_offer", "#AB2D00");

    expect(uri.startsWith("data:image/svg+xml;utf8,")).toBe(true);
    expect(uri.includes("%23AB2D00")).toBe(true);
  });
});

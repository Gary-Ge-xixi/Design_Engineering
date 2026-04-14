import { describe, expect, it } from "vitest";
import { loadDesignGuidance } from "../../src/core/spec/load-design-guidance.js";

describe("loadDesignGuidance", () => {
  it("loads the root DESIGN.md page contract", async () => {
    const design = await loadDesignGuidance("DESIGN.md");

    expect(design.designSystem).toBe("material_3");
    expect(design.platform).toBe("mobile");
    expect(design.pageContract.contentWidth).toBe(345);
    expect(design.pageContract.disallowHorizontalOverflow).toBe(true);
  });
});

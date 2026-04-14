import { describe, expect, it } from "vitest";
import { ensureDesignCompatibility } from "../../src/core/spec/ensure-design-compatibility.js";
import type { DesignGuidance } from "../../src/core/spec/load-design-guidance.js";
import type { SpecDocument } from "../../src/core/spec/types.js";

describe("ensureDesignCompatibility", () => {
  it("accepts matching spec and design guidance", () => {
    const spec = {
      designSystem: "material_3",
      platform: "mobile"
    } as SpecDocument;
    const design = {
      designSystem: "material_3",
      platform: "mobile",
      pageContract: {
        contentWidth: 345,
        sectionGap: 22,
        sectionStack: "single_column",
        disallowHorizontalOverflow: true,
        bottomNavigation: "pinned"
      }
    } satisfies DesignGuidance;

    expect(() => ensureDesignCompatibility(spec, design)).not.toThrow();
  });

  it("rejects mismatched design systems", () => {
    const spec = {
      designSystem: "material_3",
      platform: "mobile"
    } as SpecDocument;
    const design = {
      designSystem: "carbon",
      platform: "mobile",
      pageContract: {
        contentWidth: 345,
        sectionGap: 22,
        sectionStack: "single_column",
        disallowHorizontalOverflow: true,
        bottomNavigation: "pinned"
      }
    } satisfies DesignGuidance;

    expect(() => ensureDesignCompatibility(spec, design)).toThrow(/designSystem mismatch/);
  });
});

import { describe, expect, it } from "vitest";
import { loadMapping } from "../../src/core/mapping/load-mapping.js";
import { resolveMapping } from "../../src/core/mapping/resolve-mapping.js";

describe("resolveMapping", () => {
  it("maps a search role to an existing figma asset", async () => {
    const mapping = await loadMapping("examples/mappings/figma-compose-template.json");
    const result = await resolveMapping({
      semanticRole: "top_location_search_bar",
      mapping
    });

    expect(result.component).toBe("top_location_search_bar");
    expect(result.asset?.sourceName).toBe("Top Location Search Bar");
  });
});

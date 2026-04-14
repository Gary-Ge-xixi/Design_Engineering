import { describe, expect, it } from "vitest";
import { normalizeStyleResponse } from "../../src/adapters/figma/figma-use-client.js";

describe("figma-use style response normalization", () => {
  it("flattens grouped style payloads from figma-use", () => {
    const styles = normalizeStyleResponse({
      paintStyles: [{ id: "paint-1", name: "Harness/Paint Primary" }],
      textStyles: [{ id: "text-1", name: "Harness/Text Title" }]
    });

    expect(styles).toEqual([
      { id: "paint-1", key: undefined, name: "Harness/Paint Primary", type: "PAINT" },
      { id: "text-1", key: undefined, name: "Harness/Text Title", type: "TEXT" }
    ]);
  });
});

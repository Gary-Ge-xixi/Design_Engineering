import { describe, expect, it } from "vitest";
import { saveRegistrySnapshot } from "../../src/core/registry/registry-store.js";

describe("registry store", () => {
  it("persists a snapshot to disk", async () => {
    const result = await saveRegistrySnapshot({
      fileKey: "demo",
      scannedAt: "2026-04-13T22:00:00.000Z",
      components: [],
      variables: [],
      styles: []
    });

    expect(result.path).toContain("runs");
    expect(result.snapshot.fileKey).toBe("demo");
  });
});

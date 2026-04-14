import { describe, expect, it } from "vitest";
import { FigmaUseClient } from "../../src/adapters/figma/figma-use-client.js";

describe("figma-use client", () => {
  it("creates a disconnected status when the binary is missing", async () => {
    const client = new FigmaUseClient({
      binaryPath: "/path/to/missing-figma-use"
    });

    const status = await client.status();

    expect(status.connected).toBe(false);
  });

  it("uses environment defaults for the binary path", () => {
    process.env.FIGMA_USE_BIN = "/tmp/figma-use";
    process.env.FIGMA_BIN = "/Applications/Figma.app/Contents/MacOS/Figma";

    const client = new FigmaUseClient();

    expect(client).toBeInstanceOf(FigmaUseClient);

    delete process.env.FIGMA_USE_BIN;
    delete process.env.FIGMA_BIN;
  });
});

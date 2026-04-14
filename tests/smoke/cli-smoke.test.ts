import { describe, expect, it } from "vitest";

describe("cli smoke", () => {
  it("exposes a figmause entry module", async () => {
    const mod = await import("../../src/cli/index.js");

    expect(mod).toBeTruthy();
    expect(typeof mod.createProgram).toBe("function");
  });
});

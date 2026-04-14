import { describe, expect, it } from "vitest";
import { listGoogleCloudProjects } from "../../src/adapters/stitch/stitch-client.js";

describe("listGoogleCloudProjects", () => {
  it("returns only active project ids", async () => {
    const originalFetch = global.fetch;
    global.fetch = (async () =>
      ({
        ok: true,
        json: async () => ({
          projects: [
            { projectId: "alpha", lifecycleState: "ACTIVE" },
            { projectId: "beta", lifecycleState: "DELETE_REQUESTED" },
            { projectId: "gamma", lifecycleState: "ACTIVE" }
          ]
        })
      }) as Response) as typeof fetch;

    await expect(listGoogleCloudProjects("token")).resolves.toEqual(["alpha", "gamma"]);
    global.fetch = originalFetch;
  });
});

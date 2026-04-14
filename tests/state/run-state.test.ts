import { describe, expect, it } from "vitest";
import { loadRunState, saveRunState } from "../../src/core/state/run-state-store.js";

describe("run state", () => {
  it("saves and reloads a run", async () => {
    await saveRunState({
      runId: "run-1",
      status: "pending",
      completedSteps: [],
      createdNodeIds: [],
      mutatedNodeIds: []
    });

    const state = await loadRunState("run-1");
    expect(state?.runId).toBe("run-1");
  });
});

import { loadRunState } from "./run-state-store.js";
import type { RunState } from "./types.js";

export async function resumeRun(runId: string): Promise<RunState> {
  const state = await loadRunState(runId);
  if (!state) {
    throw new Error(`Run state not found: ${runId}`);
  }

  return state;
}

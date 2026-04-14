import { Command } from "commander";
import { loadRunState } from "../../core/state/run-state-store.js";
import { resumeRun } from "../../core/state/resume-run.js";
import { log } from "../../utils/logger.js";

export function registerRunCommand(program: Command): void {
  const run = program.command("run").description("Inspect and resume figmause runs");

  run
    .command("resume")
    .argument("<runId>", "Run identifier")
    .action(async (runId: string) => {
      const state = await resumeRun(runId);
      log("info", `Resumed ${state.runId} at step=${state.currentStep ?? "none"} status=${state.status}`);
    });

  run
    .command("show")
    .argument("<runId>", "Run identifier")
    .action(async (runId: string) => {
      const state = await loadRunState(runId);
      if (!state) {
        throw new Error(`Run state not found: ${runId}`);
      }

      log("info", `Run ${state.runId}: status=${state.status}, completed=${state.completedSteps.length}`);
    });
}

import { Command } from "commander";
import { existsSync } from "node:fs";
import path from "node:path";
import { parseSpec } from "../../core/spec/parse-spec.js";
import { ensureDesignCompatibility } from "../../core/spec/ensure-design-compatibility.js";
import { loadDesignGuidance } from "../../core/spec/load-design-guidance.js";
import { buildPlan } from "../../core/planner/build-plan.js";
import { log } from "../../utils/logger.js";

export function registerPlanCommand(program: Command): void {
  const plan = program.command("plan").description("Build execution plans from parsed specs");

  plan
    .command("build")
    .argument("<specPath>", "Path to the markdown spec file")
    .action(async (specPath: string) => {
      const spec = await parseSpec(specPath);
      const designPath = path.resolve(process.cwd(), "DESIGN.md");
      const designGuidance = existsSync(designPath) ? await loadDesignGuidance(designPath) : undefined;
      if (designGuidance) {
        ensureDesignCompatibility(spec, designGuidance);
      }
      const executionPlan = await buildPlan({
        specRef: specPath,
        designRef: designGuidance ? designPath : undefined,
        viewport: spec.viewport,
        pageContract: designGuidance?.pageContract,
        sections: spec.sections.map((section) => ({
          id: section.id,
          component: String(section.component)
        }))
      });

      log(
        "info",
        `Plan built: steps=${executionPlan.steps.length}, checkpoints=${executionPlan.checkpoints.length}, design=${designGuidance ? "DESIGN.md" : "none"}`
      );
    });
}

import { Command } from "commander";
import { parseSpec } from "../../core/spec/parse-spec.js";
import { log } from "../../utils/logger.js";

export function registerSpecCommand(program: Command): void {
  const spec = program.command("spec").description("Validate and inspect markdown specs");

  spec
    .command("validate")
    .argument("<specPath>", "Path to the markdown spec file")
    .action(async (specPath: string) => {
      const document = await parseSpec(specPath);
      log(
        "info",
        `Spec valid: designSystem=${document.designSystem}, platform=${document.platform}, viewportWidth=${document.viewport.width}, sections=${document.sections.length}`
      );
    });
}

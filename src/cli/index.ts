import { Command } from "commander";
import { registerFigmaCommand } from "./commands/figma.js";
import { registerStitchCommand } from "./commands/stitch.js";
import { registerRegistryCommand } from "./commands/registry.js";
import { registerMappingCommand } from "./commands/mapping.js";
import { registerPlanCommand } from "./commands/plan.js";
import { registerRunCommand } from "./commands/run.js";
import { registerSpecCommand } from "./commands/spec.js";

const program = new Command();

program
  .name("figmause")
  .description("CLI harness for markdown-driven Figma workflows")
  .version("0.1.0");

registerSpecCommand(program);
registerStitchCommand(program);
registerFigmaCommand(program);
registerRegistryCommand(program);
registerMappingCommand(program);
registerPlanCommand(program);
registerRunCommand(program);

export function createProgram(): Command {
  return program;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  program.parse(process.argv);
}

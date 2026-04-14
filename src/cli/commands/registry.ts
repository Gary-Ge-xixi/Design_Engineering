import { Command } from "commander";
import { FigmaUseRegistryAdapter } from "../../adapters/figma/registry-adapter.js";
import { scanRegistry } from "../../core/registry/scan-registry.js";
import { log } from "../../utils/logger.js";

export function registerRegistryCommand(program: Command): void {
  const registry = program.command("registry").description("Scan and persist Figma registry snapshots");

  registry
    .command("scan")
    .requiredOption("--file <fileKey>", "Target Figma file key")
    .action(async (options: { file: string }) => {
      const result = await scanRegistry(options.file, new FigmaUseRegistryAdapter());
      log("info", `Registry snapshot saved to ${result.path}`);
    });
}

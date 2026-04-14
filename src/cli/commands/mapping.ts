import { Command } from "commander";
import { loadMapping } from "../../core/mapping/load-mapping.js";
import { resolveMapping } from "../../core/mapping/resolve-mapping.js";
import { log } from "../../utils/logger.js";

export function registerMappingCommand(program: Command): void {
  const mapping = program.command("mapping").description("Resolve semantic roles against design-system mappings");

  mapping
    .command("resolve")
    .argument("<mappingPath>", "Path to the mapping json file")
    .requiredOption("--role <semanticRole>", "Semantic role to resolve")
    .action(async (mappingPath: string, options: { role: string }) => {
      const document = await loadMapping(mappingPath);
      const result = await resolveMapping({
        semanticRole: options.role,
        mapping: document
      });

      log(
        "info",
        `Resolved ${result.semanticRole} -> component=${result.component}, variant=${result.variant ?? "none"}`
      );
    });
}

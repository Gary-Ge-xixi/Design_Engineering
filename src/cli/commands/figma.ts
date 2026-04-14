import { Command } from "commander";
import { resolve } from "node:path";
import { FigmaUseClient } from "../../adapters/figma/figma-use-client.js";
import { log } from "../../utils/logger.js";

function createClient(): FigmaUseClient {
  return new FigmaUseClient();
}

export function registerFigmaCommand(program: Command): void {
  const figma = program.command("figma").description("Interact with the local figma-use CLI");

  figma.command("status").action(async () => {
    const client = createClient();
    const status = await client.status();

    if (!status.connected) {
      throw new Error(status.stdout);
    }

    log("info", status.stdout);
  });

  figma
    .command("render")
    .argument("<file>", "Path to a .figma.tsx file")
    .option("--export <name>", "Named export to render")
    .option("--x <number>", "X position", parseNumber)
    .option("--y <number>", "Y position", parseNumber)
    .option("--parent <nodeId>", "Parent node id")
    .option("--props <json>", "JSON props passed to the rendered export")
    .action(async (file: string, options: { export?: string; x?: number; y?: number; parent?: string; props?: string }) => {
      const client = createClient();
      const output = await client.renderFile(resolve(file), {
        exportName: options.export,
        x: options.x,
        y: options.y,
        parent: options.parent,
        props: options.props ? (JSON.parse(options.props) as Record<string, unknown>) : undefined
      });

      log("info", output || "Render completed");
    });
}

function parseNumber(value: string): number {
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Expected number but received: ${value}`);
  }

  return parsed;
}

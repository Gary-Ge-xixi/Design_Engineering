import { Command } from "commander";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path, { dirname, resolve } from "node:path";
import { StitchClient, loadDefaultStitchAuth, type StitchScreenResult } from "../../adapters/stitch/stitch-client.js";
import { composeStitchPrompt } from "../../adapters/stitch/design-markdown.js";
import { parseStitchHomeHtml } from "../../adapters/stitch/parse-stitch-html.js";
import { log } from "../../utils/logger.js";

function sanitizeRunId(value: Date = new Date()): string {
  return value.toISOString().replace(/[:.]/g, "-");
}

async function persistArtifacts(result: StitchScreenResult): Promise<string> {
  const runDir = path.resolve("runs", "stitch", sanitizeRunId());
  await mkdir(runDir, { recursive: true });

  await writeFile(path.join(runDir, "summary.json"), JSON.stringify(result, null, 2), "utf8");

  const [htmlRes, imageRes] = await Promise.all([fetch(result.htmlUrl), fetch(result.imageUrl)]);
  if (!htmlRes.ok) {
    throw new Error(`下载 Stitch HTML 失败: HTTP ${htmlRes.status}`);
  }
  if (!imageRes.ok) {
    throw new Error(`下载 Stitch 截图失败: HTTP ${imageRes.status}`);
  }

  await writeFile(path.join(runDir, "screen.html"), Buffer.from(await htmlRes.arrayBuffer()));
  await writeFile(path.join(runDir, "screen.png"), Buffer.from(await imageRes.arrayBuffer()));

  return runDir;
}

export function registerStitchCommand(program: Command): void {
  const stitch = program.command("stitch").description("Generate reference screens with Google Stitch");

  stitch
    .command("generate")
    .option("--prompt <text>", "Prompt passed to Stitch")
    .option("--prompt-file <file>", "Markdown baton/prompt file for the target page", ".stitch/next-prompt.md")
    .option("--design-file <file>", "Project-level Stitch DESIGN.md file", ".stitch/DESIGN.md")
    .option("--title <name>", "Project title", "Figmause Stitch Project")
    .option("--project <projectId>", "Google Cloud project id used for Stitch API")
    .option("--device <deviceType>", "Device type", "MOBILE")
    .action(async (options: { prompt?: string; promptFile?: string; designFile?: string; title: string; project?: string; device: "MOBILE" | "DESKTOP" | "TABLET" | "AGNOSTIC" }) => {
      const promptBundle = await composeStitchPrompt({
        designFile: options.designFile,
        pageFile: options.promptFile,
        prompt: options.prompt
      });
      const auth = await loadDefaultStitchAuth();
      const client = new StitchClient(auth);
      const result = await client.generateScreen(
        {
          title: promptBundle.title ?? options.title,
          prompt: promptBundle.prompt,
          deviceType: options.device
        },
        options.project
      );

      const artifactDir = await persistArtifacts(result);
      log("info", `Stitch 生成完成，产物已保存到 ${artifactDir}`);
      log("info", `screenId=${result.screenId}`);
    });

  stitch
    .command("parse-html")
    .argument("<file>", "Path to a Stitch HTML file")
    .option("--output <file>", "Output JSON file path")
    .action(async (file: string, options: { output?: string }) => {
      const inputPath = resolve(file);
      const html = await readFile(inputPath, "utf8");
      const payload = parseStitchHomeHtml(html);
      const outputPath = resolve(options.output ?? path.join(dirname(inputPath), "screen.parsed.json"));
      await mkdir(dirname(outputPath), { recursive: true });
      await writeFile(outputPath, JSON.stringify(payload, null, 2), "utf8");
      log("info", `HTML 解析完成，产物已保存到 ${outputPath}`);
    });
}

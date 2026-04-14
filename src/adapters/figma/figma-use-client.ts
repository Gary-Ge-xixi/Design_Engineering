import { execFile, spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { promisify } from "node:util";
import { build } from "esbuild";

const execFileAsync = promisify(execFile);

export interface FigmaUseClientOptions {
  binaryPath?: string;
  figmaBin?: string;
}

export interface FigmaUseStatus {
  connected: boolean;
  stdout: string;
}

export interface RenderFileOptions {
  exportName?: string;
  x?: number;
  y?: number;
  parent?: string;
  props?: Record<string, unknown>;
}

export interface FigmaUseComponentRecord {
  id?: string;
  key?: string;
  name: string;
  pageName?: string;
  type?: string;
}

export interface FigmaUseStyleRecord {
  id?: string;
  key?: string;
  name: string;
  type?: string;
}

export function normalizeStyleResponse(input: unknown): FigmaUseStyleRecord[] {
  if (Array.isArray(input)) {
    return input as FigmaUseStyleRecord[];
  }

  if (!input || typeof input !== "object") {
    return [];
  }

  const record = input as Record<string, unknown>;
  const groups: Array<{ key: string; type: string }> = [
    { key: "styles", type: "UNKNOWN" },
    { key: "paintStyles", type: "PAINT" },
    { key: "textStyles", type: "TEXT" },
    { key: "effectStyles", type: "EFFECT" }
  ];

  return groups.flatMap((group) => {
    const value = record[group.key];
    if (!Array.isArray(value)) {
      return [];
    }

    return (value as Array<Record<string, unknown>>).map((style) => ({
      id: typeof style.id === "string" ? style.id : undefined,
      key: typeof style.key === "string" ? style.key : undefined,
      name: String(style.name ?? style.id ?? group.key),
      type: typeof style.type === "string" ? style.type : group.type
    }));
  });
}

export interface FigmaUseVariableRecord {
  id?: string;
  key?: string;
  name: string;
  resolvedType?: string;
  type?: string;
}

export class FigmaUseClient {
  private readonly binaryPath: string;
  private readonly figmaBin?: string;

  constructor(options: FigmaUseClientOptions = {}) {
    this.binaryPath = options.binaryPath ?? process.env.FIGMA_USE_BIN ?? "figma-use";
    this.figmaBin = options.figmaBin ?? process.env.FIGMA_BIN;
  }

  private get env(): NodeJS.ProcessEnv {
    return this.figmaBin
      ? {
          ...process.env,
          FIGMA_BIN: this.figmaBin
        }
      : process.env;
  }

  private async run(args: string[]): Promise<string> {
    const { stdout } = await execFileAsync(this.binaryPath, args, {
      cwd: process.cwd(),
      env: this.env
    });

    return stdout.trim();
  }

  private parseArrayResponse<T>(stdout: string, key?: string): T[] {
    const parsed = JSON.parse(stdout) as unknown;
    if (Array.isArray(parsed)) {
      return parsed as T[];
    }
    if (parsed && typeof parsed === "object" && key) {
      const value = (parsed as Record<string, unknown>)[key];
      return Array.isArray(value) ? (value as T[]) : [];
    }
    return [];
  }

  private async compileRenderModule(file: string, exportName?: string): Promise<{ outfile: string; cleanup: () => Promise<void> }> {
    const renderArtifactsDir = resolve(process.cwd(), "runs", "render-artifacts");
    const shimModule = resolve(dirname(new URL(import.meta.url).pathname), "figma-use-render-shim.ts");
    const artifactId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const artifactDir = join(renderArtifactsDir, artifactId);
    const shimFile = join(artifactDir, "jsx-shim.ts");
    const entryFile = exportName ? join(artifactDir, "entry.ts") : resolve(file);
    const outfile = join(artifactDir, `${basename(file).replace(/\.[^.]+$/, "")}.mjs`);

    await mkdir(artifactDir, { recursive: true });

    await writeFile(
      shimFile,
      `export { createElement as h } from ${JSON.stringify(shimModule)};\n`,
      "utf8"
    );

    if (exportName) {
      await writeFile(
        entryFile,
        `export { ${exportName} as default } from ${JSON.stringify(resolve(file))};\n`,
        "utf8"
      );
    }

    await build({
      entryPoints: [entryFile],
      outfile,
      bundle: true,
      format: "esm",
      platform: "node",
      target: ["node22"],
      jsx: "transform",
      jsxFactory: "h",
      inject: [shimFile],
      plugins: [
        {
          name: "figmause-alias-figma-use-render",
          setup(pluginBuild) {
            pluginBuild.onResolve({ filter: /^figma-use\/render$/ }, () => ({
              path: shimModule
            }));
          }
        }
      ]
    });

    return {
      outfile,
      cleanup: async () => {
        return;
      }
    };
  }

  async status(): Promise<FigmaUseStatus> {
    try {
      const stdout = await this.run(["status"]);
      return {
        connected: true,
        stdout
      };
    } catch (error) {
      const stdout = error instanceof Error ? error.message : String(error);
      return {
        connected: false,
        stdout
      };
    }
  }

  async getComponents(): Promise<FigmaUseComponentRecord[]> {
    const stdout = await this.run(["get", "components", "--json"]);
    return this.parseArrayResponse<FigmaUseComponentRecord>(stdout, "components");
  }

  async getStyles(): Promise<FigmaUseStyleRecord[]> {
    const stdout = await this.run(["get", "styles", "--json"]);
    return normalizeStyleResponse(JSON.parse(stdout) as unknown);
  }

  async listVariables(type?: string): Promise<FigmaUseVariableRecord[]> {
    const args = ["variable", "list", "--json"];
    if (type) {
      args.splice(2, 0, "--type", type);
    }

    const stdout = await this.run(args);
    return this.parseArrayResponse<FigmaUseVariableRecord>(stdout, "variables");
  }

  async renderFile(file: string, options: RenderFileOptions = {}): Promise<string> {
    const compiled = await this.compileRenderModule(file, options.exportName);

    try {
      const args = ["render", compiled.outfile, "--json"];
      if (options.x !== undefined) {
        args.push("--x", String(options.x));
      }
      if (options.y !== undefined) {
        args.push("--y", String(options.y));
      }
      if (options.parent) {
        args.push("--parent", options.parent);
      }
      if (options.props) {
        args.push("--props", JSON.stringify(options.props));
      }

      return this.run(args);
    } finally {
      await compiled.cleanup();
    }
  }

  async renderJsxFromStdin(jsx: string, options: { x?: number; y?: number; parent?: string } = {}): Promise<string> {
    const args = ["render", "--stdin", "--json"];
    if (options.x !== undefined) {
      args.push("--x", String(options.x));
    }
    if (options.y !== undefined) {
      args.push("--y", String(options.y));
    }
    if (options.parent) {
      args.push("--parent", options.parent);
    }

    return new Promise((resolve, reject) => {
      const child = spawn(this.binaryPath, args, {
        cwd: process.cwd(),
        env: this.env,
        stdio: ["pipe", "pipe", "pipe"]
      });

      let stdout = "";
      let stderr = "";

      child.stdout.on("data", (chunk) => {
        stdout += String(chunk);
      });

      child.stderr.on("data", (chunk) => {
        stderr += String(chunk);
      });

      child.on("error", reject);
      child.on("close", (code) => {
        if (code === 0) {
          resolve(stdout.trim());
          return;
        }

        reject(new Error(stderr.trim() || `figma-use render failed with exit code ${code}`));
      });

      child.stdin.write(jsx);
      child.stdin.end();
    });
  }
}

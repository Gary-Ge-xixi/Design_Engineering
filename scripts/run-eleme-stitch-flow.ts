import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseElemeFoundationsHtml } from "../src/adapters/stitch/parse-eleme-foundations-html.js";
import { parseElemeHomeHtml } from "../src/adapters/stitch/parse-eleme-home-html.js";
import { parseElemeListHtml } from "../src/adapters/stitch/parse-eleme-list-html.js";
import { FigmaUseClient } from "../src/adapters/figma/figma-use-client.js";

const root = "/Users/wanshuiwanqigaozhishang/Desktop/Figma_Use";
const runsDir = path.resolve(root, "runs", "stitch");
const outputDir = path.resolve(root, "runs", "eleme-flow");
const screenshotDir = path.resolve(root, "runs", "final-check");
const summaryPath = path.resolve(root, "runs", "eleme-stitch-flow-summary.json");

const foundationsRun = path.resolve(runsDir, "2026-04-14T05-23-08-212Z");
const homeRun = path.resolve(runsDir, "2026-04-14T05-25-20-180Z");
const listRun = path.resolve(runsDir, "2026-04-14T05-27-02-511Z");

const foundationsPageName = "饿了么 / 设计规范";
const homePageName = "饿了么 / 首页";
const listPageName = "饿了么 / 商家列表";

const foundationsFrameName = "Eleme Delivery / Foundations";
const homeFrameName = "Eleme Delivery / Home";
const listFrameName = "Eleme Delivery / Merchant List";

function run(command: string, args: string[], options: { cwd?: string; json?: boolean } = {}) {
  const stdout = execFileSync(command, args, {
    cwd: options.cwd ?? root,
    encoding: "utf8"
  }).trim();

  if (!options.json) {
    return stdout;
  }

  return JSON.parse(stdout) as unknown;
}

function ensurePage(name: string) {
  const pages = run("figma-use", ["page", "list", "--json"], { json: true }) as Array<{ id: string; name: string }>;
  const existing = pages.find((page) => page.name === name);
  if (!existing) {
    run("figma-use", ["create", "page", name]);
  }
  run("figma-use", ["page", "set", name]);
}

function exportNode(nodeId: string, outputPath: string) {
  run("figma-use", ["selection", "set", nodeId]);
  run("figma-use", ["viewport", "zoom-to-fit", nodeId]);
  run("figma-use", ["export", "node", nodeId, "--output", outputPath, "--scale", "1"]);
}

function renameNode(nodeId: string, name: string) {
  run("figma-use", ["node", "rename", nodeId, name]);
}

function parseRenderResult(stdout: string): { id: string; name?: string } {
  try {
    return JSON.parse(stdout) as { id: string; name?: string };
  } catch {
    const match = stdout.match(/"id"\s*:\s*"([^"]+)"/) ?? stdout.match(/\b(\d+:\d+)\b/);
    if (!match) {
      throw new Error(`无法从渲染输出中解析节点 ID: ${stdout}`);
    }
    return { id: match[1] };
  }
}

async function main() {
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(screenshotDir, { recursive: true });

  const foundationsHtml = readFileSync(path.resolve(foundationsRun, "screen.html"), "utf8");
  const homeHtml = readFileSync(path.resolve(homeRun, "screen.html"), "utf8");
  const listHtml = readFileSync(path.resolve(listRun, "screen.html"), "utf8");

  const foundations = parseElemeFoundationsHtml(foundationsHtml);
  const home = parseElemeHomeHtml(homeHtml);
  const list = parseElemeListHtml(listHtml);

  writeFileSync(path.resolve(outputDir, "eleme-foundations.json"), JSON.stringify(foundations, null, 2) + "\n", "utf8");
  writeFileSync(path.resolve(outputDir, "eleme-home.json"), JSON.stringify(home, null, 2) + "\n", "utf8");
  writeFileSync(path.resolve(outputDir, "eleme-list.json"), JSON.stringify(list, null, 2) + "\n", "utf8");

  const client = new FigmaUseClient();

  ensurePage(foundationsPageName);
  const foundationsRender = await client.renderFile(path.resolve(root, "examples/figma/eleme-foundations.figma.tsx"), {
    x: 40,
    y: 40,
    props: foundations
  });
  const foundationsNode = parseRenderResult(foundationsRender);
  renameNode(foundationsNode.id, foundationsFrameName);
  exportNode(foundationsNode.id, path.resolve(screenshotDir, "eleme-foundations.png"));

  ensurePage(homePageName);
  const homeRender = await client.renderFile(path.resolve(root, "examples/figma/eleme-home.figma.tsx"), {
    x: 40,
    y: 40,
    props: { foundations, home }
  });
  const homeNode = parseRenderResult(homeRender);
  renameNode(homeNode.id, homeFrameName);
  exportNode(homeNode.id, path.resolve(screenshotDir, "eleme-home.png"));

  ensurePage(listPageName);
  const listRender = await client.renderFile(path.resolve(root, "examples/figma/eleme-list.figma.tsx"), {
    x: 40,
    y: 40,
    props: { foundations, list }
  });
  const listNode = parseRenderResult(listRender);
  renameNode(listNode.id, listFrameName);
  exportNode(listNode.id, path.resolve(screenshotDir, "eleme-list.png"));

  const summary = {
    provider: "stitch+figma-use",
    designMethod: "DESIGN.md -> Stitch -> HTML parse -> figma render",
    figmaFile: {
      key: "qNEyxvev4rH9Pj7oH8z3mR",
      name: "Material3 Live Home Validation"
    },
    stitchRuns: {
      foundations: foundationsRun,
      home: homeRun,
      list: listRun
    },
    pages: [
      {
        name: foundationsPageName,
        nodeId: foundationsNode.id,
        screenshotPath: path.resolve(screenshotDir, "eleme-foundations.png")
      },
      {
        name: homePageName,
        nodeId: homeNode.id,
        screenshotPath: path.resolve(screenshotDir, "eleme-home.png")
      },
      {
        name: listPageName,
        nodeId: listNode.id,
        screenshotPath: path.resolve(screenshotDir, "eleme-list.png")
      }
    ],
    payloadChecks: {
      paletteCount: foundations.palette.length,
      categoryCount: home.categories.length,
      promoCount: home.promoCards.length,
      homeMerchantCount: home.merchants.length,
      listMerchantCount: list.merchants.length
    }
  };

  writeFileSync(summaryPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

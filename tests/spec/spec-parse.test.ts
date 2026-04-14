import { describe, expect, it } from "vitest";
import { parseSpec } from "../../src/core/spec/parse-spec.js";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

describe("parseSpec", () => {
  it("parses a minimal compose markdown spec", async () => {
    const fixtureDir = resolve("/Users/wanshuiwanqigaozhishang/Desktop/Figma_Use/tests/fixtures");
    mkdirSync(fixtureDir, { recursive: true });
    const filePath = resolve(fixtureDir, "compose-login.md");
    writeFileSync(
      filePath,
      `---
specVersion: 1
designSystem: material_3
screenType: login
platform: mobile
theme:
  colorScheme: light
  density: comfortable
  shapeScale: medium
frame:
  width: 393
  height: 852
viewport:
  width: 393
  minHeight: 852
  paddingX: 24
  flow: vertical
  safeTop: 16
  safeBottom: 16
---

# Screen

\`\`\`yaml
name: Login
purpose: Test spec
\`\`\`

## Section: top-app-bar
\`\`\`yaml
component: top_app_bar
\`\`\`

## Section: hero
\`\`\`yaml
component: hero_banner
\`\`\`

## Section: primary-action
\`\`\`yaml
component: primary_button
\`\`\`
`,
      "utf8"
    );

    const result = await parseSpec(filePath);

    expect(result.designSystem).toBe("material_3");
    expect(result.platform).toBe("mobile");
    expect(result.viewport.width).toBe(393);
    expect(result.viewport.flow).toBe("vertical");
    expect(result.sections.length).toBe(3);
    expect(result.sections[0]?.id).toBe("top-app-bar");
  });
});

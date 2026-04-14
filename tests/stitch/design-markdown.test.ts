import { describe, expect, it } from "vitest";
import { composeStitchPrompt } from "../../src/adapters/stitch/design-markdown.js";

describe("composeStitchPrompt", () => {
  it("combines DESIGN.md and page markdown into a single prompt", async () => {
    const result = await composeStitchPrompt({
      designFile: "/Users/wanshuiwanqigaozhishang/Desktop/Figma_Use/.stitch/DESIGN.md",
      pageFile: "/Users/wanshuiwanqigaozhishang/Desktop/Figma_Use/.stitch/next-prompt.md"
    });

    expect(result.title).toBe("中文团购首页");
    expect(result.page).toBe("group-buy-home-cn");
    expect(result.prompt).toContain("## DESIGN SYSTEM");
    expect(result.prompt).toContain("## PAGE BRIEF");
    expect(result.prompt).toContain("全部文案使用简体中文");
    expect(result.prompt).toContain("图标必须是真实图标");
  });
});

import matter from "gray-matter";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export interface StitchPromptInput {
  designFile?: string;
  pageFile?: string;
  prompt?: string;
}

export interface LoadedStitchPrompt {
  title?: string;
  page?: string;
  prompt: string;
  designMarkdown?: string;
  pageMarkdown?: string;
}

function trimBlock(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export async function composeStitchPrompt(input: StitchPromptInput): Promise<LoadedStitchPrompt> {
  const designPath = input.designFile ? resolve(input.designFile) : undefined;
  const pagePath = input.pageFile ? resolve(input.pageFile) : undefined;

  const designMarkdown = designPath ? trimBlock(await readFile(designPath, "utf8")) : undefined;
  const pageRaw = pagePath ? await readFile(pagePath, "utf8") : undefined;
  const pageParsed = pageRaw ? matter(pageRaw) : undefined;
  const pageMarkdown = trimBlock(pageParsed?.content);

  const sections = [
    designMarkdown
      ? [
          "你必须严格遵守下面这份 DESIGN.md，它定义了页面的品牌、语气、布局与组件风格。",
          "",
          "## DESIGN SYSTEM",
          designMarkdown
        ].join("\n")
      : undefined,
    pageMarkdown
      ? [
          "## PAGE BRIEF",
          pageMarkdown
        ].join("\n")
      : trimBlock(input.prompt)
  ].filter((value): value is string => Boolean(value));

  if (sections.length === 0) {
    throw new Error("缺少 Stitch 生成输入，请提供 --prompt 或 --prompt-file。");
  }

  return {
    title:
      trimBlock((pageParsed?.data.title as string | undefined) ?? (pageParsed?.data.name as string | undefined)) ??
      undefined,
    page: trimBlock(pageParsed?.data.page as string | undefined),
    prompt: sections.join("\n\n"),
    designMarkdown,
    pageMarkdown
  };
}

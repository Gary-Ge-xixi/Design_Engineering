import matter from "gray-matter";
import YAML from "yaml";
import type { SpecDocument } from "./types.js";
import { validateSpec } from "./validate-spec.js";
import { readTextFile } from "../../utils/fs.js";
import type { SpecDocumentInput } from "../../schemas/spec-schema.js";

type ParsedSection = {
  id: string;
  component: string;
  variant?: string;
  title?: string;
  label?: string;
  instances?: Record<string, unknown>[];
  [key: string]: unknown;
};

function extractYamlBlock(block: string, sectionLabel: string): Record<string, unknown> {
  const match = block.match(/```ya?ml\s*([\s\S]*?)```/i);

  if (!match) {
    throw new Error(`Missing YAML block for ${sectionLabel}`);
  }

  const parsed = YAML.parse(match[1]);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Invalid YAML block for ${sectionLabel}`);
  }

  return parsed as Record<string, unknown>;
}

function extractSections(content: string): { name: string; purpose: string; sections: ParsedSection[]; tokens: Record<string, unknown> } {
  const screenMatch = content.match(/# Screen\s*([\s\S]*?)(?=\n## |\s*$)/);
  if (!screenMatch) {
    throw new Error("Missing # Screen section");
  }

  const screenMeta = extractYamlBlock(screenMatch[1], "# Screen");
  const name = String(screenMeta.name ?? "");
  const purpose = String(screenMeta.purpose ?? "");

  const sectionMatches = [...content.matchAll(/## Section:\s*([^\n]+)\s*([\s\S]*?)(?=\n## |\s*$)/g)];
  const sections = sectionMatches.map(([_, rawId, body]) => {
    const parsed = extractYamlBlock(body, `Section ${rawId.trim()}`);
    const component = parsed.component;
    if (typeof component !== "string" || component.length === 0) {
      throw new Error(`Section ${rawId.trim()} is missing a valid component`);
    }

    return {
      id: rawId.trim(),
      component,
      ...parsed
    };
  });

  const tokensMatch = content.match(/## Tokens\s*([\s\S]*?)\s*$/);
  const tokens = tokensMatch ? extractYamlBlock(tokensMatch[1], "## Tokens") : {};

  return { name, purpose, sections, tokens };
}

export async function parseSpec(filePath: string): Promise<SpecDocument> {
  const source = await readTextFile(filePath);
  const parsed = matter(source);
  const { name, purpose, sections, tokens } = extractSections(parsed.content);
  const frontmatter = parsed.data as Record<string, unknown>;
  const input: SpecDocumentInput = {
    specVersion: frontmatter.specVersion as string | number,
    designSystem: String(frontmatter.designSystem),
    platform: frontmatter.platform as "mobile" | "web",
    screenType: String(frontmatter.screenType),
    theme: frontmatter.theme as SpecDocumentInput["theme"],
    frame: frontmatter.frame as SpecDocumentInput["frame"],
    viewport: frontmatter.viewport as SpecDocumentInput["viewport"],
    name,
    purpose,
    sections,
    tokens
  };

  return validateSpec(input);
}
